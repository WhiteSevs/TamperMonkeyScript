import { log } from "@/env";
import { Panel } from "@components/setting/panel";
import Artplayer from "artplayer";
import { unsafeWindow } from "ViteGM";

/**
 * 播放时自动进入全屏
 */
const autoPlayVideoFullScreen = (art: Artplayer) => {
  art.once("video:play", () => {
    if (!Panel.getValue("bili-video-playerAutoPlayVideoFullScreen")) {
      return;
    }
    if (art.fullscreen || art.fullscreenWeb) {
      return;
    }
    log.info("自动进入全屏");
    const onFullscreenError = () => {
      log.warn("未成功进入全屏，需要用户交互操作，使用网页全屏代替");
      art.fullscreenWeb = true;
    };
    const cleanupFullscreenError = (state: boolean) => {
      if (state) {
        art.off("fullscreenError", onFullscreenError);
        art.off("fullscreen", cleanupFullscreenError);
      }
    };
    art.once("fullscreenError", onFullscreenError);
    art.on("fullscreen", cleanupFullscreenError);
    art.fullscreen = true;
  });
};

/**
 * 全屏/网页全屏自动旋转横屏
 */
const webFullscreenAutoRotate = (art: Artplayer) => {
  const isEnableAutoOrientation = () => {
    return Boolean(Panel.getValue("bili-video-playerAutoOrientation", true));
  };

  const isLandscapeVideo = () => {
    const $video = art.video || art.template?.$video;
    if (!$video) return false;
    const videoWidth = $video.videoWidth || 0;
    const videoHeight = $video.videoHeight || 0;
    if (!videoWidth || !videoHeight) return false;
    // 判断视频比例，宽高比大于1.3则视作横屏，避免近似方形或竖屏视频被误旋转
    return videoWidth / videoHeight > 1.3;
  };

  const lockLandscapeIfNeeded = () => {
    if (!isEnableAutoOrientation() || !isLandscapeVideo()) return;
    const orientation = typeof screen !== "undefined" ? screen.orientation : void 0;
    if (typeof orientation?.lock === "function") {
      orientation
        .lock("landscape")
        .then(() => {
          log.info("全屏自动锁定横屏成功");
        })
        .catch(() => {
          // 静默处理不支持或未完全进入全屏时的异常
        });
    }
  };

  const unlockOrientation = () => {
    try {
      const orientation = typeof screen !== "undefined" ? screen.orientation : void 0;
      if (typeof orientation?.unlock === "function") {
        orientation.unlock();
      }
    } catch {
      // 忽略解锁异常
    }
  };

  let syncTimer1: number | undefined = void 0;
  let syncTimer2: number | undefined = void 0;
  const clearSyncTimers = () => {
    if (syncTimer1 !== void 0) {
      clearTimeout(syncTimer1);
      syncTimer1 = void 0;
    }
    if (syncTimer2 !== void 0) {
      clearTimeout(syncTimer2);
      syncTimer2 = void 0;
    }
  };

  const clearWebRotate = () => {
    const $player = art.template?.$player;
    if (!$player) return;
    if ($player.classList.contains("art-auto-orientation")) {
      $player.style.width = art.fullscreenWeb ? "100%" : "";
      $player.style.height = art.fullscreenWeb ? "100%" : "";
      $player.style.transformOrigin = "";
      $player.style.transform = "";
      $player.classList.remove("art-auto-orientation");
      Reflect.set(art, "isRotate", false);
      art.emit("resize");
    }
  };

  // 根据当前视口尺寸动态同步网页全屏旋转状态（兼容手机开启系统自动旋转时的横竖屏切换）
  const syncWebFullscreenRotate = () => {
    const $player = art.template?.$player;
    if (!$player) return;
    if (!art.fullscreenWeb || !isEnableAutoOrientation() || !isLandscapeVideo()) {
      clearWebRotate();
      return;
    }
    const curW = document.documentElement.clientWidth;
    const curH = document.documentElement.clientHeight;
    if (!curW || !curH) return;

    if (curW < curH) {
      // 视口处于竖屏：应用或同步刷新 CSS 90° 旋转尺寸
      const targetWidth = `${curH}px`;
      const targetHeight = `${curW}px`;
      const targetTransform = `rotate(90deg) translate(0, -${curW}px)`;
      const isRotated = $player.classList.contains("art-auto-orientation");
      if (
        !isRotated ||
        $player.style.width !== targetWidth ||
        $player.style.height !== targetHeight ||
        $player.style.transform !== targetTransform
      ) {
        $player.style.width = targetWidth;
        $player.style.height = targetHeight;
        $player.style.transformOrigin = "0 0";
        $player.style.transform = targetTransform;
        if (!isRotated) {
          $player.classList.add("art-auto-orientation");
        }
        Reflect.set(art, "isRotate", true);
        art.emit("resize");
      }
    } else {
      // 视口已处于横屏（如用户未锁方向并横握手机）：卸除 CSS 旋转，由系统横屏视口自然铺满
      clearWebRotate();
    }
  };

  const scheduleWebFullscreenSync = () => {
    if (!art.fullscreenWeb) return;
    clearSyncTimers();
    syncWebFullscreenRotate();
    // 移动端转屏动画期间 clientWidth/clientHeight 可能滞后更新，延时兜底同步
    syncTimer1 = window.setTimeout(() => {
      syncWebFullscreenRotate();
    }, 100);
    syncTimer2 = window.setTimeout(() => {
      syncWebFullscreenRotate();
    }, 300);
  };

  // 1. 监听系统全屏事件
  art.on("fullscreen", (state) => {
    if (state) {
      lockLandscapeIfNeeded();
      // 针对部分移动端浏览器刚进入全屏瞬间lock可能未生效的情况，延迟300ms重试一次
      setTimeout(() => {
        if (art.fullscreen) {
          lockLandscapeIfNeeded();
        }
      }, 300);
    } else {
      unlockOrientation();
    }
  });

  // 2. 监听网页全屏事件
  art.on("fullscreenWeb", (state) => {
    clearSyncTimers();
    if (state) {
      const autoOrientationTime = Artplayer.AUTO_ORIENTATION_TIME || 200;
      syncTimer1 = window.setTimeout(() => {
        syncWebFullscreenRotate();
      }, autoOrientationTime);
    } else {
      clearWebRotate();
    }
  });

  // 3. 监听视口尺寸与屏幕方向变化，解决手机未开启方向锁定时主动旋转屏幕导致布局错乱的问题
  art.on("window:resize", () => {
    if (art.fullscreenWeb) {
      syncWebFullscreenRotate();
    }
  });
  art.on("window:orientationchange", scheduleWebFullscreenSync);
  if (typeof screen !== "undefined" && screen.orientation) {
    art.events.proxy(screen.orientation, "change", scheduleWebFullscreenSync);
  }

  // 4. 监听视频元数据加载完成（处理全屏状态下连播/切换分集时新视频比例变化的情况）
  art.on("video:loadedmetadata", () => {
    if (art.fullscreen) {
      if (isEnableAutoOrientation() && isLandscapeVideo()) {
        lockLandscapeIfNeeded();
      } else {
        unlockOrientation();
      }
    }
    if (art.fullscreenWeb) {
      syncWebFullscreenRotate();
    }
  });

  // 5. 播放器销毁时清理定时器并确保解除屏幕方向锁定
  art.on("destroy", () => {
    clearSyncTimers();
    unlockOrientation();
  });
};

/**
 * artplayer初始化后调用
 */
export const ArtPlayerInit = (art: Artplayer, from: "video" | "bangumi") => {
  if (import.meta.hot) {
    Reflect.set(unsafeWindow, "art", art);
  }
  art.on("video:seeked", () => {
    if (!art.playing) {
      // 检测封面是否还显示
      // 隐藏封面
      art.template.$poster.style.display = "none";
    }
  });
  autoPlayVideoFullScreen(art);
  webFullscreenAutoRotate(art);
};
