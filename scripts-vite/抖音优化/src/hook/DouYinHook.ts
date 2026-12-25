import { cookieManager, DOMUtils, log, utils } from "@/env";
import { DouYinLiveMessage } from "@/main/live/DouYinLiveMessage";
import { DouYinLiveMessageFilter } from "@/main/live/DouYinLiveMessageFilter";
import { DouYinRouter } from "@/router/DouYinRouter";
import { DouYinElementUtil } from "@/utils/DouYinElementUtil";
import { OriginPrototype } from "@components/env.base";
import { Hook } from "@components/hook/Hook";
import { Panel } from "@components/setting/panel";
import { unsafeWindow } from "ViteGM";

export const DouYinHook = {
  $data: {
    hookElementAddEventListener: <
      ((
        target: Element,
        eventName: string,
        callback: Function,
        option: boolean | AddEventListenerOptions | undefined
      ) => Function | void)[]
    >[],
  },
  init() {
    Panel.execMenuOnce("hookKeyboard", () => {
      return DouYinHook.hookKeyboard();
    });
    Panel.execMenu("dy-cookie-remove__ac__", () => {
      this.removeCookie();
    });
    Panel.execMenuOnce("dy-perf-throttleHiddenRAF", () => {
      return this.throttleHiddenRAF();
    });
    // if (DouYinRouter.isLive()) {
    //   Panel.execMenuOnce("live-danmu-shield-rule-enable", () => {
    //     this.liveMessage();
    //   });
    // }
  },
  /**
   * 移除Cookie
   */
  removeCookie() {
    const cookieNameList = ["__ac_signature", "__ac_referer", "__ac_nonce"];
    cookieNameList.forEach((cookieName) => {
      cookieManager.delete(
        {
          name: cookieName,
          firstPartyDomain: "",
        },
        (error) => {
          if (error) {
            log.error(`移除Cookie失败 ==> ${cookieName}`, error);
          } else {
            log.success(`移除Cookie成功 ==> ${cookieName}`);
          }
        }
      );
    });
  },
  /**
   * 劫持按键监听
   */
  hookKeyboard() {
    type KeyboardOtherCodeName = "ctrl" | "alt" | "meta" | "shift";
    /**
     * 是否忽略处理
     *
     * 检测是否是在.pops组件库内的输入控件（input、textarea）内或者评论区输入框等...
     * @returns
     * + true 忽略
     */
    const isIgnore = ($target?: HTMLElement): boolean => {
      const $shadowRootActive = document.activeElement?.shadowRoot?.activeElement;
      const $active = $target ?? $shadowRootActive ?? document.activeElement;
      if ($active == null) return true;
      // 输入框内不触发
      const isInputNode = ["input", "textarea"].includes($active?.tagName?.toLowerCase());
      if (isInputNode) return true;
      const isCommentEditor = Boolean(
        $active?.closest(".DraftEditor-editorContainer") ||
        $active?.closest(".im-richtext-container") ||
        // 评论区输入框
        $active?.closest(".comment-input-container") ||
        // 弹幕输入框
        $active?.closest(".danmakuInputContainer")
      );
      if (isCommentEditor) return true;
      // pops弹窗内
      const isInPops = $active?.closest(".pops") && $active?.getRootNode() instanceof ShadowRoot;
      if (isInPops) return true;
      // 可编辑元素内
      const isInContentEditable = $active?.closest("[contenteditable]");
      if (isInContentEditable) return true;
      return false;
    };
    let timeId: number;

    /**
     * @returns
     * + true 阻止事件传播
     */
    const callback = (keyboardEvent: KeyboardEvent) => {
      /**
       * + true 阻止事件传播
       * + false 不阻止事件传播
       */
      let stopPropagation = false;
      /** 键值字符串 */
      const code = keyboardEvent.code;
      /** 组合键列表 */
      const otherCodeList: KeyboardOtherCodeName[] = [];
      if (keyboardEvent.ctrlKey) {
        otherCodeList.push("ctrl");
      }
      if (keyboardEvent.altKey) {
        otherCodeList.push("alt");
      }
      if (keyboardEvent.metaKey) {
        otherCodeList.push("meta");
      }
      if (keyboardEvent.shiftKey) {
        otherCodeList.push("shift");
      }

      if (isIgnore()) {
        // 忽略
        stopPropagation = false;
        return stopPropagation;
      }

      let keyboardConfigList: {
        enableKey: string;
        /**
         * 任意一个键值匹配即可
         */
        code: string[];
        /**
         * 全部命中才行
         */
        otherCodeList?: KeyboardOtherCodeName[];
        /**
         * 当`code`、`otherCodeList`和`enableKey`都符合才会触发该回调
         * @returns
         * + true: 阻止事件传播
         */
        callback?: (option: {
          code: string;
          otherCodeList: KeyboardOtherCodeName[];
          keyboardEvent: KeyboardEvent;
        }) => void | true;
      }[] = [
        {
          // 取消赞|空格
          enableKey: "dy-keyboard-hook-likeOrDislike",
          code: ["KeyZ", "Space"],
          callback(option) {
            // 点赞直接忽略
            if (option.code === "KeyZ") return true;
            // 必须是空格时才执行下面的
            if (option.code !== "Space") return;
            if (DouYinRouter.isChat() || DouYinRouter.isLive()) return;
            utils.workerClearTimeout(timeId);
            if (isIgnore()) return;
            timeId = utils.workerSetTimeout(() => {
              const videosInViewVideoList = DouYinElementUtil.getInViewVideo();
              const playInViewList = DouYinElementUtil.getInViewPlayButton();
              if (!videosInViewVideoList.length && !playInViewList.length) {
                log.error("未找到在可视区域内的视频或播放按钮");
                return;
              }
              const video = videosInViewVideoList[0];
              const player = playInViewList[0];
              if (video) {
                const $video = videosInViewVideoList[0].$el;
                if ($video.paused) {
                  log.info(`当前视频处于暂停状态，开始播放`);
                  $video.play();
                } else {
                  log.info(`当前视频处于播放状态，暂停播放`);
                  $video.pause();
                }
              } else {
                const $play = player.$el;
                log.info(`当前视频播放按钮状态：${player.state}，点击切换状态`, $play);
                $play.click();
              }
            }, 250);
            return true;
          },
        },
        {
          enableKey: "dy-keyboard-hook-comment",
          code: ["KeyX"],
        },
        {
          enableKey: "dy-keyboard-hook-danmaku-enable",
          code: ["KeyB"],
        },
        {
          enableKey: "dy-keyboard-hook-collect-enable",
          code: ["KeyC"],
        },
        {
          enableKey: "dy-keyboard-hook-copyShareLink",
          code: ["KeyV"],
        },
        {
          enableKey: "dy-keyboard-hook-clearScreen",
          code: ["KeyJ"],
        },
        {
          enableKey: "dy-keyboard-hook-automaticBroadcast",
          code: ["KeyK"],
        },
        {
          enableKey: "dy-keyboard-hook-videoInfo",
          code: ["KeyI"],
        },
        {
          enableKey: "dy-keyboard-hook-notInterested",
          code: ["KeyR"],
        },
        {
          enableKey: "dy-keyboard-hook-enterAuthorHomePage",
          code: ["KeyF"],
        },
        {
          enableKey: "dy-keyboard-hook-follow",
          code: ["KeyG"],
        },
        {
          enableKey: "dy-keyboard-hook-search",
          code: ["KeyF"],
          otherCodeList: ["shift"],
        },
        {
          enableKey: "dy-keyboard-hook-closeTheCurrentPageWithOneClick",
          code: ["KeyQ"],
          otherCodeList: ["shift"],
        },
        {
          enableKey: "dy-keyboard-hook-pageUpAndDown",
          code: ["ArrowUp", "ArrowDown"],
        },
        {
          enableKey: "dy-keyboard-hook-fastForwardAndFastBack",
          code: ["ArrowLeft", "ArrowRight"],
        },
        {
          enableKey: "dy-keyboard-hook-pause",
          code: ["Space"],
        },
        {
          enableKey: "dy-keyboard-hook-fullScreenInsideThePage",
          code: ["KeyY"],
        },
        {
          enableKey: "dy-keyboard-hook-fullScreen",
          code: ["KeyH"],
        },
        {
          enableKey: "dy-keyboard-hook-watchItOutLater",
          code: ["KeyL"],
        },
        {
          enableKey: "dy-keyboard-hook-volumeAdjustment",
          code: ["Minus"],
          otherCodeList: ["shift"],
        },
        {
          enableKey: "dy-keyboard-hook-listOfCallShortcutKeys",
          code: ["Slash"],
          otherCodeList: ["shift"],
        },
        {
          enableKey: "dy-keyboard-hook-closeTheShortcutKeyList",
          code: ["Escape"],
        },
        {
          enableKey: "dy-keyboard-hook-relevantRecommendation",
          code: ["KeyN"],
        },
        {
          enableKey: "dy-keyboard-hook-listenToDouyin",
          code: ["KeyT"],
        },
        {
          enableKey: "dy-keyboard-hook-smallWindowPlay",
          code: ["KeyU"],
        },
        {
          enableKey: "dy-keyboard-hook-recommendVideo",
          code: ["KeyP"],
        },
      ];

      const otherKeyboardConfigList: typeof keyboardConfigList = [];
      if (DouYinRouter.isIndex()) {
        // 主站
        otherKeyboardConfigList.push(
          {
            enableKey: "dy-keyboard-hook-arrowUp-w",
            code: ["KeyW"],
          },
          {
            enableKey: "dy-keyboard-hook-arrowDown-s",
            code: ["KeyS"],
          },
          {
            enableKey: "dy-keyboard-hook-videoRewind",
            code: ["KeyA"],
          },
          {
            enableKey: "dy-keyboard-hook-videoFastForward",
            code: ["KeyD"],
          }
        );
      } else if (DouYinRouter.isLive()) {
        // 直播
        otherKeyboardConfigList.push(
          {
            enableKey: "dy-live-threeScreen",
            code: ["KeyS"],
          },
          {
            enableKey: "dy-live-refresh",
            code: ["KeyR"],
          },
          {
            enableKey: "dy-live-screenRotation",
            code: ["KeyD"],
          },
          {
            enableKey: "dy-live-enableSmallWindowMode",
            code: ["KeyU"],
          },
          {
            enableKey: "dy-live-switchLiveRoom",
            code: ["ArrowUp", "ArrowDown"],
          },
          {
            enableKey: "dy-live-quickGift",
            code: ["KeyE"],
          }
        );

        keyboardConfigList = utils.uniqueArray(keyboardConfigList, otherKeyboardConfigList, (it1, it2) => {
          const compare1 = it1.code.toSorted().toString();
          const compare2 = it2.code.toSorted().toString();
          return compare1 === compare2;
        });
      }
      keyboardConfigList = otherKeyboardConfigList.concat(keyboardConfigList);
      for (let index = 0; index < keyboardConfigList.length; index++) {
        const config = keyboardConfigList[index];
        if (!config.code.includes(code)) {
          // code没有符合的
          continue;
        }
        if (Array.isArray(config.otherCodeList) && config.otherCodeList.length) {
          // 有otherCodeList
          const findOtherCode = config.otherCodeList.find((it) => !otherCodeList.includes(it));
          if (findOtherCode) {
            // 触发里没有该otherCodeList
            continue;
          }
        }
        if (!Panel.getValue(config.enableKey)) {
          // 菜单未启用
          continue;
        }
        // 执行回调
        if (typeof config.callback === "function") {
          const result = config.callback({
            code: code,
            otherCodeList: otherCodeList,
            keyboardEvent,
          });
          if (result == null) {
            // 忽略
            continue;
          } else if (typeof result === "boolean" && result) {
            // 阻止触发
          }
        }
        // 阻止触发
        stopPropagation = true;
        break;
      }
      return stopPropagation;
    };
    const listener = DOMUtils.on(
      document,
      "keydown",
      (keyboardEvent) => {
        const disableHook = Reflect.get(keyboardEvent, "disableHook");
        if (disableHook) {
          return;
        }
        const flag = callback(keyboardEvent);
        if (flag) {
          DOMUtils.preventEvent(keyboardEvent, true);
        }
      },
      {
        capture: true,
        overrideTarget: false,
      }
    );
    return listener.off;
  },
  /**
   * 对直播消息过滤的劫持
   */
  liveMessage() {
    log.info(`对直播消息过滤的劫持`);
    Hook.window_webpack(
      "webpackChunkdouyin_live_v2",
      () => {
        return true;
      },
      (webpackExports) => {
        if (webpackExports == null || typeof webpackExports?.exports !== "object" || webpackExports?.exports == null) {
          return webpackExports;
        }
        if (webpackExports.loaded) return webpackExports;
        const values = OriginPrototype.Object.values(webpackExports?.exports);
        values.forEach((value) => {
          if (typeof value !== "function") {
            return;
          }
          if (
            typeof value.prototype?.start === "function" &&
            typeof value.prototype?.pause === "function" &&
            typeof value.prototype?.stop === "function" &&
            typeof value.prototype?.registerPublisher === "function" &&
            typeof value.prototype?.unregisterPublisher === "function" &&
            typeof value.prototype?.destroy === "function" &&
            typeof value.prototype?.getPlugin === "function" &&
            typeof value.prototype?.registerPlugin === "function" &&
            typeof value.prototype?.unregisterPlugin === "function"
          ) {
            log.success(`success hook live webpack：${webpackExports.id}`);
            // @ts-expect-error
            const version: string = value?.VERSION;
            log.success(`version：${version}`);
            const start = value.prototype.start;
            value.prototype.start = function (...args: any[]) {
              // const _onMessage = this?._onMessage;
              const decoder: {
                decode: (data: Uint8Array, method: string) => any;
                encode: Function;
                loadSchema: Function;
              } = this?.decoder;
              if (typeof decoder?.decode === "function") {
                log.success(`hook live message decode success`);
                const decode = decoder?.decode;
                this.decoder.decode = async function (...args2: any[]) {
                  const [, method] = args2;
                  const payload = await Reflect.apply(decode, this, args2);
                  const flag = await DouYinLiveMessage.execFilter(
                    {
                      payload: payload,
                    },
                    method
                  );
                  if (typeof flag === "boolean" && flag) {
                    log.success(`过滤：`, payload);
                    return;
                  }
                  return payload;
                };
              }
              if (typeof start === "function") {
                const startResult = Reflect.apply(start, this, args);
                return startResult;
              }
            };
          }
        });
        return webpackExports;
      }
    );
  },
  /**
   * 劫持消息解码函数
   */
  async hookLiveMessageDecoder() {
    DouYinLiveMessageFilter.init();
    // return DouYinLiveMessage.filterMessage();
    const decoder = await DOMUtils.wait(() => {
      // @ts-expect-error
      const __MESSAGE_INSTANCE__ = unsafeWindow["__MESSAGE_INSTANCE__"];
      const decoder: {
        decode: (data: Uint8Array, method: string) => any;
        encode: Function;
        loadSchema: Function;
      } = __MESSAGE_INSTANCE__?.decoder;
      return {
        data: decoder,
        success: typeof decoder?.decode === "function",
      };
    }, 5000);
    if (!decoder) {
      log.warn("can't find live message decoder");
      return DouYinLiveMessage.filterMessage();
    }
    log.success("hook live message decode success");
    const decode = decoder?.decode;
    decoder.decode = async function (...args2: any[]) {
      const [_, method] = args2;
      const payload = await Reflect.apply(decode, this, args2);
      const flag = await DouYinLiveMessage.execFilter(
        {
          payload: payload,
        },
        method
      );
      if (typeof flag === "boolean" && flag) {
        if (import.meta.env.DEV) {
          log.success(`过滤：`, payload);
        }
        return {};
      }
      return payload;
    };
    return [
      () => {
        decoder.decode = decode;
      },
    ];
  },
  /**
   * 后台标签页降频 requestAnimationFrame（不影响后台听直播声音）
   */
  throttleHiddenRAF() {
    log.info(`启用后台标签页降频`);
    const rawRAF = unsafeWindow.requestAnimationFrame;
    if (typeof rawRAF !== "function") {
      return;
    }
    const boundRawRAF = rawRAF.bind(unsafeWindow);
    unsafeWindow.requestAnimationFrame = function (callback: FrameRequestCallback) {
      if (document.hidden) {
        return unsafeWindow.setTimeout(() => {
          callback(typeof performance !== "undefined" ? performance.now() : Date.now());
        }, 500);
      }
      return boundRawRAF(callback);
    };
    return () => {
      unsafeWindow.requestAnimationFrame = rawRAF;
    };
  },
};
