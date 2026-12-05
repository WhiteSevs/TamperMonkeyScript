import { $$, addStyle, DOMUtils, httpx, log, pops, utils } from "@/env";
import { DouYinRouter } from "@/router/DouYinRouter";
import { DouYinUtils } from "@/utils/DouYinUtils";
import { Panel } from "@components/setting/panel";
import type { ReactFiberNode } from "@whitesev/utils/dist/types/src/types/React.js";
import Qmsg from "qmsg";
import { GM_download } from "ViteGM";
import musicCSS from "./css/music.css?raw";

/**
 * 用户收藏-音乐卡片中的播放地址结构
 */
export interface DouYinCollectMusicPlayUrl {
  urlList?: string[];
  url_list?: string[];
  uri?: string;
}

/**
 * 用户收藏-音乐卡片的 React musicInfo 结构
 */
export interface DouYinCollectMusicInfo {
  id?: number | string;
  idStr?: string;
  mid?: string;
  author?: string;
  ownerNickname?: string;
  title?: string;
  musicName?: string;
  album?: string;
  duration?: number;
  canNotPlay?: boolean;
  playUrl?: DouYinCollectMusicPlayUrl;
}

/**
 * 解析后的音乐下载信息
 */
export interface DouYinCollectMusicDownloadInfo {
  id: string;
  author: string;
  title: string;
  album: string;
  duration: number;
  url: string;
  backUrl: string[];
  urlList: string[];
}

const DEFAULT_MUSIC_FILENAME_TEMPLATE = "{author}-{title}-{duration}-{downloadTime}";

const CONTENT_TYPE_EXT_MAP: Record<string, string> = {
  "audio/mp4": "m4a",
  "audio/x-m4a": "m4a",
  "video/mp4": "m4a",
  "audio/mpeg": "mp3",
  "audio/mp3": "mp3",
  "audio/aac": "aac",
  "audio/ogg": "ogg",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/flac": "flac",
};

const escapeHtml = (value: string): string => {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
};

export const DouYinUserMusic = {
  $data: {
    formatCache: new Map<string, string>(),
  },
  /**
   * 初始化用户收藏音乐下载功能
   */
  init() {
    log.info("初始化用户收藏音乐下载功能");
    const $style = addStyle(musicCSS);
    const lockFn = new utils.LockFunction(() => {
      if (!DouYinRouter.isUser()) {
        return;
      }
      $$<HTMLElement>(".collect-music-player:not(:has(> .gm-user-music-download-btn))").forEach(($card) => {
        const $btn = this.createDownloadButton($card);
        $card.appendChild($btn);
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
      $style,
      () => {
        observer.disconnect();
        DOMUtils.remove(".gm-user-music-download-btn");
      },
    ];
  },
  /**
   * 创建卡片右上角下载按钮
   */
  createDownloadButton($card: HTMLElement) {
    const $btn = DOMUtils.createElement("div", {
      className: "gm-user-music-download-btn",
      title: "左键直接下载音频，右键查看解析详情",
      innerHTML: /*html*/ `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="1em" height="1em" aria-hidden="true">
          <path fill="currentColor" d="M28,22v6H4v-6H2v8h28V22H28z M17,19.33L17,5h-2v14.33L11.59,15.91l-1.41,1.41l6,6 l6-6l-1.41-1.41L17,19.33z"/>
        </svg>
      `,
    });
    DOMUtils.on($btn, "click", (event) => {
      DOMUtils.preventEvent(event);
      void this.handleDownload($card, $btn, false);
    });
    DOMUtils.on($btn, "contextmenu", (event) => {
      DOMUtils.preventEvent(event);
      void this.handleDownload($card, $btn, true);
    });
    return $btn;
  },
  /**
   * 从音乐卡片 DOM 对应的 React Fiber 中读取音乐信息
   */
  getMusicInfo($card: HTMLElement): DouYinCollectMusicInfo | null {
    const reactFiber = utils.getReactInstance($card)?.reactFiber;
    if (!reactFiber) {
      return null;
    }
    let depth = 0;
    const maxDepth = 15;
    const musicInfo = utils.queryProperty<ReactFiberNode, DouYinCollectMusicInfo | null>(reactFiber, (target) => {
      const props = target?.memoizedProps as
        | {
            musicInfo?: DouYinCollectMusicInfo;
            itemInfo?: DouYinCollectMusicInfo;
          }
        | undefined;
      if (props && typeof props === "object") {
        const candidate = props.musicInfo || props.itemInfo;
        if (
          candidate &&
          typeof candidate === "object" &&
          (candidate.playUrl != null || candidate.mid != null || candidate.title != null)
        ) {
          return {
            isFind: true,
            data: candidate,
          };
        }
      }
      depth += 1;
      if (depth < maxDepth && typeof target?.return === "object" && target.return != null) {
        return {
          isFind: false,
          data: target.return,
        };
      }
      return {
        isFind: false,
        data: null,
      };
    });
    return musicInfo || null;
  },
  /**
   * 解析音乐下载信息与去重后的候选地址列表
   */
  parseMusicDownloadInfo(musicInfo: DouYinCollectMusicInfo): DouYinCollectMusicDownloadInfo {
    const playUrl = musicInfo.playUrl;
    const rawUrlList: string[] = [];
    if (Array.isArray(playUrl?.urlList)) {
      rawUrlList.push(...playUrl.urlList);
    }
    if (Array.isArray(playUrl?.url_list)) {
      rawUrlList.push(...playUrl.url_list);
    }
    if (typeof playUrl?.uri === "string" && /^(https?:)?\/\//i.test(playUrl.uri.trim())) {
      rawUrlList.push(playUrl.uri);
    }
    const normalizedSet = new Set<string>();
    for (const rawUrl of rawUrlList) {
      if (typeof rawUrl !== "string") continue;
      let url = rawUrl.trim();
      if (!url) continue;
      if (url.startsWith("//")) {
        url = `https:${url}`;
      }
      if (/^https?:\/\//i.test(url)) {
        normalizedSet.add(url);
      }
    }
    const urlList = Array.from(normalizedSet);
    const id = String(musicInfo.idStr || musicInfo.mid || musicInfo.id || "");
    const author = musicInfo.author || musicInfo.ownerNickname || "未知作者";
    const title = musicInfo.title || musicInfo.musicName || "未知音乐";
    const album = musicInfo.album || "";
    const duration =
      typeof musicInfo.duration === "number" && !Number.isNaN(musicInfo.duration) ? musicInfo.duration : 0;

    return {
      id,
      author,
      title,
      album,
      duration,
      url: urlList[0] || "",
      backUrl: urlList.slice(1),
      urlList,
    };
  },
  /**
   * 推断音频文件扩展名，优先从 URL 路径匹配，无扩展名时通过 HEAD 请求 Content-Type 判断
   */
  async resolveAudioFormat(url: string, cacheKey?: string): Promise<string> {
    try {
      const parsedUrl = new URL(url);
      const extMatch = parsedUrl.pathname.match(/\.(mp3|m4a|aac|wav|flac|ogg|opus)$/i);
      if (extMatch) {
        return extMatch[1].toLowerCase();
      }
    } catch {
      // URL 解析失败时回退到请求头探测
    }
    const key = cacheKey || url;
    const cachedFormat = this.$data.formatCache.get(key);
    if (cachedFormat) {
      return cachedFormat;
    }
    let format = "mp3";
    try {
      const response = await httpx.head(url, {
        fetch: true,
        allowInterceptConfig: false,
        timeout: 5000,
      });
      if (response.status) {
        let contentType = response.data.responseFetchHeaders?.get("content-type") || "";
        if (!contentType && typeof response.data.responseHeaders === "string") {
          const headerMatch = response.data.responseHeaders.match(/^content-type:\s*([^\r\n;]+)/im);
          if (headerMatch) {
            contentType = headerMatch[1];
          }
        }
        const normalizedMime = contentType.split(";")[0].trim().toLowerCase();
        if (normalizedMime && CONTENT_TYPE_EXT_MAP[normalizedMime]) {
          format = CONTENT_TYPE_EXT_MAP[normalizedMime];
        }
      }
    } catch (error) {
      log.error("探测音频格式失败，回退默认格式 mp3", error);
    }
    this.$data.formatCache.set(key, format);
    return format;
  },
  /**
   * 生成过滤非法字符后的完整下载文件名
   */
  buildFileName(info: DouYinCollectMusicDownloadInfo, format: string): string {
    const configuredTemplate = Panel.getValue<string>("dy-video-parseVideoMusic-downloadFileName");
    let fileNameTemplate =
      typeof configuredTemplate === "string" && utils.isNotNull(configuredTemplate)
        ? configuredTemplate
        : DEFAULT_MUSIC_FILENAME_TEMPLATE;

    const replaceMap: Record<string, string | number> = {
      album: info.album,
      author: info.author,
      title: info.title,
      duration: info.duration,
      downloadTime: utils.formatTime(void 0, "yyyy-MM-dd_HH:mm:ss"),
    };
    for (const key in replaceMap) {
      if (!Reflect.has(replaceMap, key)) continue;
      const value = replaceMap[key];
      if (value == null) continue;
      fileNameTemplate = fileNameTemplate.replace(`{${key}}`, value.toString());
    }
    // 转换不符合 Windows / 通用文件系统的字符
    fileNameTemplate = fileNameTemplate.replaceAll(
      /[:?"*<>|~/\\\u{1}-\u{1f}\u{7f}\u{80}-\u{9f}\p{Cf}\p{Cn}]|^[.\u{0}\p{Zl}\p{Zp}\p{Zs}]|[.\u{0}\p{Zl}\p{Zp}\p{Zs}]$|^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?=\.|$)/giu,
      "_"
    );
    if (!fileNameTemplate.trim()) {
      fileNameTemplate = `music_${info.id || Date.now()}`;
    }
    return `${fileNameTemplate}.${format}`;
  },
  /**
   * 检查下载重命名设置并按候选 URL 列表下载音频（主地址失败自动回退备用地址）
   */
  downloadByUrlList(urlList: string[], fileName: string) {
    if (!urlList.length) {
      Qmsg.error("未找到可用的音频下载地址");
      return;
    }
    let targetFileName = fileName;
    const popupDownloadRenameFileName = Panel.getValue<boolean>("dy-video-popupDownloadRenameFileName");
    if (popupDownloadRenameFileName) {
      const renameFileName = globalThis.prompt("请确认下载的文件名", targetFileName);
      if (typeof renameFileName === "string") {
        log.info(`重命名下载的文件名：${targetFileName} -> ${renameFileName}`);
        targetFileName = renameFileName;
      } else {
        log.info("取消下载");
        return;
      }
    }
    const isSupportGMDownload = (() => {
      try {
        return typeof GM_download === "function";
      } catch (error) {
        log.error(error);
        return false;
      }
    })();
    if (!isSupportGMDownload) {
      log.error("当前脚本环境不支持API 【GM_download】");
      window.open(urlList[0], "_blank");
      return;
    }

    let abortDownload: null | Function = null;
    let isSuccessDownload = false;
    let isManualAbort = false;
    let isDownloadEnd = false;
    const downloadingQmsg = Qmsg.loading("下载中...", {
      showClose: true,
      onClose() {
        if (!isSuccessDownload) {
          isManualAbort = true;
          if (typeof abortDownload === "function") {
            abortDownload();
          }
        }
      },
    });

    const startDownloadAt = (index: number) => {
      const url = urlList[index];
      isDownloadEnd = false;
      const result = GM_download({
        url: url,
        name: targetFileName,
        headers: {
          Referer: window.location.href,
        },
        onload() {
          isSuccessDownload = true;
          downloadingQmsg.close();
          Qmsg.success(`下载 ${targetFileName} 已完成`);
        },
        onprogress(details) {
          if (typeof details === "object" && "loaded" in details && "total" in details && !isDownloadEnd) {
            if (details.total > 0) {
              const progressNum = details.loaded / details.total;
              const formatProgressNum = (progressNum * 100).toFixed(2);
              downloadingQmsg.setText(`下载中...${formatProgressNum}%`);
              if (details.loaded === details.total) {
                isDownloadEnd = true;
              }
            }
          }
        },
        onerror(error) {
          if (!isManualAbort && index + 1 < urlList.length) {
            log.warn(`下载地址失败，尝试备用地址 (${index + 2}/${urlList.length})`, error);
            downloadingQmsg.setText(`尝试备用地址 (${index + 2}/${urlList.length})...`);
            startDownloadAt(index + 1);
            return;
          }
          downloadingQmsg.close();
          log.error("下载失败error👉", error);
          if (typeof error === "object" && error != null && "error" in error && error["error"]) {
            Qmsg.error(`下载 ${targetFileName} 失败或已取消 原因：${error["error"]}`, {
              timeout: 6000,
            });
          } else {
            Qmsg.error(`下载 ${targetFileName} 失败或已取消`);
          }
        },
        ontimeout() {
          if (!isManualAbort && index + 1 < urlList.length) {
            log.warn(`下载超时，尝试备用地址 (${index + 2}/${urlList.length})`);
            downloadingQmsg.setText(`下载超时，尝试备用地址 (${index + 2}/${urlList.length})...`);
            startDownloadAt(index + 1);
            return;
          }
          downloadingQmsg.close();
          Qmsg.error(`下载 ${targetFileName} 请求超时`);
        },
      });
      if (typeof result === "object" && result != null && "abort" in result) {
        abortDownload = result.abort;
      }
    };

    startDownloadAt(0);
  },
  /**
   * 右键弹出音乐解析详情弹窗
   */
  showParseDialog(info: DouYinCollectMusicDownloadInfo, fileName: string, format: string) {
    const safeFileName = escapeHtml(fileName);
    const safeAuthor = escapeHtml(info.author);
    const safeTitle = escapeHtml(info.title);
    const safeAlbum = escapeHtml(info.album);
    const safeFormat = escapeHtml(format.toUpperCase());
    const safeUrl = escapeHtml(info.url);
    const safeDuration = escapeHtml(info.duration ? DouYinUtils.parseDuration(info.duration) : "未知时长");

    const showHTML = /*html*/ `
      <div class="dy-link-download-wrapper">
        <div class="dy-link-item">
          ${
            utils.isNotNull(info.album)
              ? /*html*/ `
          <div class="dy-link-item-name">
            <span>专辑：</span><span>${safeAlbum}</span>
          </div>`
              : ""
          }
          <div class="dy-link-item-name">
            <span>音乐人：</span>
            <span>${safeAuthor}</span>
          </div>
          <div class="dy-link-item-title">
            <span>音乐名称：</span>
            <span>${safeTitle}</span>
          </div>
          <div class="dy-link-item-title">
            <span>播放时长：</span>
            <span>${safeDuration}</span>
          </div>
          <div class="dy-link-item-title">
            <span>音频格式：</span>
            <span>${safeFormat}</span>
          </div>
          <div class="dy-link-item-download-uri">
            <span>下载地址：</span>
            <a href="${safeUrl}" data-format="${escapeHtml(format)}" data-file-name="${safeFileName}" download="${safeFileName}">${safeUrl}</a>
          </div>
          ${
            info.backUrl.length
              ? /*html*/ `
          <div class="dy-link-item-back-uri">
            <span>备用地址：</span>
            ${info.backUrl
              .map((url, index) => {
                const safeBackUrl = escapeHtml(url);
                return /*html*/ `<a href="${safeBackUrl}" data-format="${escapeHtml(format)}" data-file-name="${safeFileName}" download="${safeFileName}">地址${index + 1}</a>`;
              })
              .join("，")}
          </div>`
              : ""
          }
        </div>
      </div>
    `;

    const $dialog = pops.alert({
      title: {
        text: "音乐解析（收藏列表）",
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
      height: window.innerHeight > 420 ? "380px" : "70vh",
      drag: true,
      dragLimit: true,
      only: true,
      style: /*css*/ `
        .dy-link-download-wrapper{
          border: 1px solid #000000;
          border-radius: 5px;
          margin: 10px;
        }
        .dy-link-item > div{
          display: flex;
        }
        .dy-link-item > div > span:first-child{
          white-space: nowrap;
        }
        .dy-link-item,
        .dy-link-download-wrapper a{
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .dy-link-download-wrapper > div{
          margin: 10px;
        }
      `,
    });

    DOMUtils.on(
      $dialog.$pops,
      "click",
      "a",
      (evt, $click) => {
        DOMUtils.preventEvent(evt);
        const url = $click.getAttribute("href");
        const downloadFileName = $click.getAttribute("data-file-name") || fileName;
        if (!url) return;
        this.downloadByUrlList([url], downloadFileName);
      },
      {
        capture: true,
        overrideTarget: false,
      }
    );
  },
  /**
   * 处理下载按钮点击（左键直接下载 / 右键解析弹窗）
   */
  async handleDownload($card: HTMLElement, $btn: HTMLElement, openDialog: boolean) {
    const musicInfo = this.getMusicInfo($card);
    if (!musicInfo) {
      log.error("获取音乐卡片 React musicInfo 失败", $card);
      Qmsg.error("获取音乐信息失败");
      return;
    }
    const downloadInfo = this.parseMusicDownloadInfo(musicInfo);
    if (!downloadInfo.urlList.length) {
      log.error("音乐卡片未包含有效的 playUrl", musicInfo);
      Qmsg.error("未获取到音频下载地址");
      return;
    }
    $btn.setAttribute("data-loading", "true");
    let format = "mp3";
    try {
      format = await this.resolveAudioFormat(downloadInfo.url, downloadInfo.id || downloadInfo.url);
    } finally {
      $btn.removeAttribute("data-loading");
    }
    const fileName = this.buildFileName(downloadInfo, format);
    if (openDialog) {
      this.showParseDialog(downloadInfo, fileName, format);
    } else {
      this.downloadByUrlList(downloadInfo.urlList, fileName);
    }
  },
};
