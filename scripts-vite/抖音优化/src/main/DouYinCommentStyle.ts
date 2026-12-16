import { addStyle, log } from "@/env";
import { DouYinRouter } from "@/router/DouYinRouter";
import { Panel } from "@components/setting/panel";

const COMMENT_SELECTOR = '[data-e2e="comment-item"]';
const CAPTION_SELECTOR = ".kUJvBHtP";
const DETAIL_SELECTOR = ".EVDAy35S";
const AI_ENTRANCE_SELECTOR = '[class*="entrance_"]';
const AI_CHAT_SELECTOR = '[class*="chatContainer_"]';
const AI_INPUT_SELECTOR = "#input_ai_search";
const AI_MARKDOWN_SELECTOR = ".flow-markdown-body";
const AI_A2UI_SURFACE_SELECTOR = "[data-a2ui-surface-id]";
const AI_THEME_CONTAINER_SELECTOR = `${AI_A2UI_SURFACE_SELECTOR} .theme-render-container`;
const AI_SEARCH_MARKDOWN_SELECTOR = "#search-markdown";
const AI_ASSISTANT_MARKDOWN_SELECTOR = ".chat-markdown-assistant";
const AI_FOLLOWUP_CONTAINER_SELECTOR = ".ai-related-search-container";
const AI_FOLLOWUP_BUBBLE_SELECTOR = `${AI_FOLLOWUP_CONTAINER_SELECTOR} .bubble-style`;
const AI_FOLLOWUP_TEXT_SELECTOR = `${AI_FOLLOWUP_BUBBLE_SELECTOR} .bubble-style-text`;
const LIVE_CHAT_LIST_SELECTOR = ".webcast-chatroom___list";
const LIVE_CHAT_ITEMS_SELECTOR = ".webcast-chatroom___items";
const LIVE_CHAT_ITEM_SELECTOR = ".webcast-chatroom___item";
const LIVE_CHAT_WRAPPER_SELECTOR = ".webcast-chatroom___item-wrapper";
const LIVE_CHAT_CONTENT_SELECTOR = ".webcast-chatroom___content-with-emoji-text";
const LIVE_CHAT_EMOJI_SELECTOR = ".webcast-chatroom___content-with-emoji-emoji";
const LIVE_CHAT_USER_SELECTOR = ".ozjC6iLS";
const LIVE_CHAT_BODY_WRAPPER_SELECTOR = ".kVK6Unxd";
const LIVE_CHAT_BADGE_SELECTOR = ".rdyBALhR";
const BODY_SPOTLIGHT_CLASS = "dy-comment-style-spotlight";

export interface CommentThemePreset {
  label: string;
  fontFamily: string;
  fontSize: number;
  textColor: string;
  backgroundColor: string;
}

export const CommentThemePresetMap: Record<string, CommentThemePreset> = {
  eyeCare: {
    label: "护眼暖色",
    fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
    fontSize: 17,
    textColor: "#2f3e2d",
    backgroundColor: "#f4f1de",
  },
  parchment: {
    label: "羊皮纸护眼",
    fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
    fontSize: 17,
    textColor: "#2e2419",
    backgroundColor: "#f4ecd8",
  },
  default: {
    label: "默认均衡",
    fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
    fontSize: 16,
    textColor: "#f5f5f5",
    backgroundColor: "#30323a",
  },
  dark: {
    label: "深色高对比",
    fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
    fontSize: 16,
    textColor: "#f9fafb",
    backgroundColor: "#111827",
  },
  large: {
    label: "大字清晰",
    fontFamily: '"Microsoft YaHei", "PingFang SC", sans-serif',
    fontSize: 20,
    textColor: "#f9fafb",
    backgroundColor: "#374151",
  },
};

interface ResolvedStyleConfig {
  fontFamily: string;
  fontSize: number;
  contentFontSize: number;
  bold: boolean;
  textColor: string;
  backgroundColor: string;
  spotlightMode: boolean;
  spotlightOpacity: number;
}

function normalizeHexColor(value: string, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  const expanded = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(expanded)) {
    return expanded.toLowerCase();
  }
  return fallback;
}

function parseHexRgb(hex: string) {
  const normalized = normalizeHexColor(hex, "");
  if (!normalized) return null;
  const raw = normalized.slice(1);
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((ch) => `${ch}${ch}`)
          .join("")
      : raw;
  return {
    r: Number.parseInt(full.slice(0, 2), 16),
    g: Number.parseInt(full.slice(2, 4), 16),
    b: Number.parseInt(full.slice(4, 6), 16),
  };
}

function hexToRgba(hex: string, alpha: number): string {
  const rgb = parseHexRgb(hex);
  if (!rgb) return hex;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

function mixHexColors(baseHex: string, mixHex: string, ratio: number): string {
  const base = parseHexRgb(baseHex);
  const mix = parseHexRgb(mixHex);
  if (!base || !mix) return baseHex;
  const weight = Math.min(1, Math.max(0, ratio));
  const blend = (a: number, b: number) => Math.round(a * (1 - weight) + b * weight);
  const toHex = (value: number) => value.toString(16).padStart(2, "0");
  return `#${toHex(blend(base.r, mix.r))}${toHex(blend(base.g, mix.g))}${toHex(blend(base.b, mix.b))}`;
}

function isLightHexColor(hex: string): boolean {
  const rgb = parseHexRgb(hex);
  if (!rgb) return false;
  return (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255 >= 0.55;
}

function sanitizeFontFamily(value: string, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const cleaned = value.trim().replace(/[{};\n\r]/g, "");
  return cleaned || fallback;
}

function joinSelectors(selectors: string[]): string {
  return selectors.join(",\n");
}

function prefixSelectors(scope: string, selectors: string[]): string {
  return selectors.map((selector) => `${scope} ${selector}`).join(",\n");
}

function getBubbleRootSelectors(): string[] {
  return [COMMENT_SELECTOR, CAPTION_SELECTOR, DETAIL_SELECTOR];
}

function getCommentBodySelectors(): string[] {
  return [
    `${COMMENT_SELECTOR} .C7LroK_h`,
    `${COMMENT_SELECTOR} .WPbbXM3l`,
    `${COMMENT_SELECTOR} > :nth-child(2) > :nth-child(1) > :nth-child(2)`,
    `${CAPTION_SELECTOR} .WPbbXM3l`,
    `${CAPTION_SELECTOR} .dM8hrL8T`,
    `${DETAIL_SELECTOR} .WPbbXM3l`,
  ];
}

function buildCommentCss(cfg: ResolvedStyleConfig): string {
  const bubbleRoots = getBubbleRootSelectors();
  const bubbleRootTargets = joinSelectors(bubbleRoots);
  const bubbleRootDescendants = joinSelectors(
    bubbleRoots.map((selector) => `${selector} :where(div, span, p, a, button, strong, small)`)
  );
  const bubbleRootButtons = joinSelectors(
    bubbleRoots.flatMap((selector) => [`${selector} button`, `${selector} [role="button"]`])
  );
  const bubbleRootSvgs = joinSelectors(bubbleRoots.map((selector) => `${selector} svg`));
  const bubbleRootSvgShapes = joinSelectors(
    bubbleRoots.flatMap((selector) => [
      `${selector} svg path`,
      `${selector} svg circle`,
      `${selector} svg rect`,
      `${selector} svg polygon`,
    ])
  );
  const commentBodySelectors = getCommentBodySelectors();
  const commentBodyTargets = joinSelectors(commentBodySelectors);
  const commentBodyDescendants = joinSelectors(
    commentBodySelectors.map((selector) => `${selector} :where(div, span, p, a, strong, small, em, b, i)`)
  );
  const bubbleBlocks = bubbleRoots
    .map((selector) =>
      `
${selector} {
  background: ${cfg.backgroundColor} !important;
  border-radius: 14px !important;
  padding: 12px !important;
  margin: 10px 0 !important;
  box-sizing: border-box !important;
  ${cfg.spotlightMode ? "box-shadow: 0 12px 36px rgba(15, 23, 42, 0.32) !important;" : ""}
  ${cfg.spotlightMode ? "border: 1px solid rgba(255, 255, 255, 0.18) !important;" : ""}
}`.trim()
    )
    .join("\n\n");
  const detailColorScheme = isLightHexColor(cfg.backgroundColor) ? "light" : "dark";

  return /*css*/ `
${bubbleBlocks}

${DETAIL_SELECTOR} {
  margin: 10px 12px 12px !important;
  padding: 14px 16px 24px !important;
  width: auto !important;
  color-scheme: ${detailColorScheme} !important;
}

${DETAIL_SELECTOR} .WPbbXM3l {
  display: block !important;
}

${DETAIL_SELECTOR} .l4HOsCrH {
  color: ${cfg.textColor} !important;
}

${DETAIL_SELECTOR} .DCx0H2kY,
${DETAIL_SELECTOR} .umZG1gD8 {
  color: ${hexToRgba(cfg.textColor, 0.72)} !important;
}

${COMMENT_SELECTOR} .WPbbXM3l {
  background: ${cfg.backgroundColor} !important;
  border-radius: 14px !important;
  padding: 12px !important;
  box-sizing: border-box !important;
  ${cfg.spotlightMode ? "box-shadow: 0 12px 36px rgba(15, 23, 42, 0.32) !important;" : ""}
  ${cfg.spotlightMode ? "border: 1px solid rgba(255, 255, 255, 0.18) !important;" : ""}
}

${bubbleRootTargets},
${bubbleRootDescendants} {
  font-family: ${cfg.fontFamily} !important;
  font-size: ${cfg.fontSize}px !important;
  color: ${cfg.textColor} !important;
  line-height: 1.72 !important;
}

${bubbleRootButtons},
${bubbleRootSvgs} {
  color: ${cfg.textColor} !important;
}

${bubbleRootSvgShapes} {
  fill: currentColor !important;
  stroke: currentColor !important;
}

${COMMENT_SELECTOR} img.bGC5yBDj {
  width: 1.1em !important;
  height: 1.1em !important;
  vertical-align: -0.12em !important;
}

${COMMENT_SELECTOR} .comment-reply-expand-btn,
${CAPTION_SELECTOR} .e2UbRGtm {
  border-radius: 10px !important;
}

${commentBodyTargets},
${commentBodyDescendants} {
  font-size: ${cfg.contentFontSize}px !important;
  font-weight: ${cfg.bold ? 700 : 400} !important;
}
`.trim();
}

function buildAiCss(cfg: ResolvedStyleConfig): string {
  const aiMessageSelectors = [
    `${AI_CHAT_SELECTOR} [class*="chatItem_"]`,
    `${AI_CHAT_SELECTOR} [class*="messageItem_"]`,
  ];
  const cardSelectors = [
    `${AI_ENTRANCE_SELECTOR} [class*="list_"] > [class*="item_"]`,
    `${AI_ENTRANCE_SELECTOR} [class*="commandList_"] > [class*="commandItem_"]`,
    AI_MARKDOWN_SELECTOR,
    ...aiMessageSelectors,
  ];
  const cardTargets = joinSelectors(cardSelectors);
  const cardDescendants = joinSelectors(
    cardSelectors.map((selector) => `${selector} :where(div, span, p, a, strong, small, em, b, i)`)
  );
  const titleTargets = joinSelectors([
    `${AI_ENTRANCE_SELECTOR} [class*="mainTitle_"]`,
    `${AI_ENTRANCE_SELECTOR} [class*="titleText_"]`,
    `${AI_ENTRANCE_SELECTOR} [class*="title_"]`,
    `${AI_ENTRANCE_SELECTOR} [class*="commandTitle_"]`,
  ]);
  const textTargets = joinSelectors([
    `${AI_ENTRANCE_SELECTOR} [class*="itemContent_"]`,
    `${AI_ENTRANCE_SELECTOR} [class*="commandText_"]`,
    `${AI_ENTRANCE_SELECTOR} [class*="text_"]`,
    AI_INPUT_SELECTOR,
    ...aiMessageSelectors,
  ]);
  const chatTextTarget = `${AI_CHAT_SELECTOR} :where(div, span, p, a, strong, small, em, b, i, li, code, pre)`;
  const markdownTextTarget = `${AI_MARKDOWN_SELECTOR} :where(div, span, p, li, strong, em, b, i, a, ul, ol, blockquote, td, th, dt, dd, code, pre)`;
  const markdownHeadingTarget = `${AI_MARKDOWN_SELECTOR} :where(h1, h2, h3, h4, h5, h6)`;
  const markdownWeightTarget = `${AI_MARKDOWN_SELECTOR}, ${AI_MARKDOWN_SELECTOR} :where(div, p, li, span, em, i, a)`;
  const summaryContainers = [AI_SEARCH_MARKDOWN_SELECTOR, AI_ASSISTANT_MARKDOWN_SELECTOR];
  const summaryContainerTargets = joinSelectors(summaryContainers);
  const summaryMarkdownList = [
    `${AI_SEARCH_MARKDOWN_SELECTOR} ${AI_MARKDOWN_SELECTOR}`,
    `${AI_ASSISTANT_MARKDOWN_SELECTOR} ${AI_MARKDOWN_SELECTOR}`,
    `${AI_A2UI_SURFACE_SELECTOR} ${AI_MARKDOWN_SELECTOR}`,
  ];
  const summaryMarkdownTargets = joinSelectors(summaryMarkdownList);
  const summaryParagraphTargets = joinSelectors(summaryMarkdownList.map((s) => `${s} p`));
  const summaryLastParagraphTargets = joinSelectors(summaryMarkdownList.map((s) => `${s} p:last-child`));
  const summaryTextTargets = joinSelectors(
    summaryMarkdownList.flatMap((s) => [
      `${s} p`,
      `${s} li`,
      `${s} span`,
      `${s} a`,
      `${s} blockquote`,
      `${s} td`,
      `${s} th`,
      `${s} code`,
      `${s} pre`,
    ])
  );
  const summaryBoldTargets = joinSelectors(
    summaryMarkdownList.flatMap((s) => [
      `${s} h1`,
      `${s} h2`,
      `${s} h3`,
      `${s} h4`,
      `${s} h5`,
      `${s} h6`,
      `${s} strong`,
      `${s} b`,
    ])
  );
  const summarySelectionTargets = joinSelectors(summaryContainers.map((s) => `${s} ::selection`));

  const surfaceTint = mixHexColors(cfg.backgroundColor, cfg.textColor, 0.08);
  const secondaryText = hexToRgba(cfg.textColor, 0.82);
  const tertiaryText = hexToRgba(cfg.textColor, 0.68);
  const subtleBorder = hexToRgba(cfg.textColor, 0.18);
  const selectionBg = hexToRgba(cfg.textColor, 0.2);
  const colorScheme = isLightHexColor(cfg.backgroundColor) ? "light" : "dark";

  return /*css*/ `
${cardTargets} {
  background: ${cfg.backgroundColor} !important;
  border-radius: 14px !important;
  padding: 12px !important;
  margin: 10px 0 !important;
  box-sizing: border-box !important;
  ${cfg.spotlightMode ? "box-shadow: 0 12px 36px rgba(15, 23, 42, 0.32) !important;" : ""}
  ${cfg.spotlightMode ? "border: 1px solid rgba(255, 255, 255, 0.18) !important;" : ""}
}

${AI_THEME_CONTAINER_SELECTOR} {
  --BGPrimary: ${cfg.backgroundColor} !important;
  --BGPrimary2: ${cfg.backgroundColor} !important;
  --BGView: ${cfg.backgroundColor} !important;
  --BGViewSolid: ${cfg.backgroundColor} !important;
  --BGCardGroup: ${cfg.backgroundColor} !important;
  --BGSecondary: ${cfg.backgroundColor} !important;
  --BGSecondary3: ${cfg.backgroundColor} !important;
  --BGCard: ${surfaceTint} !important;
  --BGCard2: ${surfaceTint} !important;
  --BGCard3: ${surfaceTint} !important;
  --BGCardSolid: ${surfaceTint} !important;
  --BGIMBubble: ${surfaceTint} !important;
  --TextPrimary: ${cfg.textColor} !important;
  --TextSecondary: ${secondaryText} !important;
  --TextTertiary: ${tertiaryText} !important;
  --TextTertiary2: ${tertiaryText} !important;
  --TextTertiary3: ${tertiaryText} !important;
  --LinePrimary: ${subtleBorder} !important;
  --LineSecondary: ${subtleBorder} !important;
  --LineTertiary: ${subtleBorder} !important;
  --Link: ${cfg.textColor} !important;
  --Link2: ${cfg.textColor} !important;
  --Link3: ${cfg.textColor} !important;
  --Link5: ${cfg.textColor} !important;
  --Link6: ${cfg.textColor} !important;
  --Link7: ${cfg.textColor} !important;
  color: ${cfg.textColor} !important;
  color-scheme: ${colorScheme} !important;
}

${summaryContainerTargets} {
  background: ${cfg.backgroundColor} !important;
  color: ${cfg.textColor} !important;
  border: 1px solid ${subtleBorder} !important;
  border-radius: 14px !important;
  box-sizing: border-box !important;
}

${summaryMarkdownTargets} {
  margin: 0 !important;
  padding: 14px 16px !important;
  line-height: 1.8 !important;
  letter-spacing: 0.02em !important;
  text-shadow: none !important;
  -webkit-font-smoothing: auto !important;
}

${summaryParagraphTargets} {
  --a2ui-markdown-block-bottom: 10px !important;
  margin-bottom: 10px !important;
  line-height: 1.8 !important;
  letter-spacing: 0.02em !important;
}

${summaryLastParagraphTargets} {
  --a2ui-markdown-block-bottom: 0px !important;
  margin-bottom: 0 !important;
}

${cardTargets},
${cardDescendants},
${textTargets},
${chatTextTarget},
${markdownTextTarget},
${markdownHeadingTarget},
${summaryTextTargets},
${summaryBoldTargets} {
  font-family: ${cfg.fontFamily} !important;
  color: ${cfg.textColor} !important;
}

${cardTargets},
${textTargets} {
  font-size: ${cfg.contentFontSize}px !important;
  line-height: 1.72 !important;
}

${markdownTextTarget},
${summaryTextTargets} {
  font-size: ${cfg.contentFontSize}px !important;
  line-height: 1.78 !important;
}

${cardTargets},
${textTargets},
${markdownWeightTarget},
${summaryTextTargets} {
  font-weight: ${cfg.bold ? 700 : 400} !important;
}

${summaryBoldTargets} {
  font-weight: ${cfg.bold ? 700 : 600} !important;
}

${AI_MARKDOWN_SELECTOR} blockquote {
  background: ${surfaceTint} !important;
  border-left: 3px solid ${subtleBorder} !important;
  border-radius: 6px !important;
  padding: 8px 12px !important;
}

${AI_MARKDOWN_SELECTOR} code,
${AI_MARKDOWN_SELECTOR} pre {
  background: ${surfaceTint} !important;
  color: ${cfg.textColor} !important;
  border: 1px solid ${subtleBorder} !important;
  border-radius: 4px !important;
}

${AI_MARKDOWN_SELECTOR} hr,
${AI_MARKDOWN_SELECTOR} table,
${AI_MARKDOWN_SELECTOR} th,
${AI_MARKDOWN_SELECTOR} td {
  border-color: ${subtleBorder} !important;
}

${AI_MARKDOWN_SELECTOR} th {
  background: ${surfaceTint} !important;
}

${summarySelectionTargets} {
  background: ${selectionBg} !important;
  color: ${cfg.textColor} !important;
}

${titleTargets} {
  font-family: ${cfg.fontFamily} !important;
  font-size: ${cfg.contentFontSize}px !important;
  font-weight: ${cfg.bold ? 700 : 600} !important;
  color: ${cfg.textColor} !important;
  line-height: 1.5 !important;
}

${AI_FOLLOWUP_BUBBLE_SELECTOR} {
  background: ${cfg.backgroundColor} !important;
  border: 1px solid ${subtleBorder} !important;
  border-radius: 14px !important;
  height: auto !important;
  min-height: 36px !important;
  padding: 8px 14px !important;
  box-sizing: border-box !important;
  ${cfg.spotlightMode ? "box-shadow: 0 8px 24px rgba(15, 23, 42, 0.24) !important;" : ""}
}

${AI_FOLLOWUP_BUBBLE_SELECTOR}:hover {
  background: ${surfaceTint} !important;
}

${AI_FOLLOWUP_TEXT_SELECTOR} {
  font-family: ${cfg.fontFamily} !important;
  font-size: ${cfg.fontSize}px !important;
  font-weight: ${cfg.bold ? 700 : 500} !important;
  color: ${cfg.textColor} !important;
  line-height: 1.5 !important;
  text-shadow: none !important;
  -webkit-font-smoothing: auto !important;
}
`.trim();
}

function buildLiveChatCss(cfg: ResolvedStyleConfig): string {
  const listTint = mixHexColors(cfg.backgroundColor, cfg.textColor, 0.06);
  const hoverTint = mixHexColors(cfg.backgroundColor, cfg.textColor, 0.04);
  const secondaryText = hexToRgba(cfg.textColor, 0.78);
  const subtleBorder = hexToRgba(cfg.textColor, 0.14);
  const selectionBg = hexToRgba(cfg.textColor, 0.2);
  const colorScheme = isLightHexColor(cfg.backgroundColor) ? "light" : "dark";

  return /*css*/ `
${LIVE_CHAT_LIST_SELECTOR},
${LIVE_CHAT_ITEMS_SELECTOR} {
  background: ${listTint} !important;
  color-scheme: ${colorScheme} !important;
}

${LIVE_CHAT_ITEM_SELECTOR} {
  background: transparent !important;
  padding: 2px 6px !important;
  box-sizing: border-box !important;
}

${LIVE_CHAT_WRAPPER_SELECTOR} {
  background: ${cfg.backgroundColor} !important;
  color: ${cfg.textColor} !important;
  border: 1px solid ${subtleBorder} !important;
  border-radius: 10px !important;
  padding: 6px 10px !important;
  box-sizing: border-box !important;
  ${cfg.spotlightMode ? "box-shadow: 0 8px 24px rgba(15, 23, 42, 0.24) !important;" : ""}
}

${LIVE_CHAT_WRAPPER_SELECTOR}:hover {
  background: ${hoverTint} !important;
}

${LIVE_CHAT_WRAPPER_SELECTOR},
${LIVE_CHAT_WRAPPER_SELECTOR} :where(div, span, p, a, strong, small, em, b, i) {
  font-family: ${cfg.fontFamily} !important;
  font-size: ${cfg.fontSize}px !important;
  color: ${cfg.textColor} !important;
  line-height: 1.65 !important;
  text-shadow: none !important;
  -webkit-font-smoothing: auto !important;
}

${LIVE_CHAT_WRAPPER_SELECTOR} ${LIVE_CHAT_USER_SELECTOR} {
  color: ${secondaryText} !important;
}

${LIVE_CHAT_WRAPPER_SELECTOR} ${LIVE_CHAT_BODY_WRAPPER_SELECTOR},
${LIVE_CHAT_WRAPPER_SELECTOR} ${LIVE_CHAT_CONTENT_SELECTOR} {
  font-size: ${cfg.contentFontSize}px !important;
  font-weight: ${cfg.bold ? 700 : 400} !important;
  color: ${cfg.textColor} !important;
  letter-spacing: 0.02em !important;
}

${LIVE_CHAT_WRAPPER_SELECTOR} ${LIVE_CHAT_EMOJI_SELECTOR} {
  vertical-align: -0.18em !important;
}

${LIVE_CHAT_WRAPPER_SELECTOR} ::selection {
  background: ${selectionBg} !important;
  color: ${cfg.textColor} !important;
}
`.trim();
}

function buildSpotlightCss(cfg: ResolvedStyleConfig): string {
  if (!cfg.spotlightMode) return "";
  const bodySelectors = [
    ...getCommentBodySelectors(),
    `${LIVE_CHAT_WRAPPER_SELECTOR} ${LIVE_CHAT_BODY_WRAPPER_SELECTOR}`,
    `${LIVE_CHAT_WRAPPER_SELECTOR} ${LIVE_CHAT_CONTENT_SELECTOR}`,
  ];
  const supportSelectors = [
    `${COMMENT_SELECTOR} .jzhUi9rG`,
    `${COMMENT_SELECTOR} .fJhvAqos`,
    `${COMMENT_SELECTOR} .vXZJEXVc`,
    `${COMMENT_SELECTOR} .comment-reply-expand-btn`,
    `${CAPTION_SELECTOR} .l4HOsCrH`,
    `${CAPTION_SELECTOR} .DCx0H2kY`,
    `${CAPTION_SELECTOR} .e2UbRGtm`,
    `${DETAIL_SELECTOR} .l4HOsCrH`,
    `${DETAIL_SELECTOR} .DCx0H2kY`,
    `${DETAIL_SELECTOR} .umZG1gD8`,
    `${LIVE_CHAT_WRAPPER_SELECTOR} ${LIVE_CHAT_BADGE_SELECTOR}`,
    `${LIVE_CHAT_WRAPPER_SELECTOR} ${LIVE_CHAT_USER_SELECTOR}`,
  ];
  const bubbleRoots = getBubbleRootSelectors();
  const resetTargets = prefixSelectors(
    `body.${BODY_SPOTLIGHT_CLASS}`,
    bubbleRoots.flatMap((selector) => [
      selector,
      `${selector} :where(div, span, p, a, button, strong, small, em, b, i, label, li, dt, dd, img, svg)`,
    ])
  );
  const bodyTargets = prefixSelectors(`body.${BODY_SPOTLIGHT_CLASS}`, bodySelectors);
  const bodyDescendants = prefixSelectors(
    `body.${BODY_SPOTLIGHT_CLASS}`,
    bodySelectors.map((selector) => `${selector} :where(div, span, p, a, strong, small, em, b, i, img, svg)`)
  );
  const supportTargets = prefixSelectors(`body.${BODY_SPOTLIGHT_CLASS}`, supportSelectors);

  return /*css*/ `
${resetTargets} {
  opacity: 1 !important;
  transition: opacity 0.18s ease !important;
}

${supportTargets} {
  opacity: ${cfg.spotlightOpacity} !important;
  transition: opacity 0.18s ease !important;
}

${bodyTargets},
${bodyDescendants} {
  opacity: 1 !important;
}
`.trim();
}

const STYLE_SETTING_KEYS = [
  "dy-comment-style-enable",
  "dy-comment-style-preset",
  "dy-comment-style-fontFamily",
  "dy-comment-style-fontSize",
  "dy-comment-style-contentFontSize",
  "dy-comment-style-bold",
  "dy-comment-style-textColor",
  "dy-comment-style-backgroundColor",
  "dy-comment-style-spotlightMode",
  "dy-comment-style-spotlightOpacity",
];

export const DouYinCommentStyle = {
  init() {
    Panel.exec(STYLE_SETTING_KEYS, () => {
      if (!Panel.getValue<boolean>("dy-comment-style-enable", false)) {
        document.body?.classList.remove(BODY_SPOTLIGHT_CLASS);
        return;
      }
      return this.applyStyle();
    });
  },
  getConfig(): ResolvedStyleConfig {
    const presetKey = Panel.getValue<string>("dy-comment-style-preset", "eyeCare");
    const preset = CommentThemePresetMap[presetKey] ?? CommentThemePresetMap.eyeCare;
    const isCustom = presetKey === "custom";
    const fontFamily = sanitizeFontFamily(
      Panel.getValue<string>("dy-comment-style-fontFamily", preset.fontFamily),
      preset.fontFamily
    );
    const fontSize = Math.min(
      36,
      Math.max(12, Number(Panel.getValue<number>("dy-comment-style-fontSize", preset.fontSize)) || preset.fontSize)
    );
    const contentFontSize = Math.min(
      48,
      Math.max(14, Number(Panel.getValue<number>("dy-comment-style-contentFontSize", 20)) || 20)
    );
    const bold = Panel.getValue<boolean>("dy-comment-style-bold", false);
    const textColor = isCustom
      ? normalizeHexColor(Panel.getValue<string>("dy-comment-style-textColor", preset.textColor), preset.textColor)
      : preset.textColor;
    const backgroundColor = isCustom
      ? normalizeHexColor(
          Panel.getValue<string>("dy-comment-style-backgroundColor", preset.backgroundColor),
          preset.backgroundColor
        )
      : preset.backgroundColor;
    const spotlightMode = Panel.getValue<boolean>("dy-comment-style-spotlightMode", false);
    const opacityPercent = Math.min(
      100,
      Math.max(20, Number(Panel.getValue<number>("dy-comment-style-spotlightOpacity", 65)) || 65)
    );
    return {
      fontFamily,
      fontSize,
      contentFontSize,
      bold,
      textColor,
      backgroundColor,
      spotlightMode,
      spotlightOpacity: Number((opacityPercent / 100).toFixed(2)),
    };
  },
  applyStyle() {
    log.info(`应用评论区/直播聊天/AI抖音护眼字体样式`);
    const cfg = this.getConfig();
    const cssBlocks = DouYinRouter.isLive()
      ? [buildLiveChatCss(cfg), buildSpotlightCss(cfg)]
      : [buildCommentCss(cfg), buildAiCss(cfg), buildLiveChatCss(cfg), buildSpotlightCss(cfg)];
    const $style = addStyle(cssBlocks.filter(Boolean).join("\n\n"));
    if (cfg.spotlightMode) {
      document.body?.classList.add(BODY_SPOTLIGHT_CLASS);
    } else {
      document.body?.classList.remove(BODY_SPOTLIGHT_CLASS);
    }
    return [
      $style,
      () => {
        document.body?.classList.remove(BODY_SPOTLIGHT_CLASS);
      },
    ];
  },
};
