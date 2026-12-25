import { addStyle, log } from "@/env";
import { Panel } from "@components/setting/panel";

const COMMENT_ITEM_SELECTOR = '[data-e2e="comment-item"]';
const AVATAR_EXCLUDE_SELECTOR = 'a[href*="/user/"], [class*="avatar" i], [data-e2e*="avatar" i]';
const PREVIEW_MIN_EDGE = 48;
const PREVIEW_ID = "dy-comment-image-preview";
const PREVIEW_MAX_EDGE = 420;
const PREVIEW_FALLBACK_EDGE = 48;

function isCommentPreviewImage(img: HTMLImageElement): boolean {
  if (!img.closest(COMMENT_ITEM_SELECTOR)) return false;
  if (img.closest(AVATAR_EXCLUDE_SELECTOR)) return false;
  const rect = img.getBoundingClientRect();
  return Math.max(rect.width || img.width || 0, rect.height || img.height || 0) >= PREVIEW_MIN_EDGE;
}

interface PreviewInstance {
  container: HTMLDivElement;
  image: HTMLImageElement;
  styleEl: HTMLStyleElement;
  activeTarget: HTMLImageElement | null;
}

function calculatePreviewSize(width: number, height: number, scale: number) {
  const safeScale = Math.min(5, Math.max(1.5, Number.isFinite(scale) ? scale : 3));
  const safeWidth = Number.isFinite(width) && width > 0 ? width : PREVIEW_FALLBACK_EDGE;
  const safeHeight = Number.isFinite(height) && height > 0 ? height : safeWidth;
  const scaledWidth = Math.max(1, safeWidth * safeScale);
  const scaledHeight = Math.max(1, safeHeight * safeScale);
  const fitRatio = Math.min(1, PREVIEW_MAX_EDGE / scaledWidth, PREVIEW_MAX_EDGE / scaledHeight);

  return {
    width: Math.max(1, Math.round(scaledWidth * fitRatio)),
    height: Math.max(1, Math.round(scaledHeight * fitRatio)),
  };
}

export const DouYinCommentImagePreview = {
  init() {
    Panel.execMenuOnce("dy-comment-image-preview-enable", () => {
      return this.enablePreview();
    });
  },
  enablePreview() {
    log.info(`启用评论区图片悬停放大预览`);
    let preview: PreviewInstance | null = null;
    let trackingMove = false;

    const ensurePreview = (): PreviewInstance => {
      if (preview) return preview;
      const styleEl = addStyle(/*css*/ `
        #${PREVIEW_ID} {
          position: fixed;
          left: 0;
          top: 0;
          z-index: 2147483647;
          pointer-events: none;
          padding: 8px;
          border-radius: 14px;
          background: rgba(15, 23, 42, 0.92);
          box-shadow: 0 20px 48px rgba(15, 23, 42, 0.45);
        }
        #${PREVIEW_ID}[hidden] {
          display: none !important;
        }
        #${PREVIEW_ID} img {
          display: block;
          width: auto;
          height: auto;
          max-width: ${PREVIEW_MAX_EDGE}px;
          max-height: ${PREVIEW_MAX_EDGE}px;
          object-fit: contain;
          border-radius: 10px;
        }
      `);
      const container = document.createElement("div");
      container.id = PREVIEW_ID;
      container.hidden = true;
      const image = document.createElement("img");
      image.alt = "评论图片预览";
      container.appendChild(image);
      document.body.appendChild(container);
      preview = { container, image, styleEl, activeTarget: null };
      return preview;
    };

    const updatePosition = (inst: PreviewInstance, event: MouseEvent) => {
      const gap = 18;
      let left = event.clientX + gap;
      let top = event.clientY + gap;
      const rect = inst.container.getBoundingClientRect();
      const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
      const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
      left = Math.min(maxLeft, Math.max(8, left));
      top = Math.min(maxTop, Math.max(8, top));
      inst.container.style.left = `${left}px`;
      inst.container.style.top = `${top}px`;
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!preview || !preview.activeTarget) {
        stopPreview();
        return;
      }
      updatePosition(preview, event);
    };

    const stopPreview = () => {
      if (trackingMove) {
        document.removeEventListener("mousemove", handleMouseMove, true);
        trackingMove = false;
      }
      if (!preview || !preview.activeTarget) return;
      preview.activeTarget = null;
      preview.image.removeAttribute("src");
      preview.image.style.width = "";
      preview.image.style.height = "";
      preview.container.hidden = true;
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || target.tagName !== "IMG") return;
      const img = target as HTMLImageElement;
      if (!isCommentPreviewImage(img)) return;

      const source = img.currentSrc || img.src;
      if (!source) return;

      const inst = ensurePreview();
      const scalePercent = Number(Panel.getValue<number>("dy-comment-image-preview-scale", 300)) || 300;
      const scale = scalePercent / 100;

      inst.activeTarget = img;
      inst.image.src = source;
      inst.image.alt = img.alt || "评论图片预览";
      const initialSize = calculatePreviewSize(img.naturalWidth || img.width, img.naturalHeight || img.height, scale);
      inst.image.style.width = `${initialSize.width}px`;
      inst.image.style.height = `${initialSize.height}px`;
      inst.image.onload = () => {
        if (inst.activeTarget !== img) return;
        const exactSize = calculatePreviewSize(inst.image.naturalWidth, inst.image.naturalHeight, scale);
        inst.image.style.width = `${exactSize.width}px`;
        inst.image.style.height = `${exactSize.height}px`;
      };
      inst.container.hidden = false;
      updatePosition(inst, event);
      if (!trackingMove) {
        document.addEventListener("mousemove", handleMouseMove, true);
        trackingMove = true;
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      if (preview && preview.activeTarget && event.target === preview.activeTarget) {
        stopPreview();
      }
    };

    document.addEventListener("mouseover", handleMouseOver, true);
    document.addEventListener("mouseout", handleMouseOut, true);
    window.addEventListener("scroll", stopPreview, true);
    window.addEventListener("blur", stopPreview);

    return () => {
      stopPreview();
      document.removeEventListener("mouseover", handleMouseOver, true);
      document.removeEventListener("mouseout", handleMouseOut, true);
      window.removeEventListener("scroll", stopPreview, true);
      window.removeEventListener("blur", stopPreview);
      if (preview) {
        preview.container.remove();
        preview.styleEl.remove();
        preview = null;
      }
    };
  },
};
