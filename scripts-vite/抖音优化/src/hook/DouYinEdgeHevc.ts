import { log } from "@/env";

type ModuleId = string | number;
type RequireModule = ((id: ModuleId) => unknown) & { m: Record<string, unknown> };
type ModuleFactory = (this: unknown, module: unknown, exports: unknown, require: RequireModule) => unknown;
type DouYinWindow = Window & { webpackChunkdouyin_web?: unknown[] };

interface PlayOrderTarget {
  moduleId: string;
  exportKey: string;
}

const MIN_REQUESTS = 3;
const CHUNK_ID = "douyin_optimization_edge_hevc";
const initializedQueues = new WeakSet<unknown[]>();

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function maskStringsAndComments(source: string): string {
  return source.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g, (match) =>
    " ".repeat(match.length)
  );
}

function parseRawModuleId(source: string, start: number, end: number): string | null {
  const raw = source.slice(start, end).trim();
  const match = raw.match(/^(?:["']([\w$-]+)["']|(\d+))$/);
  return match ? (match[1] ?? match[2]) : null;
}

function hasMinRequestCompare(code: string, exprPattern: string): boolean {
  const forward = new RegExp(`(?:${exprPattern})\\s*<\\s*3(?![.\\d\\w$])`);
  const reverse = new RegExp(`(?<![.\\d\\w$])3\\s*>\\s*(?:${exprPattern})`);
  return forward.test(code) || reverse.test(code);
}

/**
 * 从降档模块源码中提取参与 `< 3` 判断的播放计数模块与导出名。
 */
export function resolvePlayOrderTarget(source: string): PlayOrderTarget | null {
  const headerMatch = source
    .trimStart()
    .match(/^(?:function(?:\s+[\w$]+)?\s*\(|\()\s*[\w$]+\s*,\s*[\w$]+\s*,\s*([\w$]+)\s*\)/);
  if (!headerMatch) return null;

  const reqVarRaw = headerMatch[1];
  const reqVar = escapeRegExp(reqVarRaw);
  const code = maskStringsAndComments(source);
  const targets = new Map<string, PlayOrderTarget>();

  const recordIfCompared = (moduleId: string, exportKey: string, callPattern: string) => {
    if (hasMinRequestCompare(code, callPattern)) {
      targets.set(`${moduleId}\0${exportKey}`, { moduleId, exportKey });
      return;
    }
    const assignRe = new RegExp(`\\b([A-Za-z_$][\\w$]*)\\s*=\\s*(?:${callPattern})`, "g");
    for (const m of code.matchAll(assignRe)) {
      if (hasMinRequestCompare(code, `\\b${escapeRegExp(m[1])}\\b`)) {
        targets.set(`${moduleId}\0${exportKey}`, { moduleId, exportKey });
      }
    }
  };

  // 先绑定再调用：const mod = r(id); mod.fn() / (0, mod.fn)()
  const bindRe = new RegExp(`\\b([A-Za-z_$][\\w$]*)\\s*=\\s*${reqVar}\\(([^()]+)\\)`, "g");
  for (const bm of code.matchAll(bindRe)) {
    const argStart = bm.index! + bm[0].indexOf("(") + 1;
    const depId = parseRawModuleId(source, argStart, argStart + bm[2].length);
    if (!depId) continue;
    const depVar = escapeRegExp(bm[1]);
    const callRe = new RegExp(
      `(?:\\b${depVar}\\.([A-Za-z_$][\\w$]*)|\\(0,\\s*${depVar}\\.([A-Za-z_$][\\w$]*)\\))\\(\\s*\\)`,
      "g"
    );
    const seen = new Set<string>();
    for (const cm of code.matchAll(callRe)) {
      const exportKey = cm[1] ?? cm[2];
      if (!exportKey || seen.has(exportKey)) continue;
      seen.add(exportKey);
      const key = escapeRegExp(exportKey);
      recordIfCompared(depId, exportKey, `\\b${depVar}\\.${key}\\(\\s*\\)|\\(0,\\s*${depVar}\\.${key}\\)\\(\\s*\\)`);
    }
  }

  // 直接调用：r(id).fn() / (0, r(id).fn)()
  const directRe = new RegExp(
    `(?:${reqVar}\\(([^()]+)\\)\\.([A-Za-z_$][\\w$]*)|\\(0,\\s*${reqVar}\\(([^()]+)\\)\\.([A-Za-z_$][\\w$]*)\\))\\(\\s*\\)`,
    "g"
  );
  const seenDirect = new Set<string>();
  for (const dm of code.matchAll(directRe)) {
    const argText = dm[1] ?? dm[3];
    const exportKey = dm[2] ?? dm[4];
    if (!argText || !exportKey) continue;
    const argStart = dm.index! + dm[0].indexOf(`${reqVarRaw}(`) + reqVarRaw.length + 1;
    const depId = parseRawModuleId(source, argStart, argStart + argText.length);
    if (!depId || seenDirect.has(`${depId}\0${exportKey}`)) continue;
    seenDirect.add(`${depId}\0${exportKey}`);
    const arg = escapeRegExp(argText);
    const key = escapeRegExp(exportKey);
    recordIfCompared(
      depId,
      exportKey,
      `${reqVar}\\(${arg}\\)\\.${key}\\(\\s*\\)|\\(0,\\s*${reqVar}\\(${arg}\\)\\.${key}\\)\\(\\s*\\)`
    );
  }

  return targets.size === 1 ? (targets.values().next().value ?? null) : null;
}

function canProxyOverride(obj: object, prop: PropertyKey): boolean {
  const desc = Object.getOwnPropertyDescriptor(obj, prop);
  if (!desc || desc.configurable) return true;
  return "get" in desc ? desc.get !== undefined : Boolean(desc.writable);
}

/**
 * 在抖音 HEVC 实播检测通过时，跳过 Edge 124+ 每页前三次请求的预热降档。
 */
export function hookEdgeHevcWarmup(page: DouYinWindow) {
  if (page.location.hostname !== "www.douyin.com" && page.location.hostname !== "douyin.com") return;
  const edgeMajor = page.navigator.userAgent.match(/\bEdg\/(\d+)/)?.[1];
  if (edgeMajor == null || Number(edgeMajor) < 124) return;

  const queue = (page.webpackChunkdouyin_web ??= []);
  if (!Array.isArray(queue) || initializedQueues.has(queue)) return;
  initializedQueues.add(queue);

  let warnReported = false;
  function passedHevcProbe() {
    try {
      const raw = page.localStorage.getItem("IS_SUPPORT_HEVC_TEST_1");
      if (!raw) return false;
      const result = JSON.parse(raw);
      return result?.has_detect === true && result?.is_support === true && result?.pure_support === true;
    } catch {
      if (!warnReported) {
        warnReported = true;
        log.warn("无法读取抖音的 HEVC 检测结果，沿用原降档策略");
      }
      return false;
    }
  }

  let reported = false;
  const wrappedByOriginal = new WeakMap<ModuleFactory, ModuleFactory>();
  const wrappedSet = new WeakSet<ModuleFactory>();

  function wrapFactory(candidate: unknown) {
    if (typeof candidate !== "function" || candidate.length < 3) return candidate;
    const factory = candidate as ModuleFactory;
    if (wrappedSet.has(factory)) return factory;
    const cached = wrappedByOriginal.get(factory);
    if (cached) return cached;

    const source = Function.prototype.toString.call(factory);
    if (!source.includes("IsSupportHevc") || !source.includes("FrameInfoList")) return factory;

    const target = resolvePlayOrderTarget(source);
    if (!target) return factory;

    const wrapped: ModuleFactory = function (module, exports, require) {
      const requireForGate = new Proxy(require, {
        apply(reqTarget, self, args) {
          const value = Reflect.apply(reqTarget, self, args as [ModuleId]);
          if (
            String(args[0]) !== target.moduleId ||
            value === null ||
            typeof value !== "object" ||
            !(target.exportKey in value)
          ) {
            return value;
          }
          // 只改降档模块看到的计数视图，其他调用方仍读取真实计数。
          return new Proxy(value as Record<PropertyKey, unknown>, {
            get(targetObj, prop) {
              const original = Reflect.get(targetObj, prop, targetObj);
              if (prop !== target.exportKey || typeof original !== "function" || !canProxyOverride(targetObj, prop)) {
                return original;
              }
              return function () {
                const count = Reflect.apply(original, targetObj, []);
                if (typeof count !== "number" || count >= MIN_REQUESTS || !passedHevcProbe()) return count;
                if (!reported) {
                  reported = true;
                  log.info("Edge 已通过抖音的 HEVC 检测，跳过冷启动预热降档");
                }
                return MIN_REQUESTS;
              };
            },
          });
        },
      });
      return Reflect.apply(factory, this, [module, exports, requireForGate]);
    };

    wrappedByOriginal.set(factory, wrapped);
    wrappedSet.add(wrapped);
    return wrapped;
  }

  const install = (require: RequireModule) => {
    const factories = require.m;
    if (!factories || typeof factories !== "object") return;
    for (const id of Object.keys(factories)) {
      factories[id] = wrapFactory(factories[id]);
    }
    require.m = new Proxy(factories, {
      set(target, key, value) {
        return Reflect.set(target, key, typeof key === "string" ? wrapFactory(value) : value);
      },
    });
  };

  // Rspack 需要非空 chunk ID 才会执行 install。
  const entry = [[CHUNK_ID], {}, install];
  if (Object.hasOwn(queue, "push")) {
    queue.push(entry);
  } else {
    queue.unshift(entry);
  }
}
