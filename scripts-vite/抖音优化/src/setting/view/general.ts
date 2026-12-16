import { DOMUtils, log, utils } from "@/env";
import { CommentThemePresetMap } from "@/main/DouYinCommentStyle";
import { DouYinShortCut } from "@/main/DouYinShortCut";
import { UIDialogCode } from "@components/setting/components/ui-dialog-code";
import { UIInput } from "@components/setting/components/ui-input";
import { UIOwn } from "@components/setting/components/ui-own";
import { UISelect } from "@components/setting/components/ui-select";
import { UISlider } from "@components/setting/components/ui-slider";
import { UISwitch } from "@components/setting/components/ui-switch";
import { UIButton, UIButtonShortCut } from "@components/setting/panel-components";
import type { PopsPanelContentConfig } from "@whitesev/pops/dist/types/src/components/panel/types/index.js";
import Qmsg from "qmsg";
import { AutoOpenOrClose } from "../all-open-or-close";

/**
 * 获取渲染的显卡信息，可能是核显，也可能是独显
 */
function queryGPUInfo() {
  const isFirefox = /Firefox/.test(window.navigator.userAgent);
  const $canvas = DOMUtils.createElement("canvas");
  const gl = ($canvas.getContext("webgl") || $canvas.getContext("experimental-webgl")) as WebGLRenderingContext;
  const debugRenderInfo = isFirefox ? null : gl.getExtension("WEBGL_debug_renderer_info");
  const info: string = gl.getParameter(debugRenderInfo?.UNMASKED_RENDERER_WEBGL ?? gl?.RENDERER);
  return info + "&nbsp;&nbsp;hardwareConcurrency=" + navigator.hardwareConcurrency;
}
export const PanelGeneralConfig: PopsPanelContentConfig = {
  id: "panel-general-config",
  title: "通用",
  views: [
    {
      text: "",
      type: "container",
      views: [
        {
          text: "Toast配置",
          type: "deepMenu",
          views: [
            {
              text: "",
              type: "container",
              views: [
                UISelect(
                  "Toast位置",
                  "qmsg-config-position",
                  "bottom",
                  [
                    {
                      value: "topleft",
                      text: "左上角",
                    },
                    {
                      value: "top",
                      text: "顶部",
                    },
                    {
                      value: "topright",
                      text: "右上角",
                    },
                    {
                      value: "left",
                      text: "左边",
                    },
                    {
                      value: "center",
                      text: "中间",
                    },
                    {
                      value: "right",
                      text: "右边",
                    },
                    {
                      value: "bottomleft",
                      text: "左下角",
                    },
                    {
                      value: "bottom",
                      text: "底部",
                    },
                    {
                      value: "bottomright",
                      text: "右下角",
                    },
                  ],
                  (isSelectedInfo) => {
                    log.info("设置当前Qmsg弹出位置" + isSelectedInfo.text);
                  },
                  "Toast显示在页面九宫格的位置"
                ),
                UISelect(
                  "最多显示的数量",
                  "qmsg-config-maxnums",
                  3,
                  [
                    {
                      value: 1,
                      text: "1",
                    },
                    {
                      value: 2,
                      text: "2",
                    },
                    {
                      value: 3,
                      text: "3",
                    },
                    {
                      value: 4,
                      text: "4",
                    },
                    {
                      value: 5,
                      text: "5",
                    },
                  ],
                  void 0,
                  "限制Toast显示的数量"
                ),
                UISwitch("逆序弹出", "qmsg-config-showreverse", false, void 0, "修改Toast弹出的顺序"),
              ],
            },
          ],
        },
      ],
    },
    {
      type: "container",
      text: "",
      views: [
        UIOwn(
          ($li) => {
            const $left = DOMUtils.createElement("div", {
              className: "pops-panel-item-left-text",
              innerHTML: /*html*/ `
							<p class="pops-panel-item-left-main-text">WebGL</p>
							<p class="pops-panel-item-left-desc-text"></p>
							`,
            });
            const $leftDesc = $left.querySelector<HTMLElement>(".pops-panel-item-left-desc-text")!;
            let gpuInfo = "";
            try {
              gpuInfo = queryGPUInfo();
            } catch (error: any) {
              log.error(error);
              gpuInfo = error.toString();
            }
            DOMUtils.html($leftDesc, gpuInfo);
            DOMUtils.append($li, $left);
            return $li;
          },
          void 0,
          {
            text: "WebGL",
          }
        ),
        UIButton("abTestConfig", "测试配置", "查看", void 0, false, false, "primary", () => {
          // localStorage遍历
          const $loading = Qmsg.loading("获取中...");
          const keys = Object.keys(window.localStorage);
          let abTestConfigText;
          let abTestConfigKey = keys.find((it) => {
            return it.startsWith("__tea_sdk_ab_version_");
          });
          if (typeof abTestConfigKey === "string") {
            abTestConfigText = JSON.stringify(utils.toJSON(window.localStorage.getItem(abTestConfigKey)), null, 2);
          }
          $loading.close();
          if (typeof abTestConfigText === "string") {
            UIDialogCode({
              getConfigData() {
                return abTestConfigText;
              },
              titleText: "abTestConfig",
            });
          } else {
            Qmsg.error("未获取到abTestConfig数据");
          }
        }),
        {
          text: "功能",
          type: "deepMenu",
          views: [
            {
              text: "",
              type: "container",
              views: [
                UISwitch("伪装登录", "disguiseLogin", false, void 0, "该功能残缺，在部分区域内会失效或者导致功能异常"),
                UISwitch("initial-scale=1", "dy-initialScale", false, void 0, "可配合手机模式放大页面"),
                UISwitch(
                  "移除<meta> apple-itunes-app",
                  "dy-apple-removeMetaAppleItunesApp",
                  true,
                  void 0,
                  "Safari使用，移除顶部横幅【Open in the 抖音 app】"
                ),
                UISwitch(
                  "监听Router改变",
                  "dy-common-listenRouterChange",
                  true,
                  void 0,
                  "当地址栏改变时，功能重载，建议开启"
                ),
                UISwitch("[beta] 禁止上报观看记录", "dy-video-disableReportPlayRecord"),
                UISwitch("移除某些Cookie", "dy-cookie-remove__ac__", false, void 0, "阻止触发验证弹窗（maybe）"),
                UISwitch(
                  "新标签页打开搜索结果",
                  "dy-search-click-to-new-tab",
                  false,
                  void 0,
                  "点击搜索框的<code>搜索</code>按钮时，点击视频区域的<code>#话题</code>时，新标签页打开"
                ),
                UISwitch("收缩左侧导航栏", "dy-left-navigator-collapse", false),
              ],
            },
            {
              text: "Url重定向",
              type: "container",
              views: [UISwitch("重定向/home", "douyin-redirect-url-home-to-root", false, void 0, "/home => /")],
            },
          ],
        },
        {
          text: "评论/聊天护眼主题",
          type: "deepMenu",
          views: [
            {
              text: "基础开关",
              type: "container",
              views: [
                UISwitch(
                  "启用评论/直播聊天/AI抖音样式",
                  "dy-comment-style-enable",
                  false,
                  void 0,
                  "为视频评论区、详情抽屉、直播间聊天室及 AI 抖音/AI 总结页应用护眼字体与配色主题"
                ),
                UISelect<string>(
                  "预设主题",
                  "dy-comment-style-preset",
                  "eyeCare",
                  [
                    ...Object.keys(CommentThemePresetMap).map((key) => ({
                      value: key,
                      text: CommentThemePresetMap[key].label,
                    })),
                    {
                      value: "custom",
                      text: "自定义颜色",
                    },
                  ],
                  void 0,
                  "选择预设配色或切换为自定义颜色"
                ),
                UISwitch("正文加粗", "dy-comment-style-bold", false, void 0, "加粗评论与弹幕正文，提升阅读清晰度"),
                UISwitch(
                  "聚焦模式（淡化次要信息）",
                  "dy-comment-style-spotlightMode",
                  false,
                  void 0,
                  "略微压暗用户名、时间、等级徽章等辅助信息，突出正文内容"
                ),
                UISlider(
                  "次要信息可见度",
                  "dy-comment-style-spotlightOpacity",
                  65,
                  20,
                  100,
                  void 0,
                  (value) => `${value}%`,
                  "仅在开启聚焦模式时生效",
                  5
                ),
              ],
            },
            {
              text: "字体与自定义颜色",
              type: "container",
              views: [
                UIInput(
                  "字体族",
                  "dy-comment-style-fontFamily",
                  '"Microsoft YaHei", "PingFang SC", sans-serif',
                  "自定义 CSS font-family",
                  void 0,
                  '"Microsoft YaHei", "PingFang SC", sans-serif'
                ),
                UISlider(
                  "基础字号",
                  "dy-comment-style-fontSize",
                  16,
                  12,
                  36,
                  void 0,
                  (value) => `${value}px`,
                  "用户名、时间等基础字号",
                  1
                ),
                UISlider(
                  "正文字号",
                  "dy-comment-style-contentFontSize",
                  20,
                  14,
                  48,
                  void 0,
                  (value) => `${value}px`,
                  "评论正文、直播弹幕正文与 AI 回答字号",
                  1
                ),
                UIInput(
                  "自定义文字颜色",
                  "dy-comment-style-textColor",
                  "#2f3e2d",
                  "预设主题选「自定义颜色」时生效（Hex 格式）",
                  void 0,
                  "#2f3e2d"
                ),
                UIInput(
                  "自定义背景颜色",
                  "dy-comment-style-backgroundColor",
                  "#f4f1de",
                  "预设主题选「自定义颜色」时生效（Hex 格式）",
                  void 0,
                  "#f4f1de"
                ),
              ],
            },
          ],
        },
        {
          type: "deepMenu",
          text: "自定义功能快捷键",
          views: [
            {
              type: "container",
              text: "",
              views: [
                UIButtonShortCut(
                  "【屏蔽】左侧导航栏",
                  void 0,
                  "shortcut-shieldLeftNavigator",
                  void 0,
                  "点击录入快捷键",
                  void 0,
                  DouYinShortCut.shortCut
                ),
                // UIButtonShortCut(
                //   "【屏蔽】顶部导航栏",
                //   void 0,
                //   "shortcut-shieldTopNavigator",
                //   void 0,
                //   "点击录入快捷键",
                //   void 0,
                //   DouYinShortCut.shortCut
                // ),
              ],
            },
          ],
        },
        {
          type: "deepMenu",
          text: "禁用快捷键",
          afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
          views: [
            {
              type: "container",
              text: "",
              views: [UISwitch("启用", "hookKeyboard", true, void 0, "开启后全局的<code>禁用快捷键</code>才会生效")],
            },
            {
              type: "container",
              text: AutoOpenOrClose.text(),
              views: [
                UISwitch("赞|取消赞", "dy-keyboard-hook-likeOrDislike", false, void 0, "Z/双击空格"),
                UISwitch("评论", "dy-keyboard-hook-comment", false, void 0, "X"),
                UISwitch("开启/关闭弹幕", "dy-keyboard-hook-danmaku-enable", false, void 0, "B"),
                UISwitch("收藏/取消收藏", "dy-keyboard-hook-collect-enable", false, void 0, "C"),
                UISwitch("复制分享口令", "dy-keyboard-hook-copyShareLink", false, void 0, "V"),
                UISwitch("清屏", "dy-keyboard-hook-clearScreen", false, void 0, "J"),
                UISwitch("自动连播", "dy-keyboard-hook-automaticBroadcast", false, void 0, "K"),
                UISwitch("视频信息", "dy-keyboard-hook-videoInfo", false, void 0, "I"),
                UISwitch("不感兴趣", "dy-keyboard-hook-notInterested", false, void 0, "R"),
                UISwitch("进入作者主页", "dy-keyboard-hook-enterAuthorHomePage", false, void 0, "F"),
                UISwitch("关注/取消关注", "dy-keyboard-hook-follow", false, void 0, "G"),
                UISwitch("抖音搜索", "dy-keyboard-hook-search", false, void 0, "Shift+F"),
                UISwitch(
                  "一键关闭当前页",
                  "dy-keyboard-hook-closeTheCurrentPageWithOneClick",
                  false,
                  void 0,
                  "Shift+Q"
                ),
                UISwitch("上下翻页", "dy-keyboard-hook-pageUpAndDown", false, void 0, "↑↓"),
                UISwitch("快进快退", "dy-keyboard-hook-fastForwardAndFastBack", false, void 0, "← →"),
                UISwitch("暂停", "dy-keyboard-hook-pause", false, void 0, "空格"),
                UISwitch("网页内全屏", "dy-keyboard-hook-fullScreenInsideThePage", false, void 0, "Y"),
                UISwitch("全屏", "dy-keyboard-hook-fullScreen", false, void 0, "H"),
                UISwitch("稍后再看", "dy-keyboard-hook-watchItOutLater", false, void 0, "L"),
                UISwitch("音量调整", "dy-keyboard-hook-volumeAdjustment", false, void 0, "Shift + / Shift -"),
                UISwitch("呼出快捷键列表", "dy-keyboard-hook-listOfCallShortcutKeys", false, void 0, "?"),
                UISwitch("关闭快捷键列表", "dy-keyboard-hook-closeTheShortcutKeyList", false, void 0, "ESC"),
                UISwitch("相关推荐", "dy-keyboard-hook-relevantRecommendation", false, void 0, "N"),
                UISwitch("听抖音", "dy-keyboard-hook-listenToDouyin", false, void 0, "T"),
                UISwitch("小窗播放", "dy-keyboard-hook-smallWindowPlay", false, void 0, "U"),
                UISwitch("推荐视频", "dy-keyboard-hook-recommendVideo", false, void 0, "P"),
              ],
            },
          ],
        },
      ],
    },
    {
      text: "",
      type: "container",
      views: [
        {
          text: "布局屏蔽-全局",
          type: "deepMenu",
          afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
          views: [
            {
              type: "container",
              text: AutoOpenOrClose.text(),
              views: [
                UISwitch(
                  "【屏蔽】登录弹窗",
                  "watchLoginDialogToClose",
                  false,
                  void 0,
                  "自动等待元素出现并关闭登录弹窗"
                ),
                UISwitch("【屏蔽】左侧导航栏关注右边的小红点", "shieldLeftNavigator-tab-follow-red-dot"),
                UISwitch("【屏蔽】是否续播手机在看的直播？", "block-continue-watching-phone-watching-live"),
              ],
            },
          ],
        },
        {
          text: "布局屏蔽-左侧导航栏",
          type: "deepMenu",
          afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
          views: [
            {
              type: "container",
              text: AutoOpenOrClose.text(),
              views: [UISwitch("【屏蔽】左侧导航栏", "shieldLeftNavigator")],
            },
            {
              type: "container",
              text: "",
              views: [
                UISwitch("【屏蔽】精选", "shieldLeftNavigator-tab-home"),
                UISwitch("【屏蔽】推荐", "shieldLeftNavigator-tab-recommend"),
                UISwitch("【屏蔽】AI搜索/抖音", "shieldLeftNavigator-tab-ai-search"),
              ],
            },
            {
              type: "container",
              text: "",
              views: [
                UISwitch("【屏蔽】关注", "shieldLeftNavigator-tab-follow"),
                UISwitch("【屏蔽】朋友", "shieldLeftNavigator-tab-friend"),
                UISwitch("【屏蔽】我的", "shieldLeftNavigator-tab-user_self"),
              ],
            },
            {
              type: "container",
              text: "",
              views: [
                UISwitch(
                  "【屏蔽】activity",
                  "shieldLeftNavigator-tab-activity",
                  false,
                  void 0,
                  "在<code>直播</code>上面出现的按钮"
                ),
                UISwitch("【屏蔽】直播", "shieldLeftNavigator-tab-live"),
                UISwitch("【屏蔽】放映厅", "shieldLeftNavigator-tab-vs"),
                UISwitch("【屏蔽】短剧", "shieldLeftNavigator-tab-series"),
                UISwitch("【屏蔽】小游戏", "shieldLeftNavigator-tab-microgame"),
              ],
            },
            {
              type: "container",
              text: "",
              views: [
                UISwitch("【屏蔽】设置", "shieldLeftNavigator-panel-menu-setting"),
                UISwitch("【屏蔽】关于", "shieldLeftNavigator-panel-menu-about"),
                UISwitch("【屏蔽】问题/反馈", "shieldLeftNavigator-panel-menu-q_a"),
                UISwitch("【屏蔽】用户体验调研", "shieldLeftNavigator-panel-menu-survey"),
              ],
            },
          ],
        },
        {
          text: "布局屏蔽-顶部导航栏",
          type: "deepMenu",
          afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
          views: [
            {
              text: AutoOpenOrClose.text(),
              type: "container",
              views: [
                // UISwitch(
                //   "【屏蔽】顶部导航栏",
                //   "shieldTopNavigator",
                //   false,
                //   undefined,
                //   "不建议开启，会导致推荐列表的视频逐渐错位"
                // ),
                UISwitch("【屏蔽】顶部右侧的菜单栏", "shield-topNav-rightMenu"),
              ],
            },
            {
              type: "container",
              text: "",
              views: [
                UISwitch("【屏蔽】AI搜索", "shield-topNav-ai-search"),
                UISwitch("【屏蔽】客户端提示", "shieldClientTip", true),
                UISwitch("【屏蔽】充钻石", "shieldFillingBricksAndStones", true),
                UISwitch("【屏蔽】客户端", "shieldClient", true),
                UISwitch("【屏蔽】快捷访问", "shieldQuickAccess"),
                UISwitch("【屏蔽】通知", "shieldNotifitation"),
                UISwitch("【屏蔽】消息", "shieldPrivateMessage"),
                UISwitch("【屏蔽】投稿", "shieldSubmission"),
                UISwitch("【屏蔽】壁纸", "shieldWallpaper"),
                UISwitch("【屏蔽】更多", "shield-topNav-rightMenu-more"),
                UISwitch("【屏蔽】登录头像", "shield-topNav-rightMenu-loginAvatar"),
              ],
            },
          ],
        },
        {
          text: "布局屏蔽-搜索",
          type: "deepMenu",
          afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
          views: [
            {
              text: AutoOpenOrClose.text(),
              type: "container",
              views: [
                UISwitch("【屏蔽】搜索框", "shieldSearch"),
                UISwitch("【屏蔽】搜索按钮", "blockSearchButton"),
                UISwitch("【屏蔽】搜索建议", "blockSearchSuggestion"),
                UISwitch("【屏蔽】搜索框的提示", "shieldSearchPlaceholder"),
                UISwitch("【屏蔽】猜你想搜", "shieldSearchGuessYouWantToSearch"),
                UISwitch("【屏蔽】抖音热点", "shieldSearchTiktokHotspot"),
              ],
            },
          ],
        },
        {
          text: "布局屏蔽-鼠标悬浮提示",
          type: "deepMenu",
          afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
          views: [
            {
              type: "container",
              text: AutoOpenOrClose.text() + "<br>视频区域-右侧工具栏",
              views: [
                UISwitch("进入作者主页", "dy-video-mouseHoverTip-rightToolBar-enterUserHome", false),
                UISwitch("关注", "dy-video-mouseHoverTip-rightToolBar-follow"),
                UISwitch("点赞", "dy-video-mouseHoverTip-rightToolBar-addLike"),
                UISwitch("评论", "dy-video-mouseHoverTip-rightToolBar-comment"),
                UISwitch("收藏", "dy-video-mouseHoverTip-rightToolBar-collect"),
                UISwitch("分享", "dy-video-mouseHoverTip-rightToolBar-share"),
                UISwitch("看相关", "dy-video-mouseHoverTip-rightToolBar-seeCorrelation"),
                UISwitch("更多", "dy-video-mouseHoverTip-rightToolBar-more"),
              ],
            },
            {
              type: "container",
              text: "视频区域-底部工具栏",
              views: [
                UISwitch("自动连播", "dy-video-mouseHoverTip-bottomToolBar-automaticBroadcast"),
                UISwitch("清屏", "dy-video-mouseHoverTip-bottomToolBar-clearScreen"),
                UISwitch("稍后再看", "dy-video-mouseHoverTip-bottomToolBar-watchLater"),
                UISwitch("网页全屏", "dy-video-mouseHoverTip-bottomToolBar-pageFullScreen"),
                UISwitch("全屏", "dy-video-mouseHoverTip-bottomToolBar-fullScreen"),
              ],
            },
          ],
        },
      ],
    },
  ],
};
