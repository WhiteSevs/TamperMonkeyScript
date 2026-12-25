import { ApiConfig } from "@/api/ApiConfig";
import { httpx, log, utils } from "@/env";
import { Panel } from "@components/setting/panel";
import { CommonUtil } from "@components/utils/CommonUtil";
import { GM_info, unsafeWindow } from "ViteGM";
import { hookEdgeHevcWarmup } from "./DouYinEdgeHevc";
import { hookFirefoxHevc } from "./DouYinFirefoxHevc";

export const DouYinNetWorkHook = {
  __ajaxHooker: null as null | ReturnType<typeof utils.ajaxHooker>,
  get ajaxHooker(): ReturnType<typeof utils.ajaxHooker> {
    if (this.__ajaxHooker == null) {
      this.__ajaxHooker = utils.ajaxHooker();
    }
    return this.__ajaxHooker;
  },
  init() {
    Panel.execMenuOnce("dy-hook-higher-quality", () => {
      return this.hookVideoQuality();
    });
    Panel.execMenuOnce("dy-hook-recommend-no-user-profile", () => {
      return this.hookRecommendNoUserProfile();
    });
    Panel.execMenuOnce("dy-video-disableReportPlayRecord", () => {
      return this.disableReportPlayRecord();
    });
    Panel.execMenuOnce("dy-perf-disablePCDN", () => {
      return this.disablePCDN();
    });
    Panel.execMenuOnce("dy-perf-disableWebRTC", () => {
      return this.disableWebRTC();
    });
  },
  /**
   * 篡改未登录时的响应结果
   */
  hookUserNoLoginResponse() {
    this.ajaxHooker.hook((request) => {
      // const url = CommonUtil.fixUrl(request.url);
      // const urlIns = new URL(url);
      // if (
      // 	(true &&
      // 		urlIns.pathname.startsWith("/aweme/v1/web/user/profile/self/")) ||
      // 	urlIns.pathname.startsWith(
      // 		"/aweme/v1/web/im/resource/list/aggregation"
      // 	) ||
      // 	urlIns.pathname.startsWith("/aweme/v1/web/im/user/active/update/") ||
      // 	urlIns.pathname.startsWith("/aweme/v1/web/im/user/active/config/get")
      // ) {
      // }
      // 其它hook的参数会被覆盖
      const originResponse = request.response;
      request.response = (response) => {
        originResponse && originResponse(response);
        const data = utils.toJSON(response.responseText);
        if (typeof data["status_code"] === "number" && data["status_code"] !== 0) {
          data["status_code"] = 0;
          if (typeof data["status_msg"] === "string") {
            data["status_msg"] = "";
          }
        }
        if (
          typeof data?.["user_collect_count"]?.["status_code"] === "number" &&
          data?.["user_collect_count"]?.["status_code"] !== 0
        ) {
          data["user_collect_count"]["status_code"] = 0;
          if (typeof data?.["user_collect_count"]?.["status_msg"] === "string") {
            data["user_collect_count"]["status_msg"] = "";
          }
        }
        response.responseText = JSON.stringify(data);
      };
    });
  },
  /**
   * 篡改显示视频清晰度，让其显示最高清晰度
   */
  hookVideoQuality() {
    log.info(`篡改显示视频清晰度，让其显示最高清晰度`);
    hookEdgeHevcWarmup(unsafeWindow);
    hookFirefoxHevc(unsafeWindow, GM_info);

    const FAKE_RENDERER = "NVIDIA GeForce RTX 4080/PCIe/SSE2";
    const FAKE_VENDOR = "NVIDIA Corporation";

    // ---------------------------------------------------------------------------
    // 1) MediaCapabilities.decodingInfo —— 播放器最常用：问"这分辨率+编码能流畅解吗"
    //    我们让所有带 video 的查询都返回 supported/smooth/powerEfficient = true
    // ---------------------------------------------------------------------------
    if (unsafeWindow.MediaCapabilities && unsafeWindow.MediaCapabilities.prototype.decodingInfo) {
      const orig = unsafeWindow.MediaCapabilities.prototype.decodingInfo;
      // @ts-expect-error
      unsafeWindow.MediaCapabilities.prototype.decodingInfo = function (cfg) {
        if (cfg && cfg.video) {
          return Promise.resolve({ supported: true, smooth: true, powerEfficient: true });
        }
        return orig.call(this, cfg);
      };
    }

    // ---------------------------------------------------------------------------
    // 2) 硬件画像：CPU 核数 / 内存 —— 部分播放器据此打"设备档位"
    // ---------------------------------------------------------------------------
    try {
      Object.defineProperty(unsafeWindow.navigator, "hardwareConcurrency", {
        configurable: true,
        get() {
          return 16;
        },
      });
    } catch (e) {
      log.error("hardwareConcurrency 伪装失败", (<Error>e).message);
    }

    try {
      Object.defineProperty(unsafeWindow.navigator, "deviceMemory", {
        configurable: true,
        get() {
          return 64;
        },
      });
    } catch (e) {
      log.error("deviceMemory 伪装失败", (<Error>e).message);
    }

    // ---------------------------------------------------------------------------
    // 3) WebGL 显卡型号 —— 播放器可能读 GPU 字符串做黑名单/白名单判断
    //    覆盖标准 RENDERER(0x1F01)/VENDOR(0x1F00) 与 debug_renderer_info 两种取法
    // ---------------------------------------------------------------------------
    function wrapGetParameter(proto: WebGLRenderingContext | WebGL2RenderingContext) {
      if (!proto || !proto.getParameter) return;
      const orig = proto.getParameter;
      proto.getParameter = function (pname) {
        try {
          const ext = this.getExtension && this.getExtension("WEBGL_debug_renderer_info");
          if (ext) {
            if (pname === ext.UNMASKED_RENDERER_WEBGL) {
              return FAKE_RENDERER;
            }
            if (pname === ext.UNMASKED_VENDOR_WEBGL) {
              return FAKE_VENDOR;
            }
          }
          if (pname === 0x1f01) {
            return FAKE_RENDERER;
          }
          if (pname === 0x1f00) {
            return FAKE_VENDOR;
          }
        } catch {
          /* ignore */
        }
        return orig.call(this, pname);
      };
    }
    if (unsafeWindow.WebGLRenderingContext) wrapGetParameter(unsafeWindow.WebGLRenderingContext.prototype);
    if (unsafeWindow.WebGL2RenderingContext) wrapGetParameter(unsafeWindow.WebGL2RenderingContext.prototype);

    // ---------------------------------------------------------------------------
    // 4) canPlayType / MediaSource.isTypeSupported —— 播放器可能先问"这编码能不能播"
    // ---------------------------------------------------------------------------
    function patchCanPlay(proto: HTMLMediaElement) {
      if (!proto || !proto.canPlayType) return;
      const orig = proto.canPlayType;
      proto.canPlayType = function (type) {
        if (/hev|hvc|av0|av1|vp0|mp4/i.test(type)) {
          return "probably";
        }
        return orig.call(this, type);
      };
    }
    patchCanPlay(unsafeWindow.HTMLMediaElement && unsafeWindow.HTMLMediaElement.prototype);

    if (unsafeWindow.MediaSource && unsafeWindow.MediaSource.isTypeSupported) {
      const orig = unsafeWindow.MediaSource.isTypeSupported;
      unsafeWindow.MediaSource.isTypeSupported = function (type) {
        if (/hev|hvc|av0|av1|vp0|mp4/i.test(type)) {
          return true;
        }
        return orig.call(this, type);
      };
    }
    const localAbTestKey = Object.keys(unsafeWindow.localStorage).find((it) => {
      return it.startsWith("__tea_sdk_ab_version_");
    });
    if (localAbTestKey) {
      const abTestDataStr = unsafeWindow.localStorage.getItem(localAbTestKey);
      const abTestData = utils.toJSON(abTestDataStr);
      if (abTestData["data"]) {
        abTestData["data"]["exposure_defination"] = {
          val: 1,
          vid: "",
        };
        abTestData["data"]["has_2k"] = {
          val: 1,
          vid: "",
        };
        abTestData["data"]["has_hdr"] = {
          val: 1,
          vid: "",
        };
        unsafeWindow.localStorage.setItem(localAbTestKey, JSON.stringify(abTestData));
      }
    }
    this.ajaxHooker.hook((request) => {
      const url = CommonUtil.fixUrl(request.url);
      const urlInst = new URL(url);
      if (urlInst.pathname.startsWith("/service/2/abtest_config/")) {
        // 这个是 ab test的配置
        request.response = (response) => {
          const data = utils.toJSON(response.responseText);
          if (data["data"]) {
            // 2k
            data["data"]["has_2k"] = {
              val: 1,
              vid: "",
            };
            // 4k 应该是
            data["data"]["has_hdr"] = {
              val: 1,
              vid: "",
            };
          }
          response.responseText = JSON.stringify(data);
        };
      }
    });
  },
  /**
   * 劫持拉取的推荐视频请求，让它不带用户画像来拉取数据
   */
  hookRecommendNoUserProfile() {
    log.info(`劫持拉取的推荐视频请求`);
    let ttwid: string | undefined = undefined;
    const refreshTtwidCount = 5;
    let currentRequestCount = 5;
    this.ajaxHooker.hook(async (request) => {
      const url = CommonUtil.fixUrl(request.url);
      const urlInst = new URL(url);
      if (urlInst.pathname.startsWith("/aweme/v1/web/tab/feed")) {
        if (currentRequestCount >= refreshTtwidCount) {
          // 重新获取ttwid
          ttwid = await ApiConfig.getTtwid();
          currentRequestCount = 0;
          log.success("new ttwid: " + ttwid);
        }
        if (!ttwid) {
          return;
        }
        currentRequestCount++;

        const recommendResponsePromise = httpx.get(url, {
          anonymous: true,
          headers: {
            "User-Agent": utils.getRandomPCUA(),
            Referer: "https://www.douyin.com/?recommend=1",
            Accept: "*/*",
            Cookie: "ttwid=" + ttwid,
          },
        });
        request.response = async (response) => {
          const recommendResponse = await recommendResponsePromise;
          if (!recommendResponse.isSuccess) {
            return;
          }
          const dataText = recommendResponse.data.responseText || "";
          if (utils.isNull(dataText)) {
            log.error("ttwid 返回空 body（被风控）");
            return;
          }
          const data = utils.toJSON(dataText);
          if (data.status_code === 0 && data.aweme_list) {
            response.responseText = dataText;
          }
        };
      }
    });
  },
  /**
   * [beta] 禁止上报观看记录
   */
  disableReportPlayRecord() {
    log.info(`[beta] 禁止上报观看记录`);
    const RULES = [
      {
        id: "history_write",
        label: "观看历史写入",
        re: /\/aweme\/v1\/web\/history\/write\//,
        // 实测请求体: author_id=xxx&aweme_id=xxx&pre_item_id=xxx&pre_item_seen=0
        fake: '{"status_code":0,"BaseResp":{"StatusCode":0}}',
      },
      {
        id: "play_progress",
        label: "播放进度上报",
        re: /\/aweme\/v1\/web\/play\/progress\//,
        // 实测请求体: item_duration=205200&item_id=xxx&item_progress=3421 （毫秒）
        fake: '{"status_code":0}',
      },
      {
        id: "aweme_stats",
        label: "播放统计上报",
        re: /\/aweme\/v2\/web\/aweme\/stats\//,
        // 实测请求体: aweme_type=0&item_id=xxx&play_delta=1&source=0
        fake: '{"status_code":0}',
      },
      {
        id: "mcs_events",
        label: "MCS 行为埋点",
        re: /^https?:\/\/mcs\.zijieapi\.com\/list/,
        // 实测含 _be_active（页面活跃时长）、browser_sys_info（设备指纹）、AB 分桶等
        fake: '{"e":0,"sc":1,"tc":1}',
      },
      {
        id: "monitor_browser",
        label: "前端监控上报",
        re: /^https?:\/\/mon\.zijieapi\.com\/monitor_browser\/collect\//,
        fake: "",
      },
      {
        id: "page_turn",
        label: "翻页行为上报",
        re: /\/aweme\/v1\/web\/page\/turn\/offline/,
        fake: '{"status_code":0}',
      },
    ];
    const matchRule = function (url: string | URL) {
      if (!url) return;
      const urlFixed = typeof url == "string" ? CommonUtil.fixUrl(url) : url.toString();
      for (const item of RULES) {
        if (!item.re.test(urlFixed)) continue;
        return item;
      }
      return;
    };

    const { remove } = this.ajaxHooker.hook((request) => {
      const ret = matchRule(request.url);
      if (ret) {
        request.abort = true;
        request.response = (response) => {
          response.responseText = ret.fake;
          response.text = ret.fake;
        };
      }
    });

    const nav = unsafeWindow.navigator;
    const origBeacon = nav.sendBeacon;
    if (typeof origBeacon === "function") {
      nav.sendBeacon = function (url) {
        try {
          const rule = matchRule(url);
          if (rule) {
            return true;
          }
        } catch {}
        // @ts-expect-error
        return origBeacon.apply(nav, arguments);
      };
    }

    return () => {
      remove();
      nav.sendBeacon = origBeacon;
    };
  },
  /**
   * 禁用 PCDN 节点调度（拦截 ndcpp.com/sdk/get_peer，强制回退官方 CDN）
   */
  disablePCDN() {
    log.info(`禁用 PCDN 节点调度`);
    const PCDN_TRACKER_RE = /^https?:\/\/[^/]*ndcpp\.com\/sdk\/get_peer/i;
    const EMPTY_PEER_RESP = '{"Result":{"nodes":[]}}';
    const { remove } = this.ajaxHooker.hook((request) => {
      const urlFixed = typeof request.url === "string" ? CommonUtil.fixUrl(request.url) : "";
      if (PCDN_TRACKER_RE.test(urlFixed)) {
        request.abort = true;
        request.response = (response) => {
          response.responseText = EMPTY_PEER_RESP;
          response.text = EMPTY_PEER_RESP;
        };
      }
    });
    return [remove];
  },
  /**
   * 禁用 WebRTC（防止 WebRTC P2P 占用上行带宽）
   */
  disableWebRTC() {
    log.info(`禁用 WebRTC`);
    const keys = ["RTCPeerConnection", "webkitRTCPeerConnection", "mozRTCPeerConnection"] as const;
    const saved = new Map<string, PropertyDescriptor | undefined>();
    keys.forEach((key) => {
      if (key in unsafeWindow) {
        saved.set(key, Object.getOwnPropertyDescriptor(unsafeWindow, key));
        try {
          Object.defineProperty(unsafeWindow, key, {
            value: undefined,
            writable: true,
            configurable: true,
          });
        } catch (error) {
          log.error(`禁用 ${key} 失败`, error);
        }
      }
    });
    return () => {
      saved.forEach((desc, key) => {
        try {
          if (desc) {
            Object.defineProperty(unsafeWindow, key, desc);
          }
        } catch {}
      });
    };
  },
};
