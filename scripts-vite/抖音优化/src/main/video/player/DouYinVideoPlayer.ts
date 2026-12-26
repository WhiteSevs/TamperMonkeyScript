import { $, $$, DOMUtils, addStyle, log, pops, utils } from "@/env";
import { DouYinElement } from "@/main/DouYinElement";
import { DouYinRouter } from "@/router/DouYinRouter";
import { DouYinElementUtil } from "@/utils/DouYinElementUtil";
import { DouYinUtils } from "@/utils/DouYinUtils";
import { addBlockCSS } from "@components/env.base";
import { Panel } from "@components/setting/panel";
import { ReactUtils } from "@components/utils/ReactUtils";
import type { ReactFiberNode } from "@whitesev/utils/dist/types/src/types/React.js";
import Qmsg from "qmsg";
import { GM_download, unsafeWindow } from "ViteGM";
import type { DouYinVideoAwemeInfoWithDOM, DouYinVideoConversionInfo } from "../../../../types/DouYinVideoType";
import { DouYinVideoBlock } from "../block/DouYinVideoBlock";
import { DouYinVideoBlock_BottomToolbar_PlayerComponents } from "../block/DouYinVideoBlock_BottomToolbar_PlayerComponents";
import { DouYinVideoBlock_BottomToolbar_videoInfo } from "../block/DouYinVideoBlock_BottomToolbar_videoInfo";
import { DouYinVideoBlock_RightToolbar } from "../block/DouYinVideoBlock_RightToolbar";
import { DouYinVideoElementAutoHide, DouYinVideoElementAutoHideInjectAttr } from "../DouYinVideoElementAutoHide";
import { DouYinVideoFilter } from "../filter/DouYinVideoFilter";
import { DouYinVideoFilterBase } from "../filter/DouYinVideoFilterBase";
import { DouYinVideoMobileMode } from "./DouYinVideoMobileMode";
import { DouYinVideoPlayerBlockMouseHoverTip } from "./DouYinVideoPlayerBlockMouseHoverTip";
import { DouYinVideoPlayerShortCut } from "./DouYinVideoPlayerShortCut";

/**
 * 视频播放器的播放速度
 */
export type VideoPlayerRate = "0.75" | "1" | "1.25" | "1.5" | "1.75" | "2" | "3";

export const DouYinVideoPlayer = {
  $flag: {
    isWaitEnterFullScreen: false,
  },
  init() {
    DouYinVideoBlock.init();
    Panel.onceExec("dy-short-cut", () => {
      DouYinVideoPlayerShortCut.init();
    });
    DouYinVideoPlayerBlockMouseHoverTip.init();
    DouYinVideoMobileMode.init();
    Panel.execMenuOnce("fullScreen", (config) => {
      return this.fullScreen(config.value);
    });
    Panel.execMenuOnce("parseVideo", () => {
      return this.supportVideoDownloader();
    });
    Panel.execMenuOnce("dy-video-hookCopyLinkButton", () => {
      return this.hookCopyLinkButton();
    });
    Panel.exec(
      ["autoEnterElementFullScreen", "search-autoEnterElementFullScreen"],
      () => {
        this.autoEnterElementFullScreen();
      },
      (keyList) => {
        const [mainKey, childKey] = keyList;
        const mainValue = Panel.getValue<boolean>(mainKey);
        const childValue = Panel.getValue<number>(childKey);
        if (DouYinRouter.isSearch()) {
          if (mainValue) {
            if (childValue == 1) {
              // 开
              return true;
            } else if (childValue == 0) {
              // 关
              return false;
            } else {
              // 默认
            }
          }
        }
        return mainValue;
      },
      false
    );
    Panel.execMenuOnce("dy-video-doubleClickAction", (option) => {
      if (option.value === "") return;
      return this.doubleClickAction(option.value);
    });
    Panel.execMenuOnce(["dy-video-bgColor-enable", "dy-video-changeBackgroundColor"], (option) => {
      return this.changeBackgroundColor(option.value[1]);
    });
    Panel.execMenuOnce("dy-video-removeStyle-bottom", () => {
      return this.removeStyleBottom();
    });
    Panel.execMenuOnce("dy-video-disableRightToolbarTransform", () => {
      return this.disableRightToolbarTransform();
    });
    Panel.exec<number>(
      "chooseVideoDefinition",
      ({ value }) => this.chooseQuality(value),
      ([key]) => Number(Panel.getValue(key)) !== -999
    );
    Panel.execMenuOnce("dy-video-object-fit", (option) => {
      return this.objectFit(option.value);
    });
    Panel.execMenuOnce(["dy-video-playbackrate", "dy-video-playbackrate-select-value"], (option) => {
      const rate = option.value[1];
      if (utils.isNull(rate)) return;
      return this.playbackrate(rate);
    });
    Panel.execMenuOnce("dy-video-allowSelectTitleText", () => {
      return this.allowSelectTitleText();
    });
    Panel.execMenuOnce("dy-video-playerCollectShowScroll", () => {
      return this.playerCollectShowScroll();
    });
    DOMUtils.onReady(() => {
      Panel.execMenuOnce("dy-video-waitToRemovePauseDialog", () => {
        return this.waitToRemovePauseDialog();
      });
      Panel.execMenuOnce("dy-video-autoHideBottomControls", (config) => {
        return this.autoHideBottomControls(config.value);
      });
      Panel.execMenuOnce("dy-video-rightToolBarAutoHide", () => {
        return this.rightToolBarAutoHide();
      });
      Panel.execMenuOnce("dy-video-commentTimeJump", () => {
        return this.commentTimeJump();
      });
      Panel.execMenuOnce("dy-video-showLikeCommentCollectShareCount", () => {
        return this.showCompleteLikeCommentCollectShareCount();
      });
    });
  },
  /**
   * 沉浸模式
   */
  fullScreen(mode: boolean | "mouseEnterShow" | "bottomInfoWrap-rightToolBar") {
    log.info("沉浸模式：" + mode);
    const result = [];
    if (typeof mode === "boolean" && mode) {
      // 全部
      result.push(
        addBlockCSS(
          /* 中间底部的视频控制工具栏 */
          "xg-controls.xgplayer-controls"
        )
      );
      // 左上角搜索框
      result.push(...DouYinVideoBlock.blockSearchFloatingBar());
      // 右侧工具栏
      result.push(DouYinVideoBlock_RightToolbar.blockToolBar());
      // 底部视频信息
      result.push(DouYinVideoBlock_BottomToolbar_videoInfo.blockVideoInfoWrap());
      // 底部播放器组件
      result.push(DouYinVideoBlock_BottomToolbar_PlayerComponents.blockBottomVideoToolBar());
      // 右上角的消息
      result.push(DouYinVideoBlock.blockMessage());

      result.push(
        addStyle(/*css*/ `
			/* 视频全屏 */
			xg-video-container.xg-video-container{
				bottom: 0px !important;
			}
			/* 图文的图片全屏 */
			.basePlayerContainer  .focusPanel .dySwiperSlide img[src]{
        height: 100%;
        object-fit: contain;
        transform: translateY(-50%);
        top: 50%;
        position: relative;
			}
      /* 修复有时候背景为全黑的问题 */
      .isCssFullScreen .basePlayerContainer video{
        height: calc(100% - 2px) !important;
      }
      `)
      );
    } else if (mode === "mouseEnterShow") {
      const delayTimeKey = "dy-video-fullScreen-mouseEnterShow-delayTime";
      const delayTime = Panel.getDynamicValue<number>(delayTimeKey, Panel.getDefaultValue(delayTimeKey) ?? 3000);
      const getDelay = () => Math.max(0, Number(delayTime.value ?? 3000));

      const UI_IDLE = "dy-immersive-ui-idle";
      const CURSOR_IDLE = "dy-immersive-cursor-idle";

      // 鼠标悬停在这些区域时不隐藏（底部文案区、底部附加标签 + 右侧工具栏）
      const KEEP_SELECTORS = [
        // 视频信息
        "#video-info-wrap",
        // 播放器底部的信息，如：点击推荐
        ".player-position-box-bottom",
        ".basePlayerContainer .player-position-box-bottom",
        // 左下角“共xx人推荐”/点击推荐标签、购物锚点、标题上方标签（每周精选/游戏评分等）
        ".xgplayer-recommend-tag",
        '[class*="recommend-tag"]',
        ".xgplayer-shop-anchor",
        "span:has(+#video-info-wrap):has(img)",
        "span:has(+div #video-info-wrap):has(img)",
        '.douyin-player > div > div:has(img[src*="/game_center/"]):not(:has(#video-info-wrap))',
        // 右侧工具栏
        ".positionBox",
        // 直播
        '[data-e2e="feed-live"] .douyin-player > div:has([aria-label*="直播"])',
      ];

      // 空闲时需要隐藏的全部界面元素
      const OVERLAYS = [
        ...KEEP_SELECTORS,
        // 视频控件（兼容旧版 xg-controls 与新版 .douyin-player-controls）
        "xg-controls",
        "xg-controls.xgplayer-controls",
        ".douyin-player-controls",
        // 直播右侧更多按钮
        '[data-e2e="feed-live"] .douyin-player > div:has(svg path[d="M13.556 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM19.778 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM24.222 19.556a1.778 1.778 0 1 0 0-3.556 1.778 1.778 0 0 0 0 3.556z"])',
      ];

      const UI_PREFIX = `html.${UI_IDLE}.${UI_IDLE}.${UI_IDLE}`;
      const CURSOR_PREFIX = `html.${CURSOR_IDLE}.${CURSOR_IDLE}.${CURSOR_IDLE}`;

      result.push(
        addStyle(/*css*/ `
        ${OVERLAYS.join(",\n        ")}{
          transition: opacity 0.2s ease !important;
        }
        ${UI_PREFIX} ${OVERLAYS.join(`,\n        ${UI_PREFIX} `)}{
          opacity: 0 !important;
        }
        ${CURSOR_PREFIX},
        ${CURSOR_PREFIX} *,
        ${CURSOR_PREFIX} :fullscreen,
        ${CURSOR_PREFIX} :fullscreen *{
          cursor: none !important;
        }
      `)
      );

      let idleTimer: number | undefined;
      let switchTimer: number | undefined;
      let lastX = -1;
      let lastY = -1;
      let isMouseDown = false;

      const isTyping = () => {
        const el = document.activeElement as HTMLElement | null;
        if (!el) return false;
        return el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable;
      };

      const isHoveringKeepZone = () =>
        KEEP_SELECTORS.some((sel) => {
          try {
            return !!document.querySelector(`${sel}:hover`);
          } catch {
            return false;
          }
        });

      // 鼠标静止到期：隐藏界面与鼠标指针
      const enterFullIdle = () => {
        if (isMouseDown || isTyping() || isHoveringKeepZone()) return;
        document.documentElement.classList.add(UI_IDLE, CURSOR_IDLE);
      };

      // 真实移动/点击鼠标：唤醒全部界面与指针
      const wakeAllByMouse = () => {
        document.documentElement.classList.remove(UI_IDLE, CURSOR_IDLE);
        window.clearTimeout(idleTimer);
        window.clearTimeout(switchTimer);
        idleTimer = window.setTimeout(enterFullIdle, getDelay());
      };

      // 键盘/滚轮切换新视频：短暂弹出全部界面，指针维持隐藏状态
      const onSwitchVideo = () => {
        document.documentElement.classList.remove(UI_IDLE);
        window.clearTimeout(switchTimer);
        switchTimer = window.setTimeout(() => {
          if (isMouseDown || isTyping()) return;
          const cursorVisible = !document.documentElement.classList.contains(CURSOR_IDLE);
          if (cursorVisible && isHoveringKeepZone()) return;
          document.documentElement.classList.add(UI_IDLE);
        }, getDelay());
      };

      const onMouseMove = (e: MouseEvent) => {
        if (e.clientX === lastX && e.clientY === lastY) return;
        lastX = e.clientX;
        lastY = e.clientY;
        wakeAllByMouse();
      };
      const onMouseDown = () => {
        isMouseDown = true;
        wakeAllByMouse();
      };
      const onMouseUp = () => {
        isMouseDown = false;
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(enterFullIdle, getDelay());
      };
      const onKeyDown = (e: KeyboardEvent) => {
        if (isTyping()) return;
        if (
          e.key === "ArrowDown" ||
          e.key === "ArrowUp" ||
          e.key === "s" ||
          e.key === "S" ||
          e.key === "w" ||
          e.key === "W"
        ) {
          onSwitchVideo();
        }
      };
      const onWheel = () => {
        if (!isTyping()) onSwitchVideo();
      };
      const onFullScreenChange = () => {
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(enterFullIdle, getDelay());
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("mousedown", onMouseDown, { passive: true });
      window.addEventListener("mouseup", onMouseUp, { passive: true });
      window.addEventListener("keydown", onKeyDown, { capture: true, passive: true });
      window.addEventListener("wheel", onWheel, { capture: true, passive: true });
      document.addEventListener("fullscreenchange", onFullScreenChange);

      idleTimer = window.setTimeout(enterFullIdle, getDelay());

      result.push(() => {
        window.clearTimeout(idleTimer);
        window.clearTimeout(switchTimer);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mousedown", onMouseDown);
        window.removeEventListener("mouseup", onMouseUp);
        window.removeEventListener("keydown", onKeyDown, { capture: true });
        window.removeEventListener("wheel", onWheel, { capture: true });
        document.removeEventListener("fullscreenchange", onFullScreenChange);
        document.documentElement.classList.remove(UI_IDLE, CURSOR_IDLE);
        delayTime.destory();
      });
    } else if (mode === "bottomInfoWrap-rightToolBar") {
      // 隐藏底部信息区域和右侧工具栏
      // 左上角搜索框
      result.push(...DouYinVideoBlock.blockSearchFloatingBar());
      // 右侧工具栏
      result.push(DouYinVideoBlock_RightToolbar.blockToolBar());
      // 底部视频信息
      result.push(...DouYinVideoBlock_BottomToolbar_videoInfo.blockVideoInfoWrap());
    } else {
      log.warn("未知mode参数: " + mode);
    }
    return result;
  },
  /**
   * 自动进入全屏
   * @param [userKeyBoard=false] 是否使用键盘触发
   * @param [isWebSiteFullScreen=true] 是否是网页全屏，默认（true），否则是全屏
   */
  autoEnterElementFullScreen(userKeyBoard = false, isWebSiteFullScreen = true) {
    if (this.$flag.isWaitEnterFullScreen) {
      log.warn(`已存在等待进入全屏...`);
      return;
    }
    this.$flag.isWaitEnterFullScreen = true;
    if (userKeyBoard) {
      // 使用键盘事件触发全屏
      // 优点：只要抖音不修改触发全屏的快捷键，则此方案可以一直使用
      const keyboardEventDict: KeyboardEventInit = isWebSiteFullScreen
        ? {
            bubbles: true,
            cancelable: true,
            key: "Y",
            code: "KeyY",
          }
        : {
            bubbles: true,
            cancelable: true,
            key: "H",
            code: "KeyH",
          };
      const keydownEvent = new KeyboardEvent("keydown", keyboardEventDict);
      DOMUtils.emit(document.body || document, keydownEvent, {
        disableHook: true,
      });
      this.$flag.isWaitEnterFullScreen = false;
      log.success(`成功自动进入${isWebSiteFullScreen ? "网页" : ""}全屏:使用快捷键触发的方式`);
    } else {
      // 点击全屏按钮来触发全屏
      DOMUtils.onReady(() => {
        ReactUtils.waitReactPropsToSet(
          () => {
            if (isWebSiteFullScreen) {
              if (DouYinRouter.isLive()) {
                // 直播的网页全屏按钮
                return $(DouYinElement.liveWebsiteFullScreen());
              } else {
                return (
                  // 普通视频的网页全屏按钮
                  $(DouYinElement.videoFullScreen()) ||
                  // 搜索页面的网页全屏按钮↓
                  $(DouYinElement.searchPageActiveVideoFullScreen())
                );
              }
            } else {
              if (DouYinRouter.isLive()) {
                // 直播的进入全屏按钮
                return (
                  $(DouYinElement.liveFullScreen()) ||
                  // 直播的退出全屏按钮
                  $(DouYinElement.liveQuitFullScreen())
                );
              } else {
                // 普通视频的全屏按钮
                return $(DouYinElement.activeVideoFullScreen());
              }
            }
          },
          "reactProps",
          {
            check(reactInstance) {
              return typeof reactInstance?.onClick === "function";
            },
            set: (reactInstance, $target) => {
              this.$flag.isWaitEnterFullScreen = false;
              log.success(`成功自动进入${isWebSiteFullScreen ? "网页" : ""}全屏：通过点击按钮触发的方式`);
              $target.click();
            },
          }
        );
      });
    }
  },
  /**
   * 双击video动作
   * @param action 动作
   */
  doubleClickAction(action: "website-fullscreen" | "fullscreen") {
    const isWebSiteFullScreen = action === "website-fullscreen";
    log.info("双击video动作：" + action);
    let videoPaused: boolean = false;
    const listener = DOMUtils.onOneOrDouble(
      document,
      [".newVideoPlayer", ".slider-video"],
      (evt, $selector, options) => {
        if (options.isDouble) {
          // 双击
          DOMUtils.preventEvent(evt);
          this.autoEnterElementFullScreen(true, isWebSiteFullScreen);
        }
        const $video = $selector.querySelector("video");
        if (!$video) {
          Qmsg.error("未找到video元素");
          return;
        }
        if (options.isDouble) {
          // 恢复播放状态
          // 因为如果双击前是暂停状态，那双击后会导致video暂停，所以这里恢复播放状态
          if (videoPaused) {
            log.info(`双击动作：${$video.paused ? "由暂停恢复到双击前的播放" : "保持暂停"}`);
            $video.pause();
          } else {
            log.info(`双击动作：${$video.paused ? "保持播放" : "由播放恢复到双击前的暂停"}`);
            $video.play();
          }
        } else {
          // 单击
          videoPaused = $video.paused;
        }
      },
      {
        eventType: "click",
        checkClickTime: 288,
        capture: true,
        overrideTarget: false,
      }
    );
    return listener.off;
  },
  /**
   * 按当前视频可用的档位选择清晰度
   * @param mode 设置面板保存的档位，0 为智能，-999 为无
   */
  chooseQuality(mode: number) {
    const heightByMode: Partial<Record<number, number>> = {
      [-2]: 2160,
      [-1]: 1440,
      0: 0,
      1: 1080,
      2: 720,
      3: 540,
      4: 360,
    };
    const maxHeight = heightByMode[mode];
    if (maxHeight == null) return;

    const menuSelector = "xg-icon.xgplayer-playclarity-setting, dy-icon.douyin-player-playclarity-setting";
    const optionSelector = ".gear .virtual > .item";
    const namedHeights = new Map([
      ["2K", 1440],
      ["4K", 2160],
      ["8K", 4320],
      ["高清", 1080],
      ["清晰", 720],
      ["流畅", 540],
      ["极速", 360],
      ["智能", 0],
      ["自动", 0],
    ]);
    const getHeight = (label: string) => {
      const pixels = /(\d{3,4})\s*P\b/i.exec(label);
      if (pixels) return Number(pixels[1]);
      const kilo = /\b([248])\s*K\b/i.exec(label);
      return namedHeights.get(kilo ? `${kilo[1]}K` : label.trim()) ?? -1;
    };
    const isAvailable = ($item: HTMLElement) =>
      !$item.matches('[disabled], [aria-disabled="true"], .disabled') &&
      !$('.login, .loginV2, [aria-disabled="true"]', $item) &&
      !/登录|会员专享|付费/.test($item.textContent);

    const getActiveMenu = () => {
      let pausedMenu: HTMLElement | undefined;
      for (const { $el: $video, nodeCenterX, nodeCenterY } of DouYinElementUtil.getInViewVideo()) {
        const $player = $video.closest(".xgplayer, .douyin-player, .basePlayerContainer");
        if (!$player || $player.closest('[data-e2e="feed-live"]')) continue;
        const $menu = $(menuSelector, $player);
        if (!$menu) continue;
        const $slide =
          $player.closest('[data-e2e="feed-active-video"], [data-e2e="video-detail"], .sliderVideo') ?? $player;
        // 详情弹层下方的信息流也可能有正在播放的视频。
        if (!$slide.contains(document.elementFromPoint(nodeCenterX, nodeCenterY))) continue;
        if ($slide.matches('[data-e2e="feed-active-video"]') || !$video.paused) return $menu;
        pausedMenu ??= $menu;
      }
      return pausedMenu;
    };

    let clip:
      | { menu: HTMLElement; key: string; manual: boolean; target: string; attempts: number; retryAt: number }
      | undefined;
    const getClip = ($menu: HTMLElement) => {
      // 两种播放器都在此类名中携带视频 ID 和挂载时间，可识别复用同一节点的下一条视频。
      const key =
        Array.from($menu.classList).find((name) => name.includes("playclarity-setting-unique-")) ??
        $menu.closest("[data-e2e-vid]")?.getAttribute("data-e2e-vid") ??
        location.href;
      if (clip?.menu !== $menu || clip.key !== key) {
        clip = { menu: $menu, key, manual: false, target: "", attempts: 0, retryAt: 0 };
      }
      return clip;
    };
    const apply = () => {
      if (document.hidden) return;
      const $menu = getActiveMenu();
      if (!$menu) return;
      const current = getClip($menu);
      if (current.manual) return;

      const [best] = $$(optionSelector, $menu)
        .filter(isAvailable)
        .map(($item) => ({ $item, height: getHeight($item.textContent), hdr: /HDR/i.test($item.textContent) }))
        .filter(({ height }) => height >= 0 && height <= maxHeight)
        // 同分辨率优先选择普通档，智能（0）排在所有固定档位之后。
        .sort((a, b) => b.height - a.height || Number(a.hdr) - Number(b.hdr));
      if (!best || best.$item.classList.contains("selected")) return;
      const label = best.$item.textContent.trim();
      if (current.target !== label) {
        current.target = label;
        current.attempts = 0;
        current.retryAt = 0;
      }
      if (current.attempts >= 3 || performance.now() < current.retryAt) return;
      current.attempts++;
      current.retryAt = performance.now() + 2500;
      best.$item.click();
    };

    const manual = DOMUtils.on(
      document,
      "click",
      optionSelector,
      (event, $item) => {
        if (!event.isTrusted) return;
        const $menu = $item.closest<HTMLElement>(menuSelector);
        if ($menu && isAvailable($item)) getClip($menu).manual = true;
      },
      { capture: true, overrideTarget: false }
    );
    const playing = DOMUtils.on(document, "playing", apply, { capture: true });
    const visibility = DOMUtils.on(document, "visibilitychange", apply);
    apply();
    // 清晰度菜单可能晚于 playing 事件挂载，暂停时也可能重建。
    const timer = window.setInterval(apply, 1000);
    return [manual.off, playing.off, visibility.off, () => window.clearInterval(timer)];
  },
  /**
   * 选择视频倍速
   * @param [rate="1"] 倍速
   */
  chooseVideoRate(rate: VideoPlayerRate = "1") {
    const Definition_Key = "player_playbackratio";
    /**
     * 设置播放倍速
     *
     * 先设置session的值，再调用更新函数
     * @param value
     */
    const setRate = function (value: VideoPlayerRate = "1") {
      unsafeWindow.sessionStorage.setItem(Definition_Key, value);
      let isSuccess = false;
      const $$playbackSetting = [
        ...$$<HTMLLIElement>("xg-icon.xgplayer-playback-setting"),
        ...$$<HTMLElement>(".douyin-player-playback-setting"),
      ];
      if (!$$playbackSetting.length) {
        Qmsg.error("未找到倍速按钮元素");
        return;
      }
      $$playbackSetting.forEach(($playbackSetting) => {
        const $video = DouYinElementUtil.findUpward<HTMLVideoElement>($playbackSetting, "video");
        if ($video) {
          $video.playbackRate = Number(value);
        }
        const $container = utils.getReactInstance($playbackSetting).reactContainer;
        const updatePlayBackRatio = $container?.memoizedState?.element?.props?.xgCase?.updatePlayBackRatio;
        if (typeof updatePlayBackRatio === "function") {
          updatePlayBackRatio();
          isSuccess = true;
        }
      });
      if (!isSuccess) {
        Qmsg.error("设置倍速失败，原因：未找到更新播放倍速的函数");
      } else {
        log.success("调用函数设置倍速成功");
      }
      return isSuccess;
    };
    return setRate(rate);
  },
  /**
   * 视频下载支持
   * @param $parseNode 需要解析的元素
   */
  supportVideoDownloader($parseNode?: Element) {
    log.info("视频下载支持");
    type ParseVideoDownloadInfo = {
      /**
       * 视频宽度
       */
      width: number;
      /**
       * 视频高度
       */
      height: number;
      /**
       * 视频帧率
       */
      fps: number;
      /**
       * 视频格式
       * @example
       * "mp4"
       * @example
       * "dash"
       */
      format: string;
      /**
       * 视频大小
       */
      dataSize: number;
      /**
       * 视频链接
       */
      url: string;
      /**
       * 视频链接（备用）
       */
      backUrl: string[];
    };
    type ParseMusicDownloadInfo = {
      /** 专辑名，一般情况下是空字符串 */
      album: string;
      /** 作者名 */
      author: string;
      /** 音乐名 */
      title: string;
      /** 播放时长 */
      duration: number;
      /** 播放链接 */
      url: string;
      /** 播放链接（备用） */
      backUrl: string[];
    };
    type ParsePictureDownloadInfo = {
      /**
       * 图片链接
       */
      url: string;
      /**
       * 图片宽度
       */
      width: number;
      /**
       * 图片高度
       */
      height: number;
      /**
       * 图文视频
       */
      video?: ParseVideoDownloadInfo[];
    };
    /**
     * 显示弹窗
     * @param data
     */
    const showParseInfoDialog = (data: {
      isFromNetWork: boolean;
      videoInfo?: {
        author: string;
        desc: string;
      };
      musicDownloadInfo?: {
        fileName: string;
        urlInfoList: ParseMusicDownloadInfo[];
      };
      videoDownloadInfo?: {
        fileName: string;
        urlInfoList: ParseVideoDownloadInfo[];
      };
      pictureDownloadInfo?: {
        fileName: string;
        urlInfoList: ParsePictureDownloadInfo[];
      };
    }) => {
      let showHTML = "";
      let showParseVideoInfoHTML = "";
      let showParseMusicInfoHTML = "";
      let showParsePictureInfoHTML = "";
      if (data.videoInfo) {
        showHTML += /*html*/ `
        <div class="dy-link-info-wrapper dy-link-item">
          <div class="dy-info-name">
            <span>作者：</span>
            <span>${data.videoInfo.author}</span>
          </div>
          <div class="dy-info-desc">
            <span>文案：</span>
            <span>${data.videoInfo.desc}</span>
          </div>
        </div>
        `;
      }
      // 显示视频信息
      if (data.videoDownloadInfo) {
        data.videoDownloadInfo.urlInfoList.forEach((downloadInfo) => {
          const { width: videoWidth, height: videoHeight } = downloadInfo;
          // 画质+帧率
          // 画质+帧率
          const videoQualityInfo = `${videoWidth}x${videoHeight} @${downloadInfo.fps}`;
          // 画质(转换后的名称)
          let videoQualityTransform: string = videoWidth.toString();
          // 3840x2160
          // 2560x1440
          // 1920x1300
          // 1960x1200
          // ---------
          // 1920x1080
          // 1764x1080
          // 1620x1080
          // 1926x1076
          // 1280x720
          // 1176x720
          // 1024x576
          // 940x576
          // 864x576
          // 960x540
          // 810x540
          const qualityMax = Math.max(videoWidth, videoHeight);
          const qualityMin = Math.min(videoWidth, videoHeight);
          if (qualityMax > 1920 && qualityMin > 1080) {
            // 1080p以上
            // 2k 4K 8k
            // 1960x1200 这算2k
            if (qualityMax > 7000 && qualityMax < 9000) {
              videoQualityTransform = "8K";
            } else if (qualityMax > 3500) {
              videoQualityTransform = "4K";
            } else if (qualityMax > 2000) {
              videoQualityTransform = "2K";
            } else {
              // 假2k
              videoQualityTransform = `${qualityMin}P`;
            }
          } else {
            // 1080P 720P 540P 360P
            // 576P
            videoQualityTransform = `${qualityMin}P`;
          }
          let downloadFileName = data.videoDownloadInfo!.fileName;
          // 占位符替换
          downloadFileName = transformDownloadFileName(
            {
              quality: videoQualityInfo,
              "quality-t": videoQualityTransform,
            },
            downloadFileName
          );
          // 文件名加上格式
          downloadFileName = downloadFileName + "." + downloadInfo.format;
          showParseVideoInfoHTML += /*html*/ `
          <div class="dy-link-item">
            <div class="dy-link-item-name">
              <span>清晰度信息：</span>
              <span>${videoQualityInfo} - ${videoQualityTransform}</span>
            </div>
            <div class="dy-link-item-size">
              <span>视频大小：</span>
              <span>${downloadInfo.dataSize ? utils.formatByteToSize(downloadInfo.dataSize) : "未知大小"}</span>
            </div>
            <div class="dy-link-item-download-uri">
              <span>下载地址：</span>
              <a href="${downloadInfo.url}" data-format="mp4" data-file-name="${downloadFileName}" download="${downloadFileName}" filename>${downloadInfo.url}</a>
            </div>
            ${
              downloadInfo.backUrl.length
                ? /*html*/ `
              <div class="dy-link-item-back-uri">
                <span>备用地址：</span>
                ${downloadInfo.backUrl
                  .map((url, index) => {
                    return /*html*/ `
                    <a href="${url}" data-format="mp4" data-file-name="${downloadFileName}" download="${downloadFileName}">地址${index + 1}</a>
                  `;
                  })
                  .join("，")}
              </div>
            `
                : ""
            }
          </div>`;
        });

        if (utils.isNotNull(showParseVideoInfoHTML)) {
          showHTML += /*html*/ `<div class="dy-link-download-wrapper">${showParseVideoInfoHTML}</div>`;
        }
      }
      // 显示背景音乐信息
      if (data.musicDownloadInfo) {
        data.musicDownloadInfo.urlInfoList.forEach((downloadInfo) => {
          let downloadFileName = data.musicDownloadInfo!.fileName;
          // 占位符替换
          downloadFileName = transformDownloadFileName({}, downloadFileName);
          // 文件名加上格式
          downloadFileName = downloadFileName + ".mp3";
          showParseMusicInfoHTML += /*html*/ `
          <div class="dy-link-item">
            ${
              utils.isNotNull(downloadInfo.album)
                ? /*html*/ `
            <div class="dy-link-item-name">
              <span>专辑：</span><span>${downloadInfo.album}</span>
            </div>`
                : ""
            }
            <div class="dy-link-item-name">
              <span>音乐人：</span>
              <span>${downloadInfo.author}</span>
            </div>
            <div class="dy-link-item-title">
              <span>音乐名称：</span>
              <span>${downloadInfo.title}</span>
            </div>
            <div class="dy-link-item-title">
              <span>播放时长：</span>
              <span>${downloadInfo.duration ? DouYinUtils.parseDuration(downloadInfo.duration) : "未知时长"}</span>
            </div>
            <div class="dy-link-item-download-uri">
              <span>下载地址：</span>
              <a href="${downloadInfo.url}" data-format="mp3" data-file-name="${downloadFileName}" download="${downloadFileName}">${downloadInfo.url}</a>
            </div>
            ${
              downloadInfo.backUrl.length
                ? /*html*/ `
              <div class="dy-link-item-back-uri">
                <span>备用地址：</span>
                ${downloadInfo.backUrl
                  .map((url, index) => {
                    return /*html*/ `
                    <a href="${url}" data-format="mp3" data-file-name="${downloadFileName}" download="${downloadFileName}">地址${index + 1}</a>
                  `;
                  })
                  .join("，")}
              </div>
            `
                : ""
            }
          </div>
          `;
        });
        if (utils.isNotNull(showParseMusicInfoHTML)) {
          showHTML += /*html*/ `<div class="dy-link-download-wrapper">${showParseMusicInfoHTML}</div>`;
        }
      }
      // 显示图片信息
      if (data.pictureDownloadInfo) {
        data.pictureDownloadInfo?.urlInfoList.forEach((downloadInfo, index) => {
          const pictureSizeInfo = `${downloadInfo.width}x${downloadInfo.height}`;
          let downloadFileName = data.pictureDownloadInfo!.fileName;
          // 占位符替换
          downloadFileName = transformDownloadFileName(
            {
              quality: pictureSizeInfo,
              "quality-t": pictureSizeInfo,
            },
            downloadFileName
          );
          // 文件名加上格式
          downloadFileName = downloadFileName + ".png";
          showParsePictureInfoHTML += /*html*/ `
          <div class="dy-link-item">
            <div class="dy-card-wrapper">
              <div class="dy-img-wrapper">
                <a class="dy-cover-link" href="${downloadInfo.url}" data-format="png" data-file-name="${downloadFileName}" download="${downloadFileName}">
                  <img src="${downloadInfo.url}" loading="lazy" />
                </a>
              </div>
              <div class="dy-card_stats" data-size-info>
                <span>${pictureSizeInfo}</span>
              </div>
              ${
                downloadInfo.video?.length
                  ? /*html*/ `
              <div class="dy-card_stats" data-video="true" data-index="${index}">
                <span>视频</span>
              </div>  
              `
                  : ""
              }
            </div>
          </div>`;
        });

        if (utils.isNotNull(showParsePictureInfoHTML)) {
          showHTML += /*html*/ `<div class="dy-link-download-wrapper">${showParsePictureInfoHTML}</div>`;
        }
      }
      const $dialog = pops.alert({
        title: {
          text: `视频解析（${data.isFromNetWork ? "NetWork" : "DOM"}）`,
          position: "center",
        },
        content: {
          text: showHTML,
          html: true,
        },
        mask: {
          enable: true,
          clickEvent: {
            toClose: true,
          },
        },
        btn: {
          ok: {
            enable: false,
          },
        },
        width: window.innerWidth > 550 ? "550px" : "88vw",
        height: window.innerHeight > 550 ? "550px" : "80vh",
        drag: true,
        dragLimit: true,
        only: true,
        style: /*css*/ `
          .dy-link-info-wrapper,
          .dy-link-download-wrapper{
            border: 1px solid #000000;
            border-radius: 5px;
            margin: 10px;
          }
          .dy-link-item > div{
            display: flex;
          }
          .dy-link-info-wrapper > div > span{
            white-space: normal;
          }
          .dy-link-info-wrapper > div > span:first-child{
            white-space: nowrap;
          }
          .dy-link-item,
          .dy-link-download-wrapper a{
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .dy-link-info-wrapper > div,
          .dy-link-download-wrapper > div{
            margin: 10px;
          }
          .dy-link-download-wrapper:has(.dy-img-wrapper){
            display: flex;
            flex-wrap: wrap;
          }
          .dy-card-wrapper{
            position: relative;
            overflow: hidden;
            width: 220px;
            height: 220px;
          }
          .dy-img-wrapper{
            width: 100%;
            height: 100%;
          }
          .dy-card_stats{
            position: absolute;
            z-index: 2;
            width: 100%;
            font-size: .8em;
            color: #fff;
            display: flex;
            justify-content: space-around;
            align-items: center;
            flex-direction: row;
            cursor: pointer;
          }
          .dy-card_stats[data-video]{
            background: linear-gradient(180deg, rgba(0, 0, 0, .85), transparent);
            top: 0px;
            padding-top: 2px;
          }
          .dy-card_stats[data-size-info]{ 
            background: linear-gradient(0deg, rgba(0, 0, 0, .85), transparent);
            bottom: 0px;
            padding-bottom: 2px;
          }
          .dy-card_stats span{

          }
          .dy-cover-link{

          }
          .dy-cover-link img{
            object-fit: cover;
            width: 100%;
            height: 100%;
          }
          `,
      });
      DOMUtils.on(
        $dialog.$pops,
        "click",
        `.dy-card-wrapper:has(.dy-card_stats[data-video][data-index])`,
        (evt, $click) => {
          DOMUtils.preventEvent(evt);
          const $cardStats = $click.querySelector<HTMLElement>(".dy-card_stats[data-video][data-index]")!;
          const index = Number($cardStats.getAttribute("data-index"));
          if (isNaN(index)) {
            Qmsg.error("未获取到index");
            return;
          }
          const pictureInfo = data.pictureDownloadInfo!.urlInfoList[index];
          if (pictureInfo == null) {
            Qmsg.error("未获取到图片信息");
            return;
          }
          const clonePictureInfo = structuredClone(pictureInfo);
          const video = clonePictureInfo.video!;
          clonePictureInfo.video = [];
          showParseInfoDialog({
            isFromNetWork: data.isFromNetWork,
            videoInfo: data.videoInfo,
            videoDownloadInfo: {
              fileName: data.videoDownloadInfo?.fileName!,
              urlInfoList: video,
            },
            pictureDownloadInfo: {
              fileName: data.pictureDownloadInfo?.fileName!,
              urlInfoList: [clonePictureInfo],
            },
          });
        },
        { capture: true, overrideTarget: false }
      );
      DOMUtils.on(
        $dialog.$pops,
        "click",
        "a",
        (evt, $click) => {
          DOMUtils.preventEvent(evt);
          const url = $click.getAttribute("href")!;
          // const format = $click.getAttribute("data-format");
          let fileName = $click.getAttribute("data-file-name")!;
          /**
           * 测试是否支持GM_download
           */
          const isSupport_GM_download = function () {
            try {
              return typeof GM_download === "function";
            } catch (error) {
              log.error(error);
              return false;
            }
          };
          const popupDownloadRenameFileName = Panel.getValue("dy-video-popupDownloadRenameFileName");
          if (popupDownloadRenameFileName) {
            const renameFileName = globalThis.prompt("请确认下载的文件名", fileName);
            if (typeof renameFileName === "string") {
              log.info(`重命名下载的文件名：${fileName} -> ${renameFileName}`);
              fileName = renameFileName;
            } else {
              log.info("取消下载");
              return;
            }
          }
          if (!isSupport_GM_download()) {
            log.error("当前脚本环境不支持API 【GM_download】");
            window.open(url, "_blank");
            return;
          }
          /** 取消下载函数 */
          let abortDownload: null | Function = null;
          /** 是否成功下载 */
          let isSuccessDownload = false;
          /** 是否下载完成 */
          let isDownloadEnd = false;
          let downloadingQmsg = Qmsg.loading("下载中...", {
            showClose: true,
            onClose() {
              if (!isSuccessDownload && typeof abortDownload === "function") {
                abortDownload();
              }
            },
          });
          let result = GM_download({
            url: url,
            name: fileName,
            headers: {
              Referer: window.location.href,
            },
            onload() {
              isSuccessDownload = true;
              downloadingQmsg.close();
              Qmsg.success(`下载 ${fileName} 已完成`);
            },
            onprogress(details) {
              if (typeof details === "object" && "loaded" in details && "total" in details && !isDownloadEnd) {
                const progressNum = details.loaded / details.total;
                const formatProgressNum = (progressNum * 100).toFixed(2);
                downloadingQmsg.setText(`下载中...${formatProgressNum}%`);
                if (details.loaded === details.total) {
                  isDownloadEnd = true;
                }
              }
            },
            onerror(error) {
              downloadingQmsg.close();
              log.error("下载失败error👉", error);
              if (typeof error === "object" && error["error"]) {
                Qmsg.error(`下载 ${fileName} 失败或已取消 原因：${error["error"]}`, {
                  timeout: 6000,
                });
              } else {
                Qmsg.error(`下载 ${fileName} 失败或已取消`);
              }
            },
            ontimeout() {
              downloadingQmsg.close();
              Qmsg.error(`下载 ${fileName} 请求超时`);
            },
          });
          if (typeof result === "object" && result != null && "abort" in result) {
            abortDownload = result.abort;
          }
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
    };
    /**
     * 转换下载的文件名
     */
    const transformDownloadFileName = (
      data:
        // 视频、图片
        | {
            uid?: string;
            nickname?: string;
            awemeId?: string;
            desc?: string;
            originDesc?: string;
            downloadTime?: string;
            quality?: string;
            "quality-t": string | number;
          }
        // 背景音乐
        | {
            album?: string;
            author?: string;
            title?: string;
            duration?: number;
            downloadTime?: string;
          },
      fileNameTemplate: string = Panel.getValue<string>("dy-video-parseVideo-downloadFileName")
    ): string => {
      for (const key in data) {
        if (!Reflect.has(data, key)) continue;
        const value = data[key as keyof typeof data] as unknown;
        if (value == null) continue;
        const valueStr = value?.toString();
        fileNameTemplate = fileNameTemplate.replace(`{${key}}`, valueStr);
      }
      // 转换不符合windows文件名的字符
      fileNameTemplate = fileNameTemplate.replaceAll(
        /[:?"*<>|~/\\\u{1}-\u{1f}\u{7f}\u{80}-\u{9f}\p{Cf}\p{Cn}]|^[.\u{0}\p{Zl}\p{Zp}\p{Zs}]|[.\u{0}\p{Zl}\p{Zp}\p{Zs}]$|^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?=\.|$)/giu,
        "_"
      );
      return fileNameTemplate;
    };
    /**
     * 添加下载按钮
     */
    const addDownloadButton = () => {
      const downloadButtonClassName = "gm-video-download-btn";
      const createButton = (isDyPlayer: boolean) => {
        const $btn = DOMUtils.createElement(isDyPlayer ? "dy-icon" : "xg-icon", {
          className: downloadButtonClassName,
          innerHTML: /*html*/ `
          <div class="xgplayer-icon ${isDyPlayer ? "douyin-player-icon" : ""}" style="display: flex;">
            <span role="img" class="semi-icon semi-icon-default">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="1em" height="1em" style="font-size: 1.2em;">
                <path fill="currentColor" d="M28,22v6H4v-6H2v8h28V22H28z M17,19.33L17,5h-2v14.33L11.59,15.91l-1.41,1.41l6,6 l6-6l-1.41-1.41L17,19.33z"/>
              </svg>
            </span>
          </div>
          <div class="xg-tips">下载${
            DouYinVideoPlayerShortCut.shortCut.hasOption("dy-video-shortcut-parseVideo")
              ? /*html*/ `<span class="shortcutKey" style="
              vertical-align: baseline;
              color: var(--color-bg-toast);
              background: #fff;
              border: 1px solid #fff;
              border-radius: 3px;
              justify-content: center;
              align-items: center;
              padding: 0 3px;
              margin: 0 5px;
              font-family: PingFang SC, DFPKingGothicGB-Medium, sans-serif;
              font-size: 13px;
              font-weight: 500;
              line-height: 21px;
              display: inline-flex;">${DouYinVideoPlayerShortCut.shortCut.getShowText("dy-video-shortcut-parseVideo", "")}</span>`
              : ""
          }</div>
				`,
        });
        if (isDyPlayer) {
          const $tips = $btn.querySelector<HTMLElement>(".xg-tips")!;
          // $tips.className = "douyin-playerTips";
          $tips.remove();
          const $icon = $btn.querySelector<HTMLElement>(".xgplayer-icon")!;
          $btn.style.display = "flex";
          $btn.style.alignItems = "center";
          $icon.style.height = "auto";
          $icon.style.lineHeight = "unset";
        }
        return $btn;
      };

      const lockFn = new utils.LockFunction(() => {
        if (DouYinRouter.isLive()) {
          return;
        }
        // 普通视频
        $$<HTMLElement>(
          `.basePlayerContainer xg-right-grid:not(:has(>:first-child[class*="${downloadButtonClassName}"]))`
        ).forEach(($xgRightGrid) => {
          let $btn = $xgRightGrid.querySelector<HTMLElement>("." + downloadButtonClassName);
          if (!$btn) {
            $btn = createButton(false);
            DOMUtils.on($btn, "click", async (event) => {
              DOMUtils.preventEvent(event);
              await onClick($btn!);
            });
          }
          DOMUtils.prepend($xgRightGrid, $btn);
        });
        // 新版
        $$<HTMLElement>(
          `.basePlayerContainer .douyin-player-controls-right:not(:has(>:first-child[class*="${downloadButtonClassName}"]))`
        ).forEach(($playerControlsRight) => {
          let $btn = $playerControlsRight.querySelector<HTMLElement>("." + downloadButtonClassName);
          if (!$btn) {
            $btn = createButton(true);
            DOMUtils.on($btn, "click", async (event) => {
              DOMUtils.preventEvent(event);
              await onClick($btn!);
            });
          }
          DOMUtils.prepend($playerControlsRight, $btn);
        });
      });
      const observer = utils.mutationObserver(document, {
        config: {
          subtree: true,
          childList: true,
        },
        immediate: true,
        callback: () => {
          lockFn.run();
        },
      });
      return {
        off() {
          observer.disconnect();
          DOMUtils.remove(`.${downloadButtonClassName}`);
        },
      };
    };
    /**
     * 点击回调
     */
    const onClick = ($click: Element) => {
      if ($click.closest('[data-e2e="feed-live"]')) {
        Qmsg.error("无法解析直播video的下载信息");
        return;
      }
      const parentReactFilber = utils.getReactInstance($click?.parentElement as HTMLElement)?.reactFiber;
      const $basePlayerContainer = $click.closest<HTMLElement>(".basePlayerContainer");
      const basePlayerContainerReactFiber = utils.getReactInstance($basePlayerContainer!)?.reactFiber;
      if (!parentReactFilber && !basePlayerContainerReactFiber) {
        log.error($click, parentReactFilber, $basePlayerContainer, basePlayerContainerReactFiber);
        Qmsg.error("获取rectFiber属性失败");
        return;
      }
      try {
        const awemeInfo = utils.queryProperty<ReactFiberNode, DouYinVideoAwemeInfoWithDOM>(
          parentReactFilber || basePlayerContainerReactFiber,
          (target) => {
            if (typeof target.memoizedProps === "object" && target.memoizedProps != null) {
              if (typeof target.memoizedProps.awemeInfo === "object" && target.memoizedProps.awemeInfo != null) {
                return {
                  isFind: true,
                  data: target.memoizedProps.awemeInfo,
                };
              } else {
                if (typeof target.return === "object" && target.return != null) {
                  return {
                    isFind: false,
                    data: target.return,
                  };
                } else {
                  return {
                    isFind: false,
                    data: null,
                  };
                }
              }
            } else {
              return {
                isFind: false,
                data: null,
              };
            }
          }
        );
        if (!awemeInfo) {
          log.error($click, parentReactFilber, basePlayerContainerReactFiber);
          Qmsg.error("获取awemeInfo属性失败");
          return;
        }
        log.info("DOM上的的awemeInfo：", awemeInfo);
        let transformAwemeInfo: Required<DouYinVideoConversionInfo>;
        let isFromNetWork = false;
        const filterBase = new DouYinVideoFilterBase();
        const transformAwemeInfoWithDOM = filterBase.parseAwemeInfoDictData(
          awemeInfo,
          "dom",
          true
        ) as Required<DouYinVideoConversionInfo>;
        log.info("DOM上解析出的transformAwemeInfo：", transformAwemeInfoWithDOM);
        if (
          typeof transformAwemeInfoWithDOM.awemeId === "string" &&
          DouYinVideoFilter.$data.networkAwemeInfoMap.has(transformAwemeInfoWithDOM.awemeId)
        ) {
          isFromNetWork = true;
          const awemeInfoMapData = DouYinVideoFilter.$data.networkAwemeInfoMap.get(transformAwemeInfoWithDOM.awemeId);
          transformAwemeInfo = awemeInfoMapData.transformAwemeInfo as Required<DouYinVideoConversionInfo>;
          log.info(`网络请求的awemeInfo: `, awemeInfoMapData.awemeInfo);
          log.info(`网络请求解析出的transformAwemeInfo: `, awemeInfoMapData.transformAwemeInfo);
        } else {
          transformAwemeInfo = transformAwemeInfoWithDOM;
        }
        if (transformAwemeInfo.nickname == null) {
          transformAwemeInfo.nickname = "未知作者";
        }
        if (transformAwemeInfo.desc == null) {
          transformAwemeInfo.desc = "未知视频文案";
        }
        // 收集到的全部的下载地址
        let videoDownloadUrlList: ParseVideoDownloadInfo[] = [];
        let musicDownloadUrlList: ParseMusicDownloadInfo[] = [];
        let pictureDownloadUrlList: ParsePictureDownloadInfo[] = [];

        videoDownloadUrlList = videoDownloadUrlList.concat(
          transformAwemeInfo.videoBitRateList.map((it) => {
            return it;
          })
        );
        if (typeof transformAwemeInfo.musicUrl === "string" && utils.isNotNull(transformAwemeInfo.musicUrl)) {
          musicDownloadUrlList.push({
            url: transformAwemeInfo.musicUrl,
            author: transformAwemeInfo.musicAuthor,
            album: transformAwemeInfo.musicAlbum,
            title: transformAwemeInfo.musicTitle,
            duration: transformAwemeInfo.musicDuration,
            backUrl: transformAwemeInfo.musicBackUrlList,
          });
        }
        if (Array.isArray(transformAwemeInfo?.pictureList) && transformAwemeInfo.pictureList.length) {
          // 图文
          // 图文内有时候存在Live实况
          pictureDownloadUrlList = pictureDownloadUrlList.concat(
            transformAwemeInfo.pictureList.map((item) => {
              return {
                url: item.url,
                width: item.width,
                height: item.height,
                video: item.videoBitRateList,
              };
            })
          );
        }
        if (!videoDownloadUrlList.length && !pictureDownloadUrlList.length) {
          Qmsg.error("未解析出有效的资源信息");
          return;
        }
        const downloadTime = utils.formatTime(void 0, "yyyy-MM-dd_HH:mm:ss");
        // 视频下载的文件名
        const videoOrPictureTransformOption: Parameters<typeof transformDownloadFileName>["0"] = {
          downloadTime: downloadTime,
          uid: transformAwemeInfo.uid,
          nickname: transformAwemeInfo.nickname,
          desc: transformAwemeInfo.desc,
          awemeId: transformAwemeInfo.awemeId,
          originDesc: transformAwemeInfo.originDesc,
        };
        const videoDownloadFileName = transformDownloadFileName(videoOrPictureTransformOption);
        // 图片下载的文件名
        const pictureDownloadFileName = transformDownloadFileName(videoOrPictureTransformOption);
        // 音乐下载的文件名
        const musicDownloadFileName = transformDownloadFileName(
          {
            album: transformAwemeInfo.musicAlbum,
            author: transformAwemeInfo.musicAuthor,
            title: transformAwemeInfo.musicTitle,
            duration: transformAwemeInfo.musicDuration,
            downloadTime: downloadTime,
          },
          Panel.getValue<string>("dy-video-parseVideoMusic-downloadFileName")
        );
        showParseInfoDialog({
          isFromNetWork,
          videoInfo: {
            author: transformAwemeInfo.nickname,
            desc: transformAwemeInfo.desc,
          },
          videoDownloadInfo: {
            fileName: videoDownloadFileName,
            urlInfoList: videoDownloadUrlList,
          },
          musicDownloadInfo: {
            fileName: musicDownloadFileName,
            urlInfoList: musicDownloadUrlList,
          },
          pictureDownloadInfo: {
            fileName: pictureDownloadFileName,
            urlInfoList: pictureDownloadUrlList,
          },
        });
      } catch (error) {
        log.error(error);
        Qmsg.error("解析视频失败：" + (<Error>error).message);
      }
    };
    if ($parseNode) {
      onClick($parseNode);
    } else {
      const listener = DOMUtils.on<MouseEvent | PointerEvent>(
        document,
        "click",
        'div[data-e2e="video-share-container"] div[data-inuser="false"] button + div',
        (evt, $click) => {
          DOMUtils.preventEvent(evt);
          onClick($click);
        },
        {
          capture: true,
        }
      );
      Panel.execMenuOnce("dy-video-downloader-addDownloadButton", () => {
        const { off } = addDownloadButton();
        return [
          () => {
            off();
          },
        ];
      });
      return [listener.off];
    }
  },
  /**
   * 修改页面的分享-复制链接
   */
  hookCopyLinkButton() {
    log.info("修改页面的分享-复制链接");
    const result = DOMUtils.on(
      document,
      "click",
      'div[data-e2e="video-share-container"] div[data-inuser="false"] button:contains("复制链接")',
      (event, selectorTarget) => {
        DOMUtils.preventEvent(event);
        const $click = selectorTarget;
        const rectFiber = utils.getReactInstance($click.parentElement as HTMLElement)?.reactFiber;
        if (!rectFiber) {
          Qmsg.error("获取rectFiber属性失败");
          return;
        }
        const awemeInfo = rectFiber?.return?.return?.memoizedProps?.awemeInfo as DouYinVideoAwemeInfoWithDOM | null;
        if (awemeInfo == null || typeof awemeInfo !== "object") {
          Qmsg.error("获取awemeInfo属性失败");
          return;
        }
        log.info(`视频awemeInfo：`, awemeInfo);
        let shareUrl = awemeInfo?.shareInfo?.shareUrl;
        if (typeof shareUrl !== "string") {
          Qmsg.error("获取shareUrl属性失败");
          return;
        }
        log.info(`视频链接：` + shareUrl);
        try {
          const shareUrlInst = new URL(shareUrl);
          shareUrlInst.search = "";
          shareUrl = shareUrlInst.toString();
          log.info(`去除search参数后的链接：` + shareUrl);
        } catch {}
        utils.copy(shareUrl).then((copyFlag) => {
          let toast = rectFiber?.return?.return?.memoizedProps?.toast;
          if (copyFlag) {
            toast = typeof toast === "function" ? toast : Qmsg.success;
            toast("已复制链接");
          } else {
            toast = typeof toast === "function" ? toast : Qmsg.error;
            toast("复制链接失败");
          }
        });
      },
      { capture: true, overrideTarget: false }
    );
    return [result.off];
  },
  /**
   * 修改视频背景颜色
   * @param color 颜色
   */
  changeBackgroundColor(color: string) {
    log.info("修改视频背景颜色");
    return addStyle(/*css*/ `
		/* 推荐的直播间背景 */
		xgmask,
		#sliderVideo > div,
		/* 用户主页的视频 */
		.basePlayerContainer .imgBackground,
		/* 搜索的图文视频 */
		.basePlayerContainer .dySwiperSlide img+div,
    /* 直播间背景色 */
    [data-e2e="feed-live"] .douyin-player-dynamic-background > div[style*="background"]{
			background: ${color}  !important;
		}
		`);
  },
  /**
   * 自动隐藏视频底部的控件
   */
  autoHideBottomControls(value: "info" | "controls" | "info-controls") {
    log.info(`自动隐藏视频底部的控件`);
    const hideConfig = {
      info: () =>
        DouYinVideoElementAutoHide(
          "dy-video-autoHideBottomControls-delayTime",
          [
            "div:has(>#video-info-wrap)",
            ".player-position-box-bottom",
            // 直播
            '.douyin-player > div:has([aria-label*="直播"])',
          ],
          false
        ),
      controls: () =>
        DouYinVideoElementAutoHide("dy-video-autoHideBottomControls-delayTime", [
          "xg-controls.xgplayer-controls",
          // 搜索页面的视频控件
          ".douyin-player-controls",
        ]),
    };
    if (value === "info") {
      return hideConfig.info();
    } else if (value === "controls") {
      return hideConfig.controls();
    } else if (value === "info-controls") {
      return [
        hideConfig.info(),
        hideConfig.controls(),
        addStyle(/*css*/ `
        div:has(div[${DouYinVideoElementAutoHideInjectAttr}]:hover #video-info-wrap) xg-controls.xgplayer-controls,
        div:has(xg-controls.xgplayer-controls:hover) div:has(>#video-info-wrap)[data-opacity-hide],
        div:has(.player-position-box-bottom:hover) xg-controls.xgplayer-controls,
        div:has(xg-controls.xgplayer-controls:hover) .player-position-box-bottom{
            opacity: 1 !important;
        }
        /* 直播 */
        .douyin-player:has([${DouYinVideoElementAutoHideInjectAttr}]:hover [aria-label*="直播"]) .douyin-player-controls,
        div:has(.douyin-player-controls:hover) .douyin-player > div:has([aria-label*="直播"]){
          opacity: 1 !important;
        }
      `),
      ];
    }
  },
  /**
   * 自动隐藏右侧工具栏
   */
  rightToolBarAutoHide() {
    log.info(`自动隐藏右侧工具栏`);
    const result = DouYinVideoElementAutoHide("dy-video-rightToolBarAutoHide-delayTime", [
      ".positionBox",
      // 直播
      '[data-e2e="feed-live"] .douyin-player > div:has(svg path[d="M13.556 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM19.778 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM24.222 19.556a1.778 1.778 0 1 0 0-3.556 1.778 1.778 0 0 0 0 3.556z"])',
    ]);
    result.push(
      addStyle(/*css*/ `
			.positionBox{
				transition: opacity 0.5s;
			}
		  `)
    );
    return result;
  },
  /**
   * 信息区域
   *
   * 长时间无操作，已暂停播放
   */
  waitToRemovePauseDialog() {
    log.info("监听信息区域【长时间无操作，已暂停播放】弹窗");
    /**
     * 检测并关闭弹窗
     * @param $ele
     */
    const checkDialogToClose = ($ele: HTMLElement) => {
      const eleText = DOMUtils.text($ele);
      if (eleText.includes("长时间无操作") && eleText.includes("暂停播放")) {
        Qmsg.info(`出现【长时间无操作，已暂停播放】弹窗`);
        const $rect = utils.getReactInstance($ele);
        if (typeof $rect.reactProps === "object" && $rect.reactProps != null) {
          const closeDialogFn = utils.queryProperty($rect.reactProps, (obj) => {
            if (typeof obj?.["props"]?.["onClose"] === "function") {
              return {
                isFind: true,
                data: obj["props"]["onClose"],
              };
            } else {
              // 未找到，进入下一层
              const children = obj?.["props"]?.["children"] ?? obj?.["children"];
              return {
                isFind: false,
                data: Array.isArray(children) ? children[0] : children,
              };
            }
          });
          if (typeof closeDialogFn === "function") {
            closeDialogFn();
            Qmsg.success(`调用函数关闭【长时间无操作，已暂停播放】弹窗`);
          }
        }
      }
    };
    const waitToRemovePauseDialog = Panel.getDynamicValue("dy-video-waitToRemovePauseDialog");
    const lockFn = new utils.LockFunction(() => {
      if (!waitToRemovePauseDialog.value) {
        return;
      }
      [
        ...Array.from($$<HTMLDivElement>(`.basePlayerContainer xg-bar.xg-right-bar + div`)),
        ...Array.from($$<HTMLElement>(`.basePlayerContainer div:has(>div):contains("长时间无操作")`)),
      ].forEach(($elementTiming) => {
        checkDialogToClose($elementTiming);
      });
    });
    const observer = utils.mutationObserver(document, {
      config: {
        subtree: true,
        childList: true,
      },
      immediate: true,
      callback: () => {
        lockFn.run();
      },
    });
    return [
      () => {
        observer?.disconnect();
      },
      waitToRemovePauseDialog.destory,
    ];
  },
  /**
   * 移除video的bottom偏移
   */
  removeStyleBottom() {
    log.info(`移除video的bottom偏移`);
    return addStyle(/*css*/ `
			div:has( > div > pace-island > #video-info-wrap ),
			xg-video-container.xg-video-container,
      .douyin-player-video-container{
				bottom: 0 !important;
			}
		`);
  },
  /**
   * 禁用右侧工具栏的transform
   */
  disableRightToolbarTransform() {
    log.info(`禁用右侧工具栏的transform`);
    return addStyle(/*css*/ `
			.basePlayerContainer .positionBox{
				transform: unset !important;
			}
		`);
  },
  /**
   * 自定义video object-fit
   * @param value
   */
  objectFit(value: string) {
    const allowValue = ["fill", "contain", "cover", "none", "scale-down"];
    if (!allowValue.includes(value)) return;
    log.info(`自定义video object-fit`);
    return addStyle(/*css*/ `
		.xgplayer video,
    .douyin-player video {
			object-fit: ${value};
		}
		`);
  },
  /**
   * 固定倍速
   * @param rate 速度
   */
  playbackrate(rate: number) {
    log.info(`自定义播放倍速：${rate}`);
    const lockFn = new utils.LockFunction(() => {
      if (DouYinRouter.isLive()) return;
      this.chooseVideoRate(rate as any);
    });
    const observer = utils.mutationObserver(document, {
      config: {
        subtree: true,
        childList: true,
      },
      immediate: true,
      callback: () => {
        lockFn.run();
      },
    });
    return [
      () => {
        observer?.disconnect();
      },
      () => {
        this.chooseVideoRate("1");
      },
    ];
  },
  /**
   * 解除视频文案复制限制
   */
  allowSelectTitleText() {
    log.info(`解除视频文案复制限制`);
    const listener = DOMUtils.on(
      document,
      ["pointerdown", "pointerup"],
      '.video-info-detail[data-e2e="video-info"] .title[data-e2e="video-desc"]',
      (evt) => {
        DOMUtils.preventEvent(evt, true);
      },
      { capture: true, overrideTarget: false }
    );

    return [
      addStyle(/*css*/ `
      .video-info-detail[data-e2e="video-info"] .title[data-e2e="video-desc"]{
        user-select: all !important;
        pointer-events: auto !important;
      }
      `),
      () => {
        listener.off();
      },
    ];
  },
  /**
   * 收藏夹显示滚动条
   */
  playerCollectShowScroll() {
    log.info(`收藏夹显示滚动条`);
    return addStyle(/*css*/ `
      [data-e2e="video-player-collect"] + div div:has(>.semi-radioGroup),
      [data-e2e="video-player-collect"] + div div:has(>div>.semi-checkbox){
        scrollbar-width: thin !important;
      }
    `);
  },
  /**
   * 评论区时间可跳转
   */
  commentTimeJump() {
    log.info(`评论区时间可跳转`);
    const transformTime = (time: string) => {
      const timeArr = time.split(":");
      if (timeArr.length !== 2 && timeArr.length !== 3) {
        return;
      }
      const second = parseInt(timeArr[timeArr.length - 1]);
      const minute = parseInt(timeArr[timeArr.length - 2]);
      const hour = timeArr.length === 3 ? parseInt(timeArr[0]) : 0;
      const timeStamp = hour * 60 * 60 + minute * 60 + second;
      return timeStamp;
    };

    // 更全面的时间正则表达式匹配
    const timePatterns = [
      /(\d{1,2}:[0-5][0-9]:[0-5][0-9])/g, // HH:MM:SS
      /([0-5]{0,1}[0-9]:[0-5][0-9])/g, // MM:SS
    ]; // 处理单个评论元素
    const processCommentElement = ($comment: Element) => {
      // 检查是否已经处理过
      if ($comment.hasAttribute("data-dy-time-processed")) {
        return;
      }

      // 标记为已处理，避免重复处理
      $comment.setAttribute("data-dy-time-processed", "true");

      // 递归查找所有包含时间的文本节点
      const walker = document.createTreeWalker($comment, NodeFilter.SHOW_TEXT, {
        acceptNode: (node) => {
          const text = node.textContent || "";
          const result = timePatterns.some((pattern) => pattern.test(text))
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT;
          if (result === NodeFilter.FILTER_ACCEPT) {
            if (node.parentElement?.closest("[data-click-from='title']")) {
              // 忽略用户名里包含的时间
              return NodeFilter.FILTER_REJECT;
            }
          }
          return result;
        },
      });

      const textNodes: Text[] = [];
      let node;
      while ((node = walker.nextNode())) {
        textNodes.push(node as Text);
      }

      textNodes.forEach((textNode) => {
        let originalText = textNode.textContent || "";

        // 检查是否包含时间模式
        let hasTimeMatch = false;
        let processedText = originalText;

        timePatterns.forEach((pattern) => {
          processedText = processedText.replace(pattern, (match) => {
            const timestamp = transformTime(match);
            if (typeof timestamp === "number" && !isNaN(timestamp)) {
              hasTimeMatch = true;
              return /*html*/ `<span class="dy-comment-time" data-time="${timestamp}" data-type="gm-script">${match}</span>`;
            }
            return match;
          });
        });

        // 只有当文本实际发生变化时才替换
        if (hasTimeMatch && processedText !== originalText) {
          const wrapper = DOMUtils.createElement("span", {
            innerHTML: processedText,
          });

          const parent = textNode.parentNode;
          if (parent) {
            parent.replaceChild(wrapper, textNode);
          }
        }
      });
    };
    // 点击时间戳处理
    const handleTimeClick = (event: PointerEvent | MouseEvent, $click: HTMLElement) => {
      DOMUtils.preventEvent(event);
      const timeStr = $click.getAttribute("data-time") || "0";
      const jumpTimeDuration = parseInt(timeStr);
      if (!isNaN(jumpTimeDuration) && jumpTimeDuration >= 0) {
        let $video: HTMLVideoElement | null = null;
        if (DouYinRouter.isVideo()) {
          // 单个video下
          const $videoContainer = $click.closest('[data-e2e="video-detail"]');
          if (!$videoContainer) {
            Qmsg.error("未找到视频容器");
            return;
          }
          $video = $videoContainer.querySelector<HTMLVideoElement>('[data-e2e="player-container"] video');
        } else {
          const $videoContainer = $click.closest(".sliderVideo") || $click.closest('[data-e2e="feed-active-video"]');
          if (!$videoContainer) {
            Qmsg.error("未找到视频容器");
            return;
          }
          $video = $videoContainer.querySelector<HTMLVideoElement>("video");
        }
        if (!$video) {
          Qmsg.error("未找到视频元素");
          return;
        }
        $video.currentTime = jumpTimeDuration;
        const jumpTimeDurationStr = DouYinUtils.parseDuration(jumpTimeDuration);
        if (jumpTimeDuration > $video.duration) {
          log.error(`该跳转时间超出视频最大播放时长: ${timeStr} => ${jumpTimeDurationStr}`);
        } else {
          log.info(`跳转时间至: ${timeStr} => ${jumpTimeDurationStr}`);
        }
      }
    };
    // 添加点击事件监听
    const listener = DOMUtils.on(document, "click", ".dy-comment-time", handleTimeClick, {
      capture: true,
      overrideTarget: false,
    });
    const lockFn = new utils.LockFunction(() => {
      if (DouYinRouter.isLive()) return;
      const $commentItems = $$('[data-e2e="comment-item"]:not([data-dy-time-processed])');
      $commentItems.forEach(($commentItem) => {
        processCommentElement($commentItem);
      });
    });
    const observer = utils.mutationObserver(document, {
      config: {
        subtree: true,
        childList: true,
      },
      immediate: true,
      callback: () => {
        lockFn.run();
      },
    });
    return [
      addStyle(/*css*/ `
        .dy-comment-time{
          cursor: pointer;
          color: #48a4ff !important;
          text-decoration: none;
          margin-right: .2em;
        }
      `),
      () => {
        listener.off();
        observer.disconnect();
        $$('[data-e2e="comment-item"] .dy-comment-time').forEach(($time) => {
          DOMUtils.html($time, DOMUtils.text($time));
        });
      },
    ];
  },
  /**
   * 显示点赞、评论、收藏、分享的具体数量
   */
  showCompleteLikeCommentCollectShareCount() {
    log.info(`显示点赞、评论、收藏、分享的具体数量`);
    const lockFn = new utils.LockFunction(() => {
      [...$$(".basePlayerContainer:not([data-show-full-count])")].forEach(($basePlayerContainer) => {
        $basePlayerContainer.setAttribute("data-show-full-count", "true");
        if (!$basePlayerContainer) return;
        const basePlayerContainerReactFiber = utils.getReactInstance($basePlayerContainer!)?.reactFiber;
        if (!basePlayerContainerReactFiber) {
          log.error("获取rectFiber属性失败", { $basePlayerContainer, basePlayerContainerReactFiber });
          return;
        }
        const awemeInfo = utils.queryProperty<ReactFiberNode, DouYinVideoAwemeInfoWithDOM>(
          basePlayerContainerReactFiber,
          (target) => {
            if (typeof target.memoizedProps === "object" && target.memoizedProps != null) {
              if (typeof target.memoizedProps.awemeInfo === "object" && target.memoizedProps.awemeInfo != null) {
                return {
                  isFind: true,
                  data: target.memoizedProps.awemeInfo,
                };
              } else {
                if (typeof target.return === "object" && target.return != null) {
                  return {
                    isFind: false,
                    data: target.return,
                  };
                } else {
                  return {
                    isFind: false,
                    data: null,
                  };
                }
              }
            } else {
              return {
                isFind: false,
                data: null,
              };
            }
          }
        );
        if (!awemeInfo) {
          log.error("获取awemeInfo属性失败", { $basePlayerContainer, basePlayerContainerReactFiber });
          return;
        }
        if (import.meta.env.DEV) {
          log.info("DOM上的的awemeInfo：", awemeInfo);
        }
        let transformAwemeInfo: Required<DouYinVideoConversionInfo>;
        const filterBase = new DouYinVideoFilterBase();
        const transformAwemeInfoWithDOM = filterBase.parseAwemeInfoDictData(
          awemeInfo,
          "dom",
          true
        ) as Required<DouYinVideoConversionInfo>;
        if (import.meta.env.DEV) {
          log.info("DOM上解析出的transformAwemeInfo：", transformAwemeInfoWithDOM);
        }
        if (
          typeof transformAwemeInfoWithDOM.awemeId === "string" &&
          DouYinVideoFilter.$data.networkAwemeInfoMap.has(transformAwemeInfoWithDOM.awemeId)
        ) {
          const awemeInfoMapData = DouYinVideoFilter.$data.networkAwemeInfoMap.get(transformAwemeInfoWithDOM.awemeId);
          transformAwemeInfo = awemeInfoMapData.transformAwemeInfo as Required<DouYinVideoConversionInfo>;
          if (import.meta.env.DEV) {
            log.info(`网络请求的awemeInfo: `, awemeInfoMapData.awemeInfo);
            log.info(`网络请求解析出的transformAwemeInfo: `, awemeInfoMapData.transformAwemeInfo);
          }
        } else {
          transformAwemeInfo = transformAwemeInfoWithDOM;
        }
        if (transformAwemeInfo.nickname == null) {
          transformAwemeInfo.nickname = "未知作者";
        }
        if (transformAwemeInfo.desc == null) {
          transformAwemeInfo.desc = "未知视频文案";
        }

        // 在单个视频页面，点赞、评论、收藏、分享按钮不在右侧，在视频下面
        let $digg: HTMLElement | undefined | null,
          $comment: HTMLElement | undefined | null,
          $collect: HTMLElement | undefined | null,
          $share: HTMLElement | undefined | null;
        if (DouYinRouter.isVideo()) {
          // 所以这里单独处理
          $digg = $(
            '[data-e2e="detail-video-info"] div:has(>[data-e2e="video-share-icon-container"]) > div:nth-child(1) > span:not(:has(>*))'
          );
          $comment = $(
            '[data-e2e="detail-video-info"] div:has(>[data-e2e="video-share-icon-container"]) > div:nth-child(2) > span:not(:has(>*))'
          );
          $collect = $(
            '[data-e2e="detail-video-info"] div:has(>[data-e2e="video-share-icon-container"]) > div:nth-child(3) > span:not(:has(>*))'
          );
          $share = $(
            '[data-e2e="detail-video-info"] div:has(>[data-e2e="video-share-icon-container"]) > div:nth-child(4) > span:not(:has(>*))'
          );
        } else {
          $digg = $basePlayerContainer.querySelector<HTMLElement>(
            '[data-e2e="video-player-digg"] > div:last-child:not(:has(>*))'
          );
          $comment = $basePlayerContainer.querySelector<HTMLElement>(
            '[data-e2e="feed-comment-icon"] > div:last-child:not(:has(>*))'
          );
          $collect = $basePlayerContainer.querySelector<HTMLElement>(
            '[data-e2e="video-player-collect"] > div:last-child:not(:has(>*))'
          );
          $share = $basePlayerContainer.querySelector<HTMLElement>(
            '[data-e2e="video-player-share"] > div:last-child:not(:has(>*))'
          );
        }

        if ($digg) {
          DOMUtils.text($digg, transformAwemeInfo.diggCount);
        }
        if ($comment) {
          DOMUtils.text($comment, transformAwemeInfo.commentCount);
        }
        if ($collect) {
          DOMUtils.text($collect, transformAwemeInfo.collectCount);
        }
        if ($share) {
          DOMUtils.text($share, transformAwemeInfo.shareCount);
        }
      });
    });
    const observer = utils.mutationObserver(document, {
      config: {
        subtree: true,
        childList: true,
      },
      immediate: true,
      callback: () => {
        lockFn.run();
      },
    });

    return () => {
      observer.disconnect();
    };
  },
};
