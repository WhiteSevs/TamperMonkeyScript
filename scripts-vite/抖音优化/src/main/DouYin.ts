import { addStyle, cookieManager, DOMUtils, log } from "@/env";
import { DouYinNetWorkHook } from "@/hook/DouYinNetWorkHook";
import { DouYinRouter } from "@/router/DouYinRouter";
import { Panel } from "@components/setting/panel";
import { CommonUtil } from "@components/utils/CommonUtil";
import Qmsg from "qmsg";
import { unsafeWindow } from "ViteGM";
import { DouYinAccount } from "../account/DouYinAccount";
import { DouYinHook } from "../hook/DouYinHook";
import { DouYinBlock } from "./block-frame/DouYinBlock";
import { DouYinChannel } from "./channel/DouYinChannel";
import blockCSS from "./css/block.css?raw";
import { DouYinGestureBackClearHash } from "./DouYinGestureBackConfig";
import { DouYinRedirect } from "./DouYinRedirect";
import { DouYinFollow } from "./follow/DouYinFollow";
import { DouYinHot } from "./hot/DouYinHot";
import { DouYinLive } from "./live/DouYinLive";
import { DouYinNote } from "./note/DouYinNote";
import { DouYinRecommend } from "./recommend/DouYinRecommend";
import { DouYinSearch } from "./search/DouYinSearch";
import { DouYinUser } from "./user/DouYinUser";
import { DouYinVideo } from "./video/DouYinVideo";
import { DouYinVideoFilter } from "./video/filter/DouYinVideoFilter";
import { DouYinVideoPlayer } from "./video/player/DouYinVideoPlayer";
import { DouYinUrlHandler } from "@/router/DouYinUrlHandler";
import { DouYinRouterChangeData } from "./DouYinRouterChangeData";
import { DouYinShortCut } from "./DouYinShortCut";
import { DyChat } from "./chat/DyChat";

export const DouYin = {
  init() {
    if (!(DouYinRouter.isIndex() || DouYinRouter.isLive()) || DouYinRouter.isLiveUCenter()) {
      // 当前仅主站和直播页面支持
      log.error(`当前仅主站和直播页面支持${CommonUtil.isTopWindow() ? "" : "（iframe）"}`);
      return;
    }
    Panel.onceExec("dy-global-block-css", () => {
      return this.removeAds();
    });
    DouYinGestureBackClearHash();
    DouYinVideoFilter.init();
    DouYinNetWorkHook.init();
    DouYinRedirect.init();
    DouYinBlock.init();
    DouYinShortCut.init();
    Panel.execMenuOnce("watchLoginDialogToClose", () => {
      return DouYinAccount.watchLoginDialogToClose();
    });
    Panel.execMenuOnce("disguiseLogin", () => {
      return DouYinAccount.disguiseLogin();
    });
    Panel.execMenuOnce("dy-initialScale", () => {
      return this.initialScale();
    });
    Panel.execMenu("dy-apple-removeMetaAppleItunesApp", () => {
      this.removeMetaAppleItunesApp();
    });
    Panel.execMenuOnce(
      "dy-common-listenRouterChange",
      () => {
        return this.listenRouterChange();
      },
      void 0,
      false
    );
    Panel.execMenuOnce("dy-search-click-to-new-tab", () => {
      return this.navSearchClickToNewTab();
    });
    Panel.execMenuOnce("dy-chat-autoKeepTheSparkAlive", () => {
      return DyChat.autoKeepTheSparkAlive();
    });
    Panel.execMenuOnce("dy-left-navigator-collapse", () => {
      return this.leftNavigatorCollapse();
    });

    log.info(location.href);
    if (DouYinRouter.isLive()) {
      log.info("Router: 直播");
      DouYinLive.init();
    } else if (DouYinRouter.isIndex()) {
      DouYinVideoPlayer.init();

      if (DouYinRouter.isRecommend()) {
        log.info(`Router: 推荐`);
        DouYinRecommend.init();
      } else if (DouYinRouter.isSearch()) {
        log.info("Router: 搜索");
        DouYinSearch.init();
      } else if (DouYinRouter.isUser()) {
        log.info(`Router: 用户页面`);
        DouYinUser.init();
      } else if (DouYinRouter.isVideo()) {
        log.info(`Router: 单个视频页面`);
        DouYinVideo.init();
      } else if (DouYinRouter.isChannel()) {
        log.info(`Router: Channel页面`);
        DouYinChannel.init();
      } else if (DouYinRouter.isNote()) {
        log.info(`Router:  笔记页面`);
        DouYinNote.init();
      } else if (DouYinRouter.isFollow()) {
        log.info(`Router: 关注页面`);
        DouYinFollow.init();
      } else if (DouYinRouter.isHot()) {
        log.info(`Router: 热点榜`);
        DouYinHot.init();
      } else if (DouYinRouter.isChat()) {
        log.info(`Router: 聊天页面`);
        DyChat.init();
      } else {
        log.warn("子router: " + window.location.href);
      }
    } else if (window.location.hostname.startsWith("lf-zt.douyin.com")) {
      // ignore
    } else {
      log.error("未适配router: " + window.location.href);
    }

    // 快捷键劫持放到最后
    // 以避免自定义快捷键也被劫持的情况
    DouYinHook.init();
  },
  /**
   * 移除ads
   */
  removeAds() {
    // 左侧导航栏的下面的抖音精选
    cookieManager.update(
      {
        name: "JXEntranceNegative",
        value: "1",
      },
      () => {
        log.info("添加Cookie清除左侧导航栏的下面的 抖音精选");
      }
    );
    DOMUtils.waitNode<HTMLElement>(
      () =>
        DOMUtils.selector<HTMLElement>(
          '#douyin-navigation [data-e2e="douyin-navigation"] > div > div > div:regexp("下载抖音精选|条条都是宝藏视频")'
        ),
      10000
    ).then(($el) => {
      if (!$el) {
        return;
      }
      DOMUtils.remove($el);
    });
    return [addStyle(blockCSS)];
  },
  /**
   * 固定meta viewport缩放倍率为1
   */
  async initialScale() {
    log.info("设置<meta>的viewport固定缩放倍率为1并移除页面原有的<meta>");
    await DOMUtils.onReady();
    const $meta = DOMUtils.createElement(
      "meta",
      {},
      {
        name: "viewport",
        content: "width=device-width,initial-scale=1,user-scalable=no,viewport-fit=cover",
      }
    );
    DOMUtils.remove("meta[name='viewport']");
    await DOMUtils.waitNode("head");
    document.head.appendChild($meta);
    return $meta;
  },
  /**
   * 移除<meta>标签name="apple-itunes-app"
   */
  async removeMetaAppleItunesApp() {
    const $metaList = await DOMUtils.waitNodeList<NodeListOf<HTMLMeterElement>>('meta[name="apple-itunes-app"]', 10000);
    if (!$metaList) {
      return;
    }
    DOMUtils.remove($metaList);
  },
  /**
   * 监听Router重载
   */
  listenRouterChange() {
    log.info(`监听Router重载`);
    let url = window.location.href;
    const callback = () => {
      const beforeUrl = url;
      const currentUrl = window.location.href;
      if (beforeUrl === currentUrl) {
        // 同一次跳转可能被多个来源触发（wb_url_change、history.pushState等），去重
        return;
      }
      url = currentUrl;
      DouYinRouterChangeData.beforeURL = beforeUrl;
      DouYinRouterChangeData.currentURL = currentUrl;
      log.success(`Router Change Before: ` + beforeUrl);
      log.success(`Router Change Now: ` + currentUrl);
      Panel.emitUrlChangeWithExecMenuOnceEvent({
        url: currentUrl,
        beforeUrl: beforeUrl,
      });
      this.init();
    };
    const listener = DOMUtils.on(window, "wb_url_change", callback);
    // 直播页面（live.douyin.com）切换直播间、从用户主页进入直播间等情况可能不会触发wb_url_change
    // 所以额外监听history的变化
    const history = unsafeWindow.history;
    const originPushState = history.pushState;
    const originReplaceState = history.replaceState;
    const delayCallback = () => {
      // 等待页面自身的路由处理完毕
      setTimeout(callback, 0);
    };
    history.pushState = function (...args: Parameters<History["pushState"]>) {
      const result = originPushState.apply(this, args);
      delayCallback();
      return result;
    };
    history.replaceState = function (...args: Parameters<History["replaceState"]>) {
      const result = originReplaceState.apply(this, args);
      delayCallback();
      return result;
    };
    const popStateListener = DOMUtils.on(unsafeWindow, "popstate", delayCallback);
    return [
      listener.off,
      popStateListener.off,
      () => {
        history.pushState = originPushState;
        history.replaceState = originReplaceState;
      },
    ];
  },
  /**
   * 新标签页打开搜索结果
   */
  navSearchClickToNewTab() {
    log.info(`新标签页打开搜索结果`);
    // 搜索框按钮点击
    // 超链接点击
    const listener_1 = DOMUtils.on(
      document,
      "click",
      [
        '[data-click="doubleClick"]:has(input[data-e2e="searchbar-input"]) button[data-e2e="searchbar-button"]',
        'a[href*="douyin.com/search/"]',
      ],
      (evt, $click) => {
        DOMUtils.preventEvent(evt);
        let url: string | undefined;
        if ($click instanceof HTMLAnchorElement) {
          // 视频区域的点击信息
          url = $click.href;
        } else {
          // 顶部搜索框的搜索按钮
          const $doubleClick = $click.closest<HTMLElement>('[data-click="doubleClick"]');
          if (!$doubleClick) {
            Qmsg.error("未找到搜索框元素");
            return;
          }
          const $input = $doubleClick.querySelector<HTMLInputElement>("input")!;
          let searchText = $input.value;
          if (searchText == null || searchText === "") {
            // 这时候获取不到搜索内容
            // 搜索内容元素在input前面
            const $before = DOMUtils.prev($input);
            if ($before) {
              searchText = DOMUtils.text($before);
            } else {
              const placeholder = $input.placeholder.trim();
              if (placeholder != null && placeholder !== "" && placeholder !== "搜索你感兴趣的内容") {
                searchText = placeholder;
              } else {
                log.error("搜索内容为空，不进行搜索");
                return;
              }
            }
          }
          log.info(`当前的搜索内容：` + searchText);
          url = DouYinUrlHandler.getSearchUrl(searchText);
        }
        log.info(`新标签页打开搜索：${url}`);
        window.open(url, "_blank");
        return false;
      },
      {
        capture: true,
        overrideTarget: false,
      }
    );
    // 搜索建议
    const listener_2 = DOMUtils.on(
      document,
      "click",
      '[data-e2e="searchbar-button"] + div [data-text][data-index]',
      (evt, $selector) => {
        const $click = evt.composedPath()[0] as HTMLElement;
        const $icon = $click.closest(".icon[data-text]");
        if ($icon && $selector.contains($icon)) {
          // 忽略点击填入输入框的图标
          return;
        }
        const $closeSVG = $click.closest<HTMLElement>("svg");
        if ($closeSVG && $selector.contains($closeSVG)) {
          // 忽略点击关闭图标
          // 但是好像依旧不生效
          return;
        }
        DOMUtils.preventEvent(evt);
        const searchText = $selector.getAttribute("data-text");
        if (!searchText) {
          log.error("未找到搜索建议内容", $selector);
          Qmsg.error("未找到搜索建议内容");
          return;
        }
        console.log($click);
        const url = DouYinUrlHandler.getSearchUrl(searchText);
        window.open(url, "_blank");
        return false;
      },
      { capture: true, isComposedPath: true, overrideTarget: false }
    );
    return [listener_1.off, listener_2.off];
  },
  /**
   * 收缩左侧导航栏
   */
  leftNavigatorCollapse() {
    log.info(`收缩左侧导航栏`);
    return addStyle(/*css*/ `
    :root {
      --navigation-width: 72px;
      --navigation-expend-width: 72px;
    }
    [data-e2e="douyin-navigation"] {
      & div:has(> a) {
        height: unset !important;
        flex-direction: unset !important;
        align-items: unset !important;
      }
      & a {
        flex-direction: column !important;
        padding: 6px 8px !important;
      }
      /* 文字容器 */
      & a > div:nth-child(2) {
        word-break: unset !important;
        align-self: center !important;
      }
      /* 文字 */
      & a > div:nth-child(2) span {
        font-size: 12px !important;
        line-height: 12px !important;
      }
      /* 文字右侧的图标 */
      & a > div:nth-child(3) {
        width: unset !important;
        height: unset !important;
        flex-shrink: unset !important;
        justify-content: unset !important;
        align-items: unset !important;
        margin: unset !important;
        display: unset !important;
      }
      & > div > div > div > div {
        margin: 8px 10px 0px !important;
      }
      /* 图标 */
      & a div[style*="background"] {
        margin-right: 0 !important;
      }
      /* 推荐的刷新图标 */
      & .tab-recommend a >div:last-child,
        /* 关注的人数提示 */
        & .tab-follow a >div:last-child {
        display: none !important;
      }
      /* 适配鼠标悬浮的样式 */
      & .tab-recommend:hover div[style*="background"] {
        display: none !important;
      }
      /* 适配[我的]右上角的小红点 */
      & .tab-user_self a > div:last-child > div {
        top: 4px;
        right: 6px;
      }
      /* 适配版权信息 */
      & [data-e2e="nav-compliance-summary"] {
        display: none !important;
      }
      /* 适配底部按钮 */
      & #panel-menu {
        height: unset;
        flex-direction: column;
        gap: 8px;
        padding: 12px 0px;
        justify-content: center;
        align-items: center;
        & > div:nth-child(2) {
          display: contents;
          padding: 0 !important;
          flex: 0;
          height: unset;
          width: unset;
        }
      }
    }


    `);
  },
};
