import { log } from "@/env";

type DouYinWindow = Window & Pick<typeof globalThis, "Object"> & { webpackChunkdouyin_web?: unknown[] };
type ExportGetter = (this: unknown) => unknown;
type ExportGetters = Record<string, ExportGetter>;
type RequireModule = ((id: string | number) => unknown) & {
  m: Record<string, unknown>;
  d: (output: unknown, getters: ExportGetters) => void;
};
type ModuleFactory = (this: unknown, module: unknown, exports: unknown, require: RequireModule) => unknown;

interface VideoTrack {
  isH265?: number;
  gearName?: string;
  width?: number;
  height?: number;
}

interface PlaybackOptions {
  awemeInfo?: {
    awemeId?: string;
    video?: { bitRateList?: VideoTrack[] };
  };
  abtestData?: { use265HardParse?: number };
  disableCacheHit?: boolean;
}

interface PlaybackConfig {
  codecType?: string;
  definition?: { list?: VideoTrack[] };
}

const FIREFOX_HEVC_CHUNK = "douyin_optimization_firefox_hevc";
const firefoxHevcQueues = new WeakSet<unknown[]>();
const HIGH_QUALITY_GEARS = [
  "adapt_lowest_1440_1",
  "adapt_lower_1440_1",
  "adapt_lowest_4_1",
  "adapt_lower_4_1",
  "adapt_lowest_hdr_4_1",
];

function isFirefoxPlaybackConfigSource(source: string) {
  return (
    source.includes("disableCacheHit") &&
    source.includes("bitRateList") &&
    source.includes("playApiH265") &&
    source.includes("codecType")
  );
}

function is2kOrHigherHevcTrack(track?: VideoTrack) {
  if (track?.isH265 !== 1) return false;
  // 按播放器的画质档位判断；normal_1440_0 属于 1080P 档，不能只看数字。
  const gear = track.gearName;
  if (typeof gear === "string") {
    if (HIGH_QUALITY_GEARS.some((name) => gear.includes(name))) return true;
    if (gear.includes("normal_1440_0") || /(?:^|_)(?:1080|720|540|480|360)_/.test(gear)) return false;
  }

  // 缺少档位名或遇到未知档位时，兼顾竖屏和宽画幅。
  const width = Number(track.width);
  const height = Number(track.height);
  return (
    Number.isFinite(width) &&
    Number.isFinite(height) &&
    width > 0 &&
    height > 0 &&
    (Math.min(width, height) >= 1440 || Math.max(width, height) >= 2560)
  );
}

/**
 * 实播检测通过后，仅对含 2K 及以上 HEVC 轨道的视频调整 Firefox 选流配置。
 */
export function hookFirefoxHevc(page: DouYinWindow, scriptInfo?: object) {
  if (page.location.hostname !== "www.douyin.com" && page.location.hostname !== "douyin.com") return;
  const ua = page.navigator.userAgent;
  if (!/\bFirefox\/\d+/.test(ua) || /\b(?:Mobile|Tablet|Android)\b/.test(ua)) return;

  // 暴力猴的 content 模式会把 unsafeWindow 指向沙箱本身，不能只靠构造器判断。
  if (scriptInfo && "injectInto" in scriptInfo && scriptInfo.injectInto === "content") {
    log.warn("检测到 content 隔离沙箱注入模式，Firefox 沿用原画质策略");
    return;
  }
  // 不把隔离沙箱里的配置和回调交给页面播放器。
  if (typeof (globalThis as typeof globalThis & { cloneInto?: unknown }).cloneInto === "function") {
    try {
      if (!({} instanceof page.Object)) {
        log.warn("当前处于 Firefox 隔离沙箱上下文，沿用原画质策略");
        return;
      }
    } catch (error) {
      log.warn("无法确认 Firefox 页面上下文，沿用原画质策略", error);
      return;
    }
  }

  const queue = (page.webpackChunkdouyin_web ??= []);
  if (!Array.isArray(queue) || firefoxHevcQueues.has(queue)) return;
  firefoxHevcQueues.add(queue);

  const factoriesWrapped = new WeakMap<ModuleFactory, ModuleFactory>();
  const buildersWrapped = new WeakMap<object, unknown>();
  let warnedProbe = false;
  let reported = false;

  function passedHevcProbe() {
    try {
      const raw = page.localStorage.getItem("IS_SUPPORT_HEVC_TEST_1");
      if (!raw) return false;
      const probe = JSON.parse(raw);
      return probe?.has_detect === true && probe?.is_support === true && probe?.pure_support === true;
    } catch {
      if (!warnedProbe) {
        warnedProbe = true;
        log.warn("无法读取抖音的 HEVC 检测结果，Firefox 沿用原画质策略");
      }
      return false;
    }
  }

  function wrapConfigBuilder(value: unknown) {
    if (typeof value !== "function") return value;
    if (buildersWrapped.has(value)) return buildersWrapped.get(value);
    if (!isFirefoxPlaybackConfigSource(Function.prototype.toString.call(value))) {
      buildersWrapped.set(value, value);
      return value;
    }

    const previousOverrides = new Set<string>();
    const wrapped = new Proxy(value, {
      apply(target, self, args: unknown[]) {
        const input = args[0] as PlaybackOptions | null | undefined;
        const id = input?.awemeInfo?.awemeId;
        if (!input || typeof id !== "string" || !id) return Reflect.apply(target, self, args);
        const tracks = input.awemeInfo?.video?.bitRateList;
        // 首轮选流可能早于 AB 配置；抖音缺省的 HEVC 硬解开关为 0。
        const use265HardParse = input.abtestData?.use265HardParse ?? 0;
        const override =
          use265HardParse === 0 && Array.isArray(tracks) && tracks.some(is2kOrHigherHevcTrack) && passedHevcProbe();
        const changed = previousOverrides.has(id) !== override;
        if (!override && !changed) return Reflect.apply(target, self, args);

        // 首轮可能缓存探测前的选流结果；补丁启停时只重算一次。
        const options = { ...input };
        if (changed) options.disableCacheHit = true;
        if (override) options.abtestData = { ...input.abtestData, use265HardParse: 1 };
        const result = Reflect.apply(target, self, [options, ...args.slice(1)]) as PlaybackConfig | null;

        if (changed) {
          if (override) previousOverrides.add(id);
          else previousOverrides.delete(id);
        }
        // 播放器可能过滤掉原始列表中的高画质轨道，不能只看编码。
        if (
          !reported &&
          override &&
          result?.codecType === "h265" &&
          Array.isArray(result.definition?.list) &&
          result.definition.list.some(is2kOrHigherHevcTrack)
        ) {
          reported = true;
          log.info("Firefox 已通过抖音的 HEVC 实播检测，选流结果包含 2K 及以上 HEVC 轨道");
        }
        return result;
      },
    });
    buildersWrapped.set(value, wrapped);
    return wrapped;
  }

  function wrapFactory(candidate: unknown) {
    if (typeof candidate !== "function" || candidate.length < 3) return candidate;
    const factory = candidate as ModuleFactory;
    const cached = factoriesWrapped.get(factory);
    if (cached) return cached;
    if (!isFirefoxPlaybackConfigSource(Function.prototype.toString.call(factory))) return factory;

    const wrapped: ModuleFactory = function (module, exports, require) {
      const defineExports = require.d;
      const defineWrapped = function (this: unknown, output: unknown, getters: ExportGetters) {
        if (output !== exports) return Reflect.apply(defineExports, this, [output, getters]);
        const replacements = { ...getters };
        for (const name of Object.keys(replacements)) {
          const getter = replacements[name];
          replacements[name] = function (this: unknown) {
            return wrapConfigBuilder(Reflect.apply(getter, this, []));
          };
        }
        return Reflect.apply(defineExports, this, [output, replacements]);
      };
      const requireForBuilder = new Proxy(require, {
        get(target, key, receiver) {
          return key === "d" ? defineWrapped : Reflect.get(target, key, receiver);
        },
      });
      return Reflect.apply(factory, this, [module, exports, requireForBuilder]);
    };
    factoriesWrapped.set(factory, wrapped);
    factoriesWrapped.set(wrapped, wrapped);
    return wrapped;
  }

  const install = (require: RequireModule) => {
    const factories = require.m;
    if (!factories || typeof factories !== "object") return;
    for (const id of Object.keys(factories)) {
      const original = factories[id];
      const wrapped = wrapFactory(original);
      if (wrapped !== original) Reflect.set(factories, id, wrapped);
    }
    require.m = new Proxy(factories, {
      set(target, key, value) {
        return Reflect.set(target, key, typeof key === "string" ? wrapFactory(value) : value);
      },
    });
  };

  // Rspack 只对带非空 chunk ID 的条目执行初始化回调。
  const entry = [[FIREFOX_HEVC_CHUNK], {}, install];
  if (Object.hasOwn(queue, "push")) {
    queue.push(entry);
  } else {
    queue.unshift(entry);
  }
}
