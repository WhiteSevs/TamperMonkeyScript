import { addStyle } from "@/env";
import { addBlockCSS, log } from "@components/env.base";
import { BlockLeftNavigator } from "./blockLeftNavigator";
import { blockLeftNavigatorOther } from "./blockLeftNavigatorOther";
import { BlockSearchFrame } from "./blockSearchFrame";
import { BlockTopNavigator } from "./blockTopNavigator";
import { Panel } from "@components/setting/panel";
import { DouYinBlockAdaptation } from "./DouYinBlockAdaptation";

export const DouYinBlock = {
  init() {
    BlockLeftNavigator.init();
    blockLeftNavigatorOther.init();
    BlockTopNavigator.init();
    BlockSearchFrame.init();
    DouYinBlockAdaptation.init();
    Panel.execMenuOnce("block-continue-watching-phone-watching-live", () => {
      return this.continueWatchingPhoneWatchingLive();
    });
    Panel.execMenuOnce("dy-perf-disableBackdropAndTripleCanvas", () => {
      return this.disableBackdropAndTripleCanvas();
    });
  },
  /**
   * 【屏蔽】是否续播手机在看的直播？
   */
  continueWatchingPhoneWatchingLive() {
    log.info(`【屏蔽】是否续播手机在看的直播？`);
    return addBlockCSS(
      '#douyin-header>div:nth-child(2):has([aria-label*="直播"]):not(header)>div:first-child:not(:empty)'
    );
  },
  /**
   * 禁用高耗 GPU 的毛玻璃滤镜并隐藏 3K 离屏三屏画布
   */
  disableBackdropAndTripleCanvas() {
    log.info(`禁用毛玻璃滤镜与 3K 三屏离屏画布`);
    return addStyle(/*css*/ `
      div:not(.pops):not([class^="pops-"]) {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      canvas.douyin-player-triple-video-canvas {
        display: none !important;
      }
    `);
  },
};
