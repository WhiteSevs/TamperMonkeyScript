// ==UserScript==
// @name         SearchEnginePlus
// @namespace    https://github.com/WhiteSevs/TamperMonkeyScript
// @version      2026.12.9
// @author       WhiteSevs
// @description  搜索页面优化，包含以下搜索引擎：百度搜索、谷歌、Bing
// @license      GPL-3.0-only
// @icon         data:image/png;base64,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
// @supportURL   https://github.com/WhiteSevs/TamperMonkeyScript/issues
// @match        *://ipv6.baidu.com/*
// @match        *://www.baidu.com/*
// @match        *://www1.baidu.com/*
// @match        *://m.baidu.com/*
// @match        *://*.google.com/**
// @match        *://*.google.com.hk/*
// @match        *://s.cn.bing.net/**
// @match        *://www.bing.com/**
// @match        *://cn.bing.com/**
// @require      https://fastly.jsdelivr.net/gh/WhiteSevs/TamperMonkeyScript@86be74b83fca4fa47521cded28377b35e1d7d2ac/lib/CoverUMD/index.js
// @require      https://fastly.jsdelivr.net/npm/@whitesev/utils@2.15.4/dist/index.umd.js
// @require      https://fastly.jsdelivr.net/npm/@whitesev/domutils@2.0.12/dist/index.umd.js
// @require      https://fastly.jsdelivr.net/npm/@whitesev/pops@4.2.11/dist/index.umd.js
// @require      https://fastly.jsdelivr.net/npm/qmsg@1.7.4/dist/index.umd.js
// @connect      *
// @connect      baidu.com
// @connect      www.baidu.com
// @connect      cn.bing.com
// @connect      www.bing.com
// @connect      haoma.baidu.com
// @grant        GM_addValueChangeListener
// @grant        GM_deleteValue
// @grant        GM_getResourceText
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_listValues
// @grant        GM_registerMenuCommand
// @grant        GM_removeValueChangeListener
// @grant        GM_setValue
// @grant        GM_setValues
// @grant        GM_unregisterMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @grant        window.onurlchange
// @run-at       document-start
// ==/UserScript==

(function (_whitesev_domutils, _whitesev_pops, _whitesev_utils, qmsg) {
  "use strict";
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __copyProps = (to, from, except, desc) => {
    if ((from && typeof from === "object") || typeof from === "function")
      for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
        key = keys[i];
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, {
            get: ((k) => from[k]).bind(null, key),
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable,
          });
      }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (
    (target = mod != null ? __create(__getProtoOf(mod)) : {}),
    __copyProps(
      isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default")
        ? __defProp(target, "default", {
            value: mod,
            enumerable: true,
          })
        : target,
      mod
    )
  );
  _whitesev_domutils = __toESM(_whitesev_domutils);
  _whitesev_pops = __toESM(_whitesev_pops);
  _whitesev_utils = __toESM(_whitesev_utils);
  qmsg = __toESM(qmsg);
  var _GM_addValueChangeListener = (() =>
    typeof GM_addValueChangeListener != "undefined" ? GM_addValueChangeListener : void 0)();
  var _GM_deleteValue = (() => (typeof GM_deleteValue != "undefined" ? GM_deleteValue : void 0))();
  var _GM_getResourceText = (() => (typeof GM_getResourceText != "undefined" ? GM_getResourceText : void 0))();
  var _GM_getValue = (() => (typeof GM_getValue != "undefined" ? GM_getValue : void 0))();
  var _GM_info = (() => (typeof GM_info != "undefined" ? GM_info : void 0))();
  var _GM_listValues = (() => (typeof GM_listValues != "undefined" ? GM_listValues : void 0))();
  var _GM_registerMenuCommand = (() =>
    typeof GM_registerMenuCommand != "undefined" ? GM_registerMenuCommand : void 0)();
  var _GM_removeValueChangeListener = (() =>
    typeof GM_removeValueChangeListener != "undefined" ? GM_removeValueChangeListener : void 0)();
  var _GM_setValue = (() => (typeof GM_setValue != "undefined" ? GM_setValue : void 0))();
  var _GM_setValues = (() => (typeof GM_setValues != "undefined" ? GM_setValues : void 0))();
  var _GM_unregisterMenuCommand = (() =>
    typeof GM_unregisterMenuCommand != "undefined" ? GM_unregisterMenuCommand : void 0)();
  var _GM_xmlhttpRequest = (() => (typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0))();
  var _unsafeWindow = (() => (typeof unsafeWindow != "undefined" ? unsafeWindow : void 0))();
  var _monkeyWindow = (() => window)();
  var CommonUtil = {
    waitRemove(...args) {
      args.forEach((selector) => {
        if (typeof selector !== "string") return;
        _whitesev_domutils.default.waitNodeList(selector).then((nodeList) => {
          nodeList.forEach(($el) => $el.remove());
        });
      });
    },
    createBlockCSSNode(...args) {
      let selectorList = [];
      if (args.length === 0) return;
      if (args.length === 1 && typeof args[0] === "string" && args[0].trim() === "") return;
      args.forEach((selector) => {
        if (Array.isArray(selector)) selectorList = selectorList.concat(selector);
        else selectorList.push(selector);
      });
      return _whitesev_domutils.default.createElement("style", {
        type: "text/css",
        innerHTML: `${selectorList.join(",\n")}{display: none !important;}`,
      });
    },
    addBlockCSS(...args) {
      let selectorList = [];
      if (args.length === 0) return;
      if (args.length === 1 && typeof args[0] === "string" && args[0].trim() === "") return;
      args.forEach((selector) => {
        if (Array.isArray(selector)) selectorList = selectorList.concat(selector);
        else selectorList.push(selector);
      });
      selectorList = selectorList.map((it) => it.trim()).filter((it) => it !== "");
      if (selectorList.length) return addStyle(`${selectorList.join(",\n")}{display: none !important;}`);
    },
    addBlockCSSWithEnd(...args) {
      const $css = CommonUtil.addBlockCSS(...args);
      if ($css) document.documentElement.appendChild($css);
      return $css;
    },
    setGMResourceCSS(resourceMapData) {
      const cssText = typeof _GM_getResourceText === "function" ? _GM_getResourceText(resourceMapData.keyName) : null;
      if (typeof cssText === "string" && cssText) return addStyle(cssText);
      else return CommonUtil.loadStyleLink(resourceMapData.url);
    },
    async loadStyleLink(url) {
      let $link = document.createElement("link");
      $link.rel = "stylesheet";
      $link.type = "text/css";
      $link.href = url;
      return new Promise((resolve) => {
        _whitesev_domutils.default.onReady(() => {
          document.head.appendChild($link);
          resolve($link);
        });
      });
    },
    async loadScript(url) {
      let $script = document.createElement("script");
      $script.src = url;
      return new Promise((resolve) => {
        $script.onload = () => {
          resolve(null);
        };
        (document.head || document.documentElement).appendChild($script);
      });
    },
    fixUrl(url) {
      url = url.trim();
      if (url.startsWith("data:")) return url;
      if (url.match(/^http(s|):\/\//i)) return url;
      else if (url.startsWith("//")) {
        if (url.startsWith("///")) {
        } else url = window.location.protocol + url;
        return url;
      } else {
        if (!url.startsWith("/")) url += "/";
        url = window.location.origin + url;
        return url;
      }
    },
    fixHttps(url) {
      if (url.startsWith("https://")) return url;
      if (!url.startsWith("http://")) return url;
      try {
        let urlInstance = new URL(url);
        urlInstance.protocol = "https:";
        return urlInstance.toString();
      } catch {
        return url;
      }
    },
    lockScroll(...args) {
      let $hidden = document.createElement("style");
      $hidden.innerHTML = `
			.pops-overflow-hidden-important {
				overflow: hidden !important;
			}
		`;
      let $elList = [document.documentElement, document.body].concat(...(args || []));
      $elList.forEach(($el) => {
        $el.classList.add("pops-overflow-hidden-important");
      });
      (document.head || document.documentElement).appendChild($hidden);
      return {
        recovery() {
          $elList.forEach(($el) => {
            $el.classList.remove("pops-overflow-hidden-important");
          });
          $hidden.remove();
        },
      };
    },
    async getClipboardText() {
      function readClipboardText(resolve) {
        navigator.clipboard
          .readText()
          .then((clipboardText) => {
            resolve(clipboardText);
          })
          .catch((error) => {
            log.error("读取剪贴板内容失败👉", error);
            resolve("");
          });
      }
      function requestPermissionsWithClipboard(resolve) {
        navigator.permissions
          .query({ name: "clipboard-read" })
          .then(() => {
            readClipboardText(resolve);
          })
          .catch((error) => {
            log.error("申请剪贴板权限失败，尝试直接读取👉", error.message ?? error.name ?? error.stack);
            readClipboardText(resolve);
          });
      }
      function checkClipboardApi() {
        if (typeof navigator?.clipboard?.readText !== "function") return false;
        if (typeof navigator?.permissions?.query !== "function") return false;
        return true;
      }
      return new Promise((resolve) => {
        if (!checkClipboardApi()) {
          resolve("");
          return;
        }
        if (document.hasFocus()) requestPermissionsWithClipboard(resolve);
        else
          window.addEventListener(
            "focus",
            () => {
              requestPermissionsWithClipboard(resolve);
            },
            { once: true }
          );
      });
    },
    escapeHtml(unsafe) {
      return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;")
        .replace(/©/g, "&copy;")
        .replace(/®/g, "&reg;")
        .replace(/™/g, "&trade;")
        .replace(/→/g, "&rarr;")
        .replace(/←/g, "&larr;")
        .replace(/↑/g, "&uarr;")
        .replace(/↓/g, "&darr;")
        .replace(/—/g, "&mdash;")
        .replace(/–/g, "&ndash;")
        .replace(/…/g, "&hellip;")
        .replace(/ /g, "&nbsp;")
        .replace(/\r\n/g, "<br>")
        .replace(/\r/g, "<br>")
        .replace(/\n/g, "<br>")
        .replace(/\t/g, "&nbsp;&nbsp;&nbsp;&nbsp;");
    },
    interval(fn, intervalTime, timeout = 5e3) {
      let timeId;
      let maxTimeout = timeout - intervalTime;
      let intervalTimeCount = intervalTime;
      let loop = async (isTimeout) => {
        const result = await fn(isTimeout);
        if ((typeof result === "boolean" && result) || isTimeout) {
          utils$1.workerClearTimeout(timeId);
          return;
        }
        intervalTimeCount += intervalTime;
        if (intervalTimeCount > maxTimeout) {
          loop(true);
          return;
        }
        timeId = utils$1.workerSetTimeout(() => {
          loop(false);
        }, intervalTime);
      };
      loop(false);
    },
    findParentNode($el, selector, parentSelector) {
      if (parentSelector) {
        let $parent = _whitesev_domutils.default.closest($el, parentSelector);
        if ($parent) return $parent.querySelector(selector);
      } else {
        if (_whitesev_domutils.default.matches($el, selector)) return $el;
        return _whitesev_domutils.default.closest($el, selector);
      }
    },
    toStr(data, space = 2) {
      if (typeof data === "string" || data == null) return data;
      const undefinedReplacedStr = `__undefined__placeholder__replaced__str__` + performance.now();
      return JSON.stringify(
        data,
        (key, value) => {
          return value === void 0 ? undefinedReplacedStr : value;
        },
        space
      ).replace(new RegExp(`"${undefinedReplacedStr}"`, "g"), "undefined");
    },
    isVerticalScreen() {
      return !globalThis.screen.orientation.type.includes("landscape");
    },
    isMobileDevice(size = 768) {
      if (this.isVerticalScreen()) return globalThis.innerWidth < size;
      else return globalThis.innerHeight < size;
    },
    isTopWindow() {
      const win = typeof _unsafeWindow === "object" && _unsafeWindow != null ? _unsafeWindow : window;
      return win.top === win.self;
    },
    formatVideoDuration(duration) {
      if (typeof duration !== "number") duration = parseInt(duration);
      if (isNaN(duration)) return duration.toString();
      const zeroPadding = function (num) {
        if (num < 10) return `0${num}`;
        else return num;
      };
      if (duration < 60) return `0:${zeroPadding(duration)}`;
      else if (duration >= 60 && duration < 3600) return `${Math.floor(duration / 60)}:${zeroPadding(duration % 60)}`;
      else {
        const hours = Math.floor(duration / 3600);
        const minutes = Math.floor(duration / 60) % 60;
        const seconds = duration % 60;
        return `${hours}:${zeroPadding(minutes)}:${zeroPadding(seconds)}`;
      }
    },
    formatTimeStamp(time, endTime) {
      if (typeof time === "number") {
        if (time < 0xe8d4a51000) {
          const padZeroLength = String(Date.now()).length - String(time).length;
          time = time * Math.pow(10, padZeroLength);
        }
      }
      let result = time;
      let oldTime = new Date(typeof time === "string" ? time.replace(/-/g, "/") : time);
      let timeDifference = new Date(endTime ?? Date.now()).getTime() - oldTime.getTime();
      let days = Math.floor(timeDifference / 864e5);
      if (days > 0) {
        if (days > 7) result = utils$1.formatTime(oldTime.getTime());
        else result = days + "天前";
      } else {
        let leave1 = timeDifference % 864e5;
        let hours = Math.floor(leave1 / 36e5);
        if (hours > 0) result = hours + "小时前";
        else {
          let leave2 = leave1 % 36e5;
          let minutes = Math.floor(leave2 / 6e4);
          if (minutes > 0) result = minutes + "分钟前";
          else {
            let leave3 = leave2 % 6e4;
            result = Math.round(leave3 / 1e3) + "秒前";
          }
        }
      }
      return result;
    },
  };
  var KEY = "GM_Panel";
  var ATTRIBUTE_INIT = "data-init";
  var ATTRIBUTE_KEY = "data-key";
  var ATTRIBUTE_DEFAULT_VALUE = "data-default-value";
  var ATTRIBUTE_INIT_MORE_VALUE = "data-init-more-value";
  var ATTRIBUTE_PLUGIN_SEARCH_CONFIG = "data-plugin-search-config";
  var PROPS_STORAGE_API = "data-storage-api";
  var PanelSizeUtil = {
    followBrowserSize: false,
    get width() {
      return PanelSizeUtil.followBrowserSize ? globalThis.outerWidth : globalThis.innerWidth;
    },
    get height() {
      return PanelSizeUtil.followBrowserSize ? globalThis.outerHeight : globalThis.innerHeight;
    },
  };
  var PanelUISize = {
    setting: {
      get width() {
        if (PanelSizeUtil.width < 550) return "88vw";
        else if (PanelSizeUtil.width < 700) return "550px";
        else return "700px";
      },
      get height() {
        if (PanelSizeUtil.height < 450) return "70vh";
        else if (PanelSizeUtil.height < 550) return "450px";
        else return "550px";
      },
    },
    settingMiddle: {
      get width() {
        return PanelSizeUtil.width < 350 ? "88vw" : "350px";
      },
      get height() {
        return PanelSizeUtil.height < 450 ? "88vh" : "450px";
      },
    },
    settingBig: {
      get width() {
        return PanelSizeUtil.width < 800 ? "92vw" : "800px";
      },
      get height() {
        return PanelSizeUtil.height < 600 ? "80vh" : "600px";
      },
    },
    info: {
      get width() {
        return PanelSizeUtil.width < 350 ? "88vw" : "350px";
      },
      get height() {
        return PanelSizeUtil.height < 250 ? "88vh" : "250px";
      },
    },
  };
  var PanelContent = {
    $data: {
      __contentConfig: null,
      get contentConfig() {
        if (this.__contentConfig == null) this.__contentConfig = new utils$1.Dictionary();
        return this.__contentConfig;
      },
      __defaultBottomContentConfig: [],
    },
    addContentConfig(configList) {
      const __configList = typeof configList === "function" ? configList : () => configList;
      const index = this.$data.contentConfig.keys().length;
      this.$data.contentConfig.set(index, __configList);
    },
    getAllContentConfig() {
      return this.$data.contentConfig
        .values()
        .map((it) => {
          return typeof it === "function" ? it() : it;
        })
        .flat();
    },
    getConfig(index = 0) {
      const __configList = (this.$data.contentConfig.get(index) ?? (() => []))();
      return Array.isArray(__configList) ? __configList : [__configList];
    },
    getDefaultBottomContentConfig(config) {
      if (this.$data.__defaultBottomContentConfig.length) return this.$data.__defaultBottomContentConfig;
      let isDoubleClick = false;
      let timer = void 0;
      const translateCallback = (text, translateMap) => {
        if (config && typeof config.translateCallback === "function")
          return config.translateCallback(text, translateMap);
        else {
          if (typeof translateMap === "object" && translateMap)
            for (const key in translateMap) text = text.replaceAll(`{{${key}}}`, translateMap[key]);
          return text;
        }
      };
      const exportToFile = (fileName, fileData) => {
        if (typeof fileData !== "string") fileData = CommonUtil.toStr(fileData);
        const blob = new Blob([fileData]);
        const blobUrl = globalThis.URL.createObjectURL(blob);
        domUtils
          .createElement("a", {
            href: blobUrl,
            download: fileName,
          })
          .click();
        utils$1.workerSetTimeout(() => {
          globalThis.URL.revokeObjectURL(blobUrl);
        }, 500);
      };
      const dbclick_callback = () => {
        const importConfig = (importEndCallBack) => {
          const $alert = __pops__.alert({
            title: {
              text: translateCallback("请选择导入方式"),
              position: "center",
            },
            content: {
              text: `
            <div class="btn-control" data-mode="local">${translateCallback("本地导入")}</div>
            <div class="btn-control" data-mode="network">${translateCallback("网络导入")}</div>
            <div class="btn-control" data-mode="clipboard">${translateCallback("剪贴板导入")}</div>`,
              html: true,
            },
            btn: {
              ok: { enable: false },
              close: {
                enable: true,
                callback(details) {
                  details.close();
                },
              },
            },
            drag: true,
            mask: { enable: true },
            width: PanelUISize.info.width,
            height: PanelUISize.info.height,
            style: `
          .pops{
            max-height: 90dvh;
          }
          .btn-control{
            display: inline-block;
            margin: 10px;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 5px;
            cursor: pointer;
          }
          .btn-control:hover{
            color: #409eff;
            border-color: #c6e2ff;
            background-color: #ecf5ff;
          }`,
          });
          const $local = $alert.$shadowRoot.querySelector(".btn-control[data-mode='local']");
          const $network = $alert.$shadowRoot.querySelector(".btn-control[data-mode='network']");
          const $clipboard = $alert.$shadowRoot.querySelector(".btn-control[data-mode='clipboard']");
          const updateConfigToStorage = async (data) => {
            if (confirm(translateCallback("是否清空脚本存储的配置？（如果点击取消按钮，则仅做配置覆盖处理）"))) {
              if (typeof _GM_listValues === "function") {
                if (typeof _GM_deleteValue === "function") {
                  _GM_listValues().forEach((key) => {
                    _GM_deleteValue(key);
                  });
                  qmsg.default.success(translateCallback("已清空脚本存储的配置"));
                } else qmsg.default.error(translateCallback("不支持GM_deleteValue函数，无法执行删除脚本配置"));
              } else qmsg.default.error(translateCallback("不支持GM_listValues函数，无法清空脚本存储的配置"));
            }
            if (typeof _GM_setValues === "function") _GM_setValues(data);
            else
              Object.keys(data).forEach((key) => {
                const value = data[key];
                _GM_setValue(key, value);
              });
            qmsg.default.success(translateCallback("配置导入完毕"));
            importEndCallBack?.();
          };
          const importFile = (configText) => {
            return new Promise(async (resolve) => {
              const data = utils$1.toJSON(configText);
              if (Object.keys(data).length === 0) qmsg.default.warning(translateCallback("解析为空配置，不导入"));
              else await updateConfigToStorage(data);
              resolve(true);
            });
          };
          domUtils.on($local, "click", (event) => {
            domUtils.preventEvent(event);
            $alert.close();
            const $input = domUtils.createElement("input", {
              type: "file",
              accept: ".json",
            });
            domUtils.on($input, ["propertychange", "input"], () => {
              if (!$input.files?.length) return;
              const uploadFile = $input.files[0];
              const fileReader = new FileReader();
              fileReader.onload = () => {
                importFile(fileReader.result);
              };
              fileReader.readAsText(uploadFile, "UTF-8");
            });
            $input.click();
          });
          domUtils.on($network, "click", (event) => {
            domUtils.preventEvent(event);
            $alert.close();
            const $prompt = __pops__.prompt({
              title: {
                text: translateCallback("网络导入"),
                position: "center",
              },
              content: {
                text: "",
                placeholder: translateCallback("请填写URL"),
                focus: true,
              },
              btn: {
                close: {
                  enable: true,
                  callback(details) {
                    details.close();
                  },
                },
                ok: {
                  text: translateCallback("导入"),
                  callback: async (details) => {
                    const url = details.text;
                    if (utils$1.isNull(url)) {
                      qmsg.default.error(translateCallback("请填入完整的url"));
                      return;
                    }
                    const $loading = qmsg.default.loading(translateCallback("正在获取配置..."));
                    const response = await httpx.get(url, { allowInterceptConfig: false });
                    $loading.close();
                    if (!response.status) {
                      log.error(response);
                      qmsg.default.error(translateCallback("获取配置失败"), { consoleLogContent: true });
                      return;
                    }
                    if (!(await importFile(response.data.responseText))) return;
                    details.close();
                  },
                },
                cancel: { enable: false },
              },
              drag: true,
              mask: { enable: true },
              width: PanelUISize.info.width,
              height: "auto",
              style: `
            .pops{
              max-height: 90dvh;
            }
            `,
            });
            const $promptInput = $prompt.$shadowRoot.querySelector("input");
            const $promptOk = $prompt.$shadowRoot.querySelector(".pops-prompt-btn-ok");
            domUtils.on($promptInput, ["input", "propertychange"], () => {
              if (domUtils.val($promptInput) === "") domUtils.attr($promptOk, "disabled", "true");
              else domUtils.removeAttr($promptOk, "disabled");
            });
            domUtils.onKeyboard($promptInput, "keydown", (keyName, keyValue, otherCodeList) => {
              if (keyName === "Enter" && otherCodeList.length === 0) {
                if (domUtils.val($promptInput) !== "") domUtils.emit($promptOk, "click");
              }
            });
            domUtils.emit($promptInput, "input");
          });
          domUtils.on($clipboard, "click", async (event) => {
            domUtils.preventEvent(event);
            $alert.close();
            let clipboardText = await CommonUtil.getClipboardText();
            if (clipboardText.trim() === "") {
              qmsg.default.warning(translateCallback("获取到的剪贴板内容为空"));
              return;
            }
            if (!(await importFile(clipboardText))) return;
          });
        };
        const exportConfig = (
          fileName = `${SCRIPT_NAME}_panel-setting-${utils$1.formatTime(Date.now(), "yyyy_MM_dd_HH_mm_ss")}.json`,
          fileData
        ) => {
          const $alert = __pops__.alert({
            title: {
              text: translateCallback("请选择导出方式"),
              position: "center",
            },
            content: {
              text: `
            <div class="btn-control" data-mode="export-to-file">${translateCallback("导出至文件")}</div>
            <div class="btn-control" data-mode="export-to-clipboard">${translateCallback("导出至剪贴板")}</div>
            `,
              html: true,
            },
            btn: {
              ok: { enable: false },
              close: {
                enable: true,
                callback(details) {
                  details.close();
                },
              },
            },
            drag: true,
            mask: { enable: true },
            width: PanelUISize.info.width,
            height: PanelUISize.info.height,
            style: `
          .pops{
            max-height: 90dvh;
          }
          .btn-control{
            display: inline-block;
            margin: 10px;
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 5px;
            cursor: pointer;
          }
          .btn-control:hover{
            color: #409eff;
            border-color: #c6e2ff;
            background-color: #ecf5ff;
          }`,
          });
          const $exportToFile = $alert.$shadowRoot.querySelector(".btn-control[data-mode='export-to-file']");
          const $exportToClipboard = $alert.$shadowRoot.querySelector(".btn-control[data-mode='export-to-clipboard']");
          domUtils.on($exportToFile, "click", (event) => {
            domUtils.preventEvent(event);
            try {
              exportToFile(fileName, fileData);
              $alert.close();
            } catch (error) {
              qmsg.default.error(error.toString(), { consoleLogContent: true });
            }
          });
          domUtils.on($exportToClipboard, "click", async () => {
            if (await utils$1.copy(fileData)) {
              qmsg.default.success(translateCallback("复制成功"));
              $alert.close();
            } else qmsg.default.error(translateCallback("复制失败"));
          });
        };
        const $textarea = __pops__
          .confirm({
            title: {
              text: translateCallback("配置"),
              position: "center",
            },
            content: {
              text: `<textarea name="config-value" id="config" readonly></textarea>`,
              html: true,
            },
            btn: {
              ok: {
                enable: true,
                type: "primary",
                text: translateCallback("导入"),
                callback() {
                  importConfig();
                },
              },
              cancel: {
                enable: true,
                text: translateCallback("导出"),
                callback() {
                  exportConfig(void 0, configDataStr);
                },
              },
            },
            width: PanelSizeUtil.width < 450 ? "90vw" : "450px",
            height: "auto",
            style: `
          .pops{
            max-height: 90dvh;
          }
          .pops-content textarea {
            --textarea-bd-color: #dcdfe6;
            display: inline-block;
            resize: vertical;
            padding: 5px 15px;
            margin: 0;
            line-height: normal;
            box-sizing: border-box;
            color: #606266;
            border: 0;
            border-radius: 0;
            outline: none;
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
            background: none;
            width: 100%;
            height: 100%;
            appearance: none;
            resize: none;
          }
          .pops-content textarea{
            height: 500px;
          }
          .pops-content textarea:focus {
            --textarea-bd-color: #3677f0;
          }
          .pops-content textarea:hover {
            --textarea-bd-color: #c0c4cc;
          }
        `,
          })
          .$shadowRoot.querySelector("textarea");
        const configData = {};
        if (typeof _GM_listValues === "function")
          _GM_listValues().forEach((key) => {
            const value = _GM_getValue(key);
            Reflect.set(configData, key, value);
          });
        else {
          qmsg.default.warning(translateCallback("不支持函数GM_listValues，仅导出菜单配置"));
          const panelLocalValue = _GM_getValue(KEY);
          Reflect.set(configData, KEY, panelLocalValue);
        }
        const configDataStr = CommonUtil.toStr(configData);
        $textarea.value = configDataStr;
      };
      const click_callback = () => {
        let supportURL = _GM_info?.script?.supportURL || _GM_info?.script?.namespace;
        if (typeof supportURL === "string" && utils$1.isNotNull(supportURL)) window.open(supportURL, "_blank");
      };
      return [
        {
          id: "script-version",
          title: translateCallback(`版本：{{version}}`, {
            version: _GM_info?.script?.version || translateCallback("未知"),
          }),
          isBottom: true,
          views: [],
          clickFirstCallback() {
            return false;
          },
          afterRender(config) {
            new AnyTouch(config.$asideLiElement).on("tap", function () {
              clearTimeout(timer);
              timer = void 0;
              if (isDoubleClick) {
                isDoubleClick = false;
                dbclick_callback();
              } else {
                timer = setTimeout(() => {
                  isDoubleClick = false;
                  click_callback();
                }, 200);
                isDoubleClick = true;
              }
            });
          },
        },
      ];
    },
    setDefaultBottomContentConfig(config) {
      this.$data.__defaultBottomContentConfig = config;
    },
  };
  var PanelMenu = {
    $data: {
      __menuOption: [
        {
          key: "show_pops_panel_setting",
          text: "⚙ 设置",
          autoReload: false,
          isStoreValue: false,
          showText(text) {
            return text;
          },
          callback: () => {
            Panel.showPanel(PanelContent.getConfig(0));
          },
        },
      ],
      get menuOption() {
        return this.__menuOption;
      },
    },
    init() {
      this.initExtensionsMenu();
    },
    initExtensionsMenu() {
      if (!CommonUtil.isTopWindow()) return;
      MenuRegister.add(this.$data.menuOption);
    },
    addMenuOption(option) {
      if (!Array.isArray(option)) option = [option];
      this.$data.menuOption.push(...option);
    },
    updateMenuOption(option) {
      if (!Array.isArray(option)) option = [option];
      option.forEach((optionItem) => {
        let findIndex = this.$data.menuOption.findIndex((it) => {
          return it.key === optionItem.key;
        });
        if (findIndex !== -1) this.$data.menuOption[findIndex] = optionItem;
      });
    },
    getMenuOption(index = 0) {
      return this.$data.menuOption[index];
    },
    deleteMenuOption(index = 0) {
      this.$data.menuOption.splice(index, 1);
    },
  };
  var PanelMenuResultsHandler = class {
    data = {
      storeNodeList: [],
      destoryFnList: [],
    };
    option = {};
    constructor(option) {
      this.option = option;
    }
    handlerResult(enableValue, args) {
      const dynamicMenuStoreNodeList = [];
      const dynamicDestoryFnList = [];
      let resultValueList = [];
      if (Array.isArray(args)) resultValueList = resultValueList.concat(args);
      else {
        const handleArgs = (obj) => {
          if (typeof obj === "object" && obj != null) {
            if (obj instanceof Element) resultValueList.push(obj);
            else if (Array.isArray(obj)) handleArgs(obj);
            else {
              const { $css, destory } = obj;
              if ($css != null) {
                if (Array.isArray($css)) resultValueList = resultValueList.concat($css);
                else if ($css instanceof Element) resultValueList.push($css);
              }
              if (typeof destory === "function") resultValueList.push(destory);
            }
          } else resultValueList.push(obj);
        };
        handleArgs(args);
      }
      const handleResult = (it) => {
        if (it == null) return;
        if (it instanceof Element) {
          dynamicMenuStoreNodeList.push(it);
          return;
        }
        if (typeof it === "function") {
          dynamicDestoryFnList.push(it);
          return;
        }
      };
      for (const it of resultValueList) {
        const flag = handleResult(it);
        if (typeof flag === "boolean" && !flag) break;
        if (Array.isArray(it))
          for (const it2 of it) {
            const flag2 = handleResult(it2);
            if (typeof flag2 === "boolean" && !flag2) break;
          }
      }
      this.clearStoreNodeList();
      this.execDestoryFnAndClear();
      if (enableValue) {
        this.data.storeNodeList = this.data.storeNodeList.concat(dynamicMenuStoreNodeList);
        this.data.destoryFnList = this.data.destoryFnList.concat(dynamicDestoryFnList);
      }
    }
    getEnableStatus(key) {
      const value = this.option.getValue(key);
      return Boolean(value);
    }
    clearStoreNodeList = () => {
      for (let index = this.data.storeNodeList.length - 1; index >= 0; index--) {
        this.data.storeNodeList[index]?.remove();
        this.data.storeNodeList.splice(index, 1);
      }
    };
    execDestoryFnAndClear = () => {
      for (let index = this.data.destoryFnList.length - 1; index >= 0; index--) {
        const destoryFnItem = this.data.destoryFnList[index];
        destoryFnItem();
        this.data.destoryFnList.splice(index, 1);
      }
    };
    checkMenuExec() {
      let flag = false;
      if (typeof this.option.checkExec === "function") flag = this.option.checkExec(this.option.keyList);
      else flag = this.option.keyList.every((key) => this.getEnableStatus(key));
      return flag;
    }
  };
  var StorageUtils = class {
    storageKey;
    listenerData;
    cacheData;
    callbacks = [];
    constructor(key) {
      if (typeof key === "string") {
        const trimKey = key.trim();
        if (trimKey == "") throw new Error("key can not be empty string");
        this.storageKey = trimKey;
      } else throw new TypeError("key must be a string");
      this.listenerData = new _whitesev_utils.default.Dictionary();
      this.getLocalValue = this.getLocalValue.bind(this);
      this.setLocalValue = this.setLocalValue.bind(this);
      this.destory = this.destory.bind(this);
      this.set = this.set.bind(this);
      this.get = this.get.bind(this);
      this.getAll = this.getAll.bind(this);
      this.delete = this.delete.bind(this);
      this.has = this.has.bind(this);
      this.keys = this.keys.bind(this);
      this.values = this.values.bind(this);
      this.clear = this.clear.bind(this);
      this.addValueChangeListener = this.addValueChangeListener.bind(this);
      this.removeValueChangeListener = this.removeValueChangeListener.bind(this);
      this.emitValueChangeListener = this.emitValueChangeListener.bind(this);
    }
    [Symbol.dispose]() {
      this.destory();
    }
    async [Symbol.asyncDispose]() {
      this.destory();
    }
    destory() {
      this.cacheData = null;
      for (let index = this.callbacks.length - 1; index >= 0; index--) {
        const cb = this.callbacks[index];
        cb();
        this.callbacks.splice(index, 1);
      }
    }
    getLocalValue() {
      if (this.cacheData == null) {
        let localValue = _GM_getValue(this.storageKey);
        if (localValue == null) {
          localValue = {};
          this.setLocalValue(localValue);
        }
        this.destory();
        this.cacheData = localValue;
        const listenerId = _GM_addValueChangeListener(this.storageKey, (name, oldValue, newValue) => {
          this.cacheData = null;
          this.cacheData = newValue;
        });
        this.callbacks.push(() => {
          _GM_removeValueChangeListener(listenerId);
        });
        return localValue;
      } else return this.cacheData;
    }
    setLocalValue(value) {
      this.cacheData = null;
      this.cacheData = value;
      _GM_setValue(this.storageKey, value);
    }
    set(key, value) {
      const oldValue = this.get(key);
      const localValue = this.getLocalValue();
      Reflect.set(localValue, key, value);
      this.setLocalValue(localValue);
      this.emitValueChangeListener(key, value, oldValue);
    }
    get(key, defaultValue) {
      const localValue = this.getLocalValue();
      return Reflect.get(localValue, key) ?? defaultValue;
    }
    getAll() {
      return this.getLocalValue();
    }
    delete(key) {
      const oldValue = this.get(key);
      const localValue = this.getLocalValue();
      Reflect.deleteProperty(localValue, key);
      this.setLocalValue(localValue);
      this.emitValueChangeListener(key, void 0, oldValue);
    }
    has(key) {
      const localValue = this.getLocalValue();
      return Reflect.has(localValue, key);
    }
    keys() {
      const localValue = this.getLocalValue();
      return Reflect.ownKeys(localValue);
    }
    values() {
      const localValue = this.getLocalValue();
      return Reflect.ownKeys(localValue).map((key) => Reflect.get(localValue, key));
    }
    clear() {
      this.destory();
      _GM_deleteValue(this.storageKey);
    }
    addValueChangeListener(key, callback) {
      const listenerId = Math.random();
      const listenerData = this.listenerData.get(key) || [];
      listenerData.push({
        id: listenerId,
        key,
        callback,
      });
      this.listenerData.set(key, listenerData);
      return listenerId;
    }
    removeValueChangeListener(listenerId) {
      let flag = false;
      for (const [key, listenerData] of this.listenerData.entries()) {
        for (let index = 0; index < listenerData.length; index++) {
          const value = listenerData[index];
          if (
            (typeof listenerId === "string" && value.key === listenerId) ||
            (typeof listenerId === "number" && value.id === listenerId)
          ) {
            listenerData.splice(index, 1);
            index--;
            flag = true;
          }
        }
        this.listenerData.set(key, listenerData);
      }
      return flag;
    }
    async emitValueChangeListener(...args) {
      const [key, newValue, oldValue] = args;
      if (!this.listenerData.has(key)) return;
      const listenerData = this.listenerData.get(key);
      for (let index = 0; index < listenerData.length; index++) {
        const data = listenerData[index];
        if (typeof data.callback === "function") {
          let __newValue;
          let __oldValue;
          if (args.length === 1) {
          } else if (args.length === 2) __newValue = newValue;
          else if (args.length === 3) {
            __newValue = newValue;
            __oldValue = oldValue;
          }
          await data.callback(key, __newValue, __oldValue);
        }
      }
    }
  };
  var PopsPanelStorageApi = new StorageUtils(KEY);
  var Panel = {
    $data: {
      __contentConfigInitDefaultValue: null,
      __onceExecMenuData: null,
      __urlChangeReloadMenuExecOnce: null,
      __onceExecData: null,
      __panelConfig: {},
      $panel: null,
      panelContent: [],
      get contentConfigInitDefaultValue() {
        if (this.__contentConfigInitDefaultValue == null)
          this.__contentConfigInitDefaultValue = new utils$1.Dictionary();
        return this.__contentConfigInitDefaultValue;
      },
      contentConfigInitDisabledKeys: [],
      get onceExecMenuData() {
        if (this.__onceExecMenuData == null) this.__onceExecMenuData = new utils$1.Dictionary();
        return this.__onceExecMenuData;
      },
      get urlChangeReloadMenuExecOnce() {
        if (this.__urlChangeReloadMenuExecOnce == null) this.__urlChangeReloadMenuExecOnce = new utils$1.Dictionary();
        return this.__urlChangeReloadMenuExecOnce;
      },
      get onceExecData() {
        if (this.__onceExecData == null) this.__onceExecData = new utils$1.Dictionary();
        return this.__onceExecData;
      },
      get scriptName() {
        return SCRIPT_NAME;
      },
      get panelConfig() {
        return this.__panelConfig;
      },
      set panelConfig(value) {
        this.__panelConfig = value;
      },
      key: KEY,
      attributeKeyName: ATTRIBUTE_KEY,
      attributeDefaultValueName: ATTRIBUTE_DEFAULT_VALUE,
    },
    init() {
      this.initContentDefaultValue();
      PanelMenu.init();
    },
    initContentDefaultValue() {
      const initDefaultValue = (config) => {
        if (!config.attributes) return;
        if (config.type === "button" || config.type === "container" || config.type === "deepMenu") return;
        const attributes = config.attributes;
        const __attr_init__ = attributes[ATTRIBUTE_INIT];
        if (typeof __attr_init__ === "function") {
          const __attr_result__ = __attr_init__();
          if (typeof __attr_result__ === "boolean" && !__attr_result__) return;
        }
        const menuDefaultConfig = new Map();
        const key = attributes[ATTRIBUTE_KEY];
        if (key != null) {
          const defaultValue = attributes[ATTRIBUTE_DEFAULT_VALUE];
          menuDefaultConfig.set(key, defaultValue);
        }
        const moreMenuDefaultConfig = attributes[ATTRIBUTE_INIT_MORE_VALUE];
        if (typeof moreMenuDefaultConfig === "object" && moreMenuDefaultConfig)
          Object.keys(moreMenuDefaultConfig).forEach((key) => {
            const defaultValue = moreMenuDefaultConfig[key];
            menuDefaultConfig.set(key, defaultValue);
          });
        if (!menuDefaultConfig.size) {
          log.warn("请先配置键", config);
          return;
        }
        if (config.type === "switch") {
          const disabled = typeof config.disabled === "function" ? config.disabled() : config.disabled;
          if (typeof disabled === "boolean" && disabled)
            this.$data.contentConfigInitDisabledKeys.push(...menuDefaultConfig.keys());
        }
        for (const [__key, __defaultValue] of menuDefaultConfig.entries()) this.setDefaultValue(__key, __defaultValue);
      };
      const loopInitDefaultValue = (configList) => {
        for (let index = 0; index < configList.length; index++) {
          const configItem = configList[index];
          initDefaultValue(configItem);
          const childViews = configItem.views;
          if (childViews && Array.isArray(childViews)) loopInitDefaultValue(childViews);
        }
      };
      const contentConfigList = [...PanelContent.getAllContentConfig()];
      for (let index = 0; index < contentConfigList.length; index++) {
        const leftContentConfigItem = contentConfigList[index];
        if (!leftContentConfigItem.views) continue;
        const rightContentConfigList = leftContentConfigItem.views;
        if (rightContentConfigList && Array.isArray(rightContentConfigList))
          loopInitDefaultValue(rightContentConfigList);
      }
      this.$data.contentConfigInitDisabledKeys = [...new Set(this.$data.contentConfigInitDisabledKeys)];
    },
    setDefaultValue(key, defaultValue) {
      if (this.$data.contentConfigInitDefaultValue.has(key))
        log.warn("该key的默认值已进行初始化，覆盖该默认值: ", {
          key,
          defaultValue,
          coverDefaultValue: this.$data.contentConfigInitDefaultValue.get(key),
        });
      this.$data.contentConfigInitDefaultValue.set(key, defaultValue);
    },
    getDefaultValue(key) {
      return this.$data.contentConfigInitDefaultValue.get(key);
    },
    setValue(key, value) {
      PopsPanelStorageApi.set(key, value);
    },
    getValue(key, defaultValue) {
      const localValue = PopsPanelStorageApi.get(key);
      if (localValue == null) {
        if (this.$data.contentConfigInitDefaultValue.has(key)) return this.$data.contentConfigInitDefaultValue.get(key);
        return defaultValue;
      }
      return localValue;
    },
    deleteValue(key) {
      PopsPanelStorageApi.delete(key);
    },
    hasKey(key) {
      return PopsPanelStorageApi.has(key);
    },
    addValueChangeListener(key, callback, option) {
      const listenerId = PopsPanelStorageApi.addValueChangeListener(key, callback);
      if (option?.immediate || option?.immediateAll) {
        const value = this.getValue(key);
        if (option?.immediate) callback(key, value, value);
        else if (option?.immediateAll) Panel.emitMenuValueChange(key, value, value);
      }
      return listenerId;
    },
    removeValueChangeListener(listenerId) {
      PopsPanelStorageApi.removeValueChangeListener(listenerId);
    },
    emitMenuValueChange(key, newValue, oldValue) {
      PopsPanelStorageApi.emitValueChangeListener(key, newValue, oldValue);
    },
    async exec(queryKey, callback, checkExec, once = true) {
      let queryKeyFn;
      if (typeof queryKey === "string" || Array.isArray(queryKey)) queryKeyFn = () => queryKey;
      else queryKeyFn = queryKey;
      let isArrayKey = false;
      const queryKeyResult = queryKeyFn();
      let keyList = [];
      if (Array.isArray(queryKeyResult)) {
        isArrayKey = true;
        keyList = queryKeyResult;
      } else keyList.push(queryKeyResult);
      const findNotInDataKey = keyList.find((it) => !this.$data.contentConfigInitDefaultValue.has(it));
      if (findNotInDataKey) {
        log.warn(`${findNotInDataKey} 键不存在`);
        return;
      }
      const storageKey = JSON.stringify(keyList);
      if (once) {
        if (this.$data.onceExecMenuData.has(storageKey)) return this.$data.onceExecMenuData.get(storageKey);
      }
      const listenerIdList = [];
      const panelMenuResultsHandler = new PanelMenuResultsHandler({
        keyList,
        getValue: (key) => {
          const value = this.getValue(key);
          return Boolean(value);
        },
        checkExec(keyList) {
          let flag = false;
          if (typeof checkExec === "function") flag = checkExec(keyList);
          else flag = keyList.every((key) => this.getValue(key));
          return flag;
        },
      });
      const valueChangeCallback = async (valueOption) => {
        const execFlag = panelMenuResultsHandler.checkMenuExec();
        let callbackResult = [];
        if (execFlag) {
          const valueList = keyList.map((key) => this.getValue(key));
          callbackResult = await callback({
            key: keyList,
            triggerKey: valueOption?.key,
            value: isArrayKey ? valueList : valueList[0],
            addStoreValue: (...args) => {
              return panelMenuResultsHandler.handlerResult(execFlag, args);
            },
          });
        }
        panelMenuResultsHandler.handlerResult(execFlag, callbackResult);
      };
      if (once)
        keyList.forEach((key) => {
          const listenerId = this.addValueChangeListener(key, (key, newValue, oldValue) => {
            return valueChangeCallback({
              key,
              newValue,
              oldValue,
            });
          });
          listenerIdList.push(listenerId);
        });
      await valueChangeCallback();
      const result = {
        checkMenuExec: panelMenuResultsHandler.checkMenuExec.bind(panelMenuResultsHandler),
        keyList,
        reload() {
          this.clearStoreNodeList();
          this.execDestoryFnAndClear();
          valueChangeCallback();
        },
        clear() {
          panelMenuResultsHandler.clearStoreNodeList();
          this.execDestoryFnAndClear();
          this.removeValueChangeListener();
          this.clearOnceExecMenuData();
        },
        clearStoreNodeList: panelMenuResultsHandler.clearStoreNodeList.bind(panelMenuResultsHandler),
        execDestoryFnAndClear: panelMenuResultsHandler.execDestoryFnAndClear.bind(panelMenuResultsHandler),
        removeValueChangeListener: () => {
          listenerIdList.forEach((listenerId) => {
            this.removeValueChangeListener(listenerId);
          });
        },
        clearOnceExecMenuData() {
          if (once) Panel.$data.onceExecMenuData.delete(storageKey);
        },
      };
      this.$data.onceExecMenuData.set(storageKey, result);
      return result;
    },
    async execMenu(key, callback, isReverse = false, once = false, isCheckKeyExecWithOr = false) {
      return await this.exec(
        key,
        async (...args) => {
          return await callback(...args);
        },
        (keyList) => {
          let execFlag = false;
          const checkKeyExec = (key) => {
            let flag = !!this.getValue(key);
            if (Panel.$data.contentConfigInitDisabledKeys.includes(key)) {
              flag = false;
              log.warn(`.execMenu${once ? "Once" : ""} ${key} 被禁用`);
            }
            if (isReverse) flag = !flag;
            return flag;
          };
          if (isCheckKeyExecWithOr) execFlag = keyList.some(checkKeyExec);
          else execFlag = keyList.every(checkKeyExec);
          return execFlag;
        },
        once
      );
    },
    async execMenuOnce(key, callback, isReverse = false, listenUrlChange = false, isCheckKeyExecWithOr = false) {
      const result = await this.execMenu(key, callback, isReverse, true, isCheckKeyExecWithOr);
      if (listenUrlChange) {
        if (result) {
          const urlChangeCallback = () => {
            result.reload();
          };
          this.removeUrlChangeWithExecMenuOnceListener(key);
          this.addUrlChangeWithExecMenuOnceListener(key, urlChangeCallback);
        }
      }
      return result;
    },
    async execMoreMenu(
      keyList,
      allExecCallback,
      isReverse = false,
      once = false,
      listenUrlChange = false,
      isCheckKeyExecWithOr = false
    ) {
      const results = await Promise.all(
        keyList.map(async ([key, callback]) => {
          return await this.execMenu(
            key,
            (...args) => {
              return callback(...args);
            },
            isReverse,
            once,
            isCheckKeyExecWithOr
          );
        })
      );
      const panelMenuResultsHandler = new PanelMenuResultsHandler({
        keyList: keyList.map(([key]) => key),
        getValue: (key) => {
          const value = this.getValue(key);
          return Boolean(value);
        },
      });
      const listenerIdList = [];
      const __destory__ = (removeListener = false) => {
        panelMenuResultsHandler.clearStoreNodeList();
        panelMenuResultsHandler.execDestoryFnAndClear();
        if (removeListener) {
          for (const listenerId of listenerIdList) this.removeValueChangeListener(listenerId);
          for (const result of results) if (result) this.removeUrlChangeWithExecMenuOnceListener(result.keyList);
        }
      };
      const __allExecCallback__ = () => {
        const allExecFlag = results.every((result) => {
          if (result) return result.checkMenuExec();
          else return true;
        });
        __destory__(false);
        if (allExecFlag) {
          const execResult = allExecCallback();
          panelMenuResultsHandler.handlerResult(allExecFlag, execResult);
        }
      };
      __allExecCallback__();
      for (const result of results)
        if (result) {
          const listenerId = this.addValueChangeListener(result.keyList[0], () => {
            __allExecCallback__();
          });
          listenerIdList.push(listenerId);
          if (listenUrlChange) {
            const urlChangeCallback = () => {
              result.reload();
            };
            this.removeUrlChangeWithExecMenuOnceListener(result.keyList);
            this.addUrlChangeWithExecMenuOnceListener(result.keyList, urlChangeCallback);
          }
        }
      return {
        clear() {
          for (const result of results) result?.clear();
          this.execDestoryFnAndClear();
          this.removeValueChangeListener();
        },
        execDestoryFnAndClear() {
          for (const result of results) result?.execDestoryFnAndClear();
          __destory__(false);
        },
        removeValueChangeListener() {
          for (const result of results) result?.removeValueChangeListener();
          __destory__(true);
        },
      };
    },
    async execMoreMenuOnce(menus, allExecCallback, isReverse = false, listenUrlChange = false) {
      return await this.execMoreMenu(menus, allExecCallback, isReverse, true, listenUrlChange);
    },
    deleteExecMenuOnce(key) {
      key = this.transformKey(key);
      this.$data.onceExecMenuData.delete(key);
      this.$data.urlChangeReloadMenuExecOnce.delete(key);
      return PopsPanelStorageApi.removeValueChangeListener(key);
    },
    onceExec(key, callback, runWithMenuEnable = false) {
      key = this.transformKey(key);
      if (typeof key !== "string") throw new TypeError("key 必须是字符串");
      if (this.$data.onceExecData.has(key)) return;
      if (runWithMenuEnable) {
        if (
          (Array.isArray(key) ? key : [key]).findIndex((it) => {
            if (!!!Panel.getValue(it)) return true;
          }) !== -1
        )
          return;
      }
      callback();
      this.$data.onceExecData.set(key, 1);
    },
    deleteOnceExec(key) {
      key = this.transformKey(key);
      this.$data.onceExecData.delete(key);
    },
    addUrlChangeWithExecMenuOnceListener(key, callback) {
      key = this.transformKey(key);
      this.$data.urlChangeReloadMenuExecOnce.set(key, callback);
      return {
        off: () => {
          return this.removeUrlChangeWithExecMenuOnceListener(key);
        },
      };
    },
    removeUrlChangeWithExecMenuOnceListener(key) {
      key = this.transformKey(key);
      this.$data.urlChangeReloadMenuExecOnce.delete(key);
    },
    hasUrlChangeWithExecMenuOnceListener(key) {
      key = this.transformKey(key);
      return this.$data.urlChangeReloadMenuExecOnce.has(key);
    },
    async emitUrlChangeWithExecMenuOnceEvent(config) {
      const values = this.$data.urlChangeReloadMenuExecOnce.values();
      for (const callback of values) await callback(config);
    },
    showPanel(
      content,
      title = `${SCRIPT_NAME}-设置`,
      preventDefaultContentConfig = false,
      preventRegisterSearchPlugin = false
    ) {
      this.$data.$panel = null;
      this.$data.panelContent = [];
      const checkHasBottomVersionContentConfig =
        content.findIndex((it) => {
          return (
            (typeof it.isBottom === "function" ? it.isBottom() : Boolean(it.isBottom)) && it.id === "script-version"
          );
        }) !== -1;
      if (!preventDefaultContentConfig && !checkHasBottomVersionContentConfig)
        content.push(...PanelContent.getDefaultBottomContentConfig());
      const $panel = __pops__.panel({
        title: {
          text: title,
          position: "center",
          html: false,
          style: "",
        },
        content,
        btn: {
          close: {
            enable: true,
            callback: (details) => {
              details.close();
              this.$data.$panel = null;
            },
          },
        },
        mask: {
          enable: true,
          clickEvent: {
            toClose: true,
            toHide: false,
          },
          clickCallBack: (originalRun) => {
            originalRun();
            this.$data.$panel = null;
          },
        },
        width: PanelUISize.setting.width,
        height: PanelUISize.setting.height,
        drag: true,
        only: true,
        style: `
      .pops-switch-shortcut-wrapper{
        margin-right: 5px;
        display: inline-flex;
      }
      .pops-switch-shortcut-wrapper:hover .pops-bottom-icon{
        cursor: pointer;
      }
      `,
        ...this.$data.panelConfig,
      });
      this.$data.$panel = $panel;
      this.$data.panelContent = content;
      if (!preventRegisterSearchPlugin)
        this.registerConfigSearch({
          $panel,
          content,
        });
      return {
        $panel,
        content,
      };
    },
    registerConfigSearch(config) {
      const { $panel, content } = config;
      const translateCallback = (text, translateMap) => {
        if (typeof config.translateCallback === "function") return config.translateCallback(text, translateMap);
        else {
          if (typeof translateMap === "object" && translateMap)
            for (const key in translateMap) text = text.replaceAll(`{{${key}}}`, translateMap[key]);
          return text;
        }
      };
      const asyncQueryProperty = async (target, handler) => {
        if (target == null) return;
        const handleResult = await handler(target);
        if (handleResult && typeof handleResult.isFind === "boolean" && handleResult.isFind) return handleResult.data;
        return await asyncQueryProperty(handleResult.data, handler);
      };
      const scrollToElementAndListen = ($el, callback) => {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                callback?.();
                observer.disconnect();
              }
            });
          },
          {
            root: null,
            threshold: 1,
          }
        );
        observer.observe($el);
        $el.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      };
      const addFlashingClass = ($el) => {
        const flashingClassName = "pops-flashing";
        domUtils.onAnimationend($el, () => {
          $el.classList.remove(flashingClassName);
        });
        $el.classList.add(flashingClassName);
      };
      const dbclick_callback = (evt) => {
        if (evt.type === "dblclick" && isMobileTouch) return;
        domUtils.preventEvent(evt);
        const $alert = __pops__.alert({
          title: {
            text: translateCallback("搜索配置"),
            position: "center",
          },
          content: {
            text: `
						<div class="search-wrapper">
							<input class="search-config-text" name="search-config" type="text" placeholder="${translateCallback("请输入需要搜素的配置名称")}">
						</div>
						<div class="search-result-wrapper"></div>
					`,
            html: true,
          },
          btn: { ok: { enable: false } },
          mask: { clickEvent: { toClose: true } },
          width: PanelUISize.settingMiddle.width,
          height: "auto",
          drag: true,
          style: `
					${__pops__.config.cssText.panelCSS}

					.search-wrapper{
						border-bottom: 1px solid rgb(235, 238, 245, 1);
					}
					.pops-content:has(.search-result-wrapper:empty) .search-wrapper{
						border-bottom: 0;
					}
					.search-config-text{
						width: 100%;
						border: 0;
						height: 32px;
						padding: 0px 10px;
						outline: none;
					}
					.search-result-wrapper{
						max-height: 400px;
						overflow: auto;
					}
					.search-result-item{
						cursor: pointer;
						padding: 5px 10px;
						display: flex;
						flex-direction: column;
					}
					.search-result-item:hover{
						background-color: #D8F1FD;
					}
					.search-result-item-path{
						display: flex;
            align-items: center;
            flex-wrap: wrap;
					}
					.search-result-item-description{
						font-size: 0.8em;
						color: #6c6c6c;
					}
					${config.searchDialogStyle ?? ""}
				`,
        });
        const $searchInput = $alert.$shadowRoot.querySelector(".search-config-text");
        const $searchResultWrapper = $alert.$shadowRoot.querySelector(".search-result-wrapper");
        $searchInput.focus();
        const clearSearchResult = () => {
          domUtils.empty($searchResultWrapper);
        };
        const createSearchResultItem = (pathInfo) => {
          const searchPath = utils$1.queryProperty(pathInfo, (target) => {
            if (target?.next)
              return {
                isFind: false,
                data: target.next,
              };
            else
              return {
                isFind: true,
                data: target,
              };
          });
          const $item = domUtils.createElement("div", {
            className: "search-result-item",
            innerHTML: `
							<div class="search-result-item-path">${searchPath.matchedData?.path}</div>
							<div class="search-result-item-description">${searchPath.matchedData?.description ?? ""}</div>
						`,
          });
          const panelHandlerComponents = __pops__.fn.PanelHandlerComponents();
          domUtils.on($item, "click", () => {
            const $targetAsideItem = $panel.$shadowRoot.querySelectorAll(
              "aside.pops-panel-aside .pops-panel-aside-top-container li"
            )[pathInfo.index];
            if (!$targetAsideItem) {
              qmsg.default.error(translateCallback(`左侧项下标{{index}}不存在`, { index: pathInfo.index }));
              return;
            }
            $targetAsideItem.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
            $targetAsideItem.click();
            asyncQueryProperty(pathInfo.next, async (target) => {
              if (target?.next) {
                const $findDeepMenu = await domUtils.waitNode(() => {
                  return Array.from($panel.$shadowRoot.querySelectorAll(".pops-panel-deepMenu-nav-item")).find(
                    ($deepMenu) => {
                      const viewConfig = Reflect.get($deepMenu, panelHandlerComponents.$data.nodeStoreConfigKey);
                      return typeof viewConfig === "object" && viewConfig != null && viewConfig.text === target.name;
                    }
                  );
                }, 5e3);
                if ($findDeepMenu) {
                  $findDeepMenu.click();
                  await utils$1.sleep(500);
                } else {
                  qmsg.default.error(translateCallback("未找到对应的二级菜单"));
                  return {
                    isFind: true,
                    data: target,
                  };
                }
                return {
                  isFind: false,
                  data: target.next,
                };
              } else {
                const $findTargetMenu = await domUtils.waitNode(() => {
                  return Array.from($panel.$shadowRoot.querySelectorAll(`li:not(.pops-panel-deepMenu-nav-item)`)).find(
                    ($menuItem) => {
                      return (
                        Reflect.get($menuItem, panelHandlerComponents.$data.nodeStoreConfigKey) ===
                        target.matchedData?.formConfig
                      );
                    }
                  );
                }, 5e3);
                if ($findTargetMenu) {
                  scrollToElementAndListen($findTargetMenu);
                  const $fold = $findTargetMenu.closest(`.pops-panel-forms-fold[data-fold-enable]`);
                  if ($fold) {
                    $fold.querySelector(".pops-panel-forms-fold-container").click();
                    await utils$1.sleep(500);
                  }
                  scrollToElementAndListen($findTargetMenu, () => {
                    addFlashingClass($findTargetMenu);
                  });
                } else qmsg.default.error(translateCallback("未找到对应的菜单项"));
                return {
                  isFind: true,
                  data: target,
                };
              }
            });
          });
          return $item;
        };
        const execSearch = (searchText) => {
          const searchTextRegExp = new RegExp(searchText, "i");
          const searchConfigResult = [];
          const loopContentConfig = (configList, path) => {
            for (let index = 0; index < configList.length; index++) {
              const configItem = configList[index];
              const childViewConfig = configItem.views;
              if (childViewConfig && Array.isArray(childViewConfig)) {
                const deepMenuPath = utils$1.deepClone(path);
                if (configItem.type === "deepMenu") {
                  const deepNext = utils$1.queryProperty(deepMenuPath, (target) => {
                    if (target?.next)
                      return {
                        isFind: false,
                        data: target.next,
                      };
                    else
                      return {
                        isFind: true,
                        data: target,
                      };
                  });
                  deepNext.next = { name: configItem.text };
                }
                loopContentConfig(childViewConfig, deepMenuPath);
              } else {
                let text;
                let description;
                if (configItem.type === "own") {
                  let searchConfig = Reflect.get(configItem.attributes || {}, ATTRIBUTE_PLUGIN_SEARCH_CONFIG);
                  if (searchConfig) {
                    if (typeof searchConfig === "function") searchConfig = searchConfig();
                    if (typeof searchConfig.text === "string") text = searchConfig.text;
                    if (typeof searchConfig.desc === "string") description = searchConfig.desc;
                  }
                } else {
                  text = configItem.text;
                  description = Reflect.get(configItem, "description");
                }
                const delayMatchedTextList = [text, description];
                const matchedIndex = delayMatchedTextList.findIndex((configText) => {
                  if (typeof configText !== "string") return;
                  return configText.match(searchTextRegExp);
                });
                if (matchedIndex !== -1) {
                  const matchedPath = utils$1.deepClone(path);
                  const deepNext = utils$1.queryProperty(matchedPath, (target) => {
                    if (target?.next)
                      return {
                        isFind: false,
                        data: target.next,
                      };
                    else
                      return {
                        isFind: true,
                        data: target,
                      };
                  });
                  deepNext.next = {
                    name: text,
                    matchedData: {
                      path: "",
                      formConfig: configItem,
                      matchedText: delayMatchedTextList[matchedIndex],
                      description,
                    },
                  };
                  const pathList = [];
                  utils$1.queryProperty(matchedPath, (target) => {
                    const name = target?.name;
                    if (typeof name === "string" && name.trim() !== "") pathList.push(name);
                    if (target?.next)
                      return {
                        isFind: false,
                        data: target.next,
                      };
                    else
                      return {
                        isFind: true,
                        data: target,
                      };
                  });
                  const pathStr = pathList.join(CommonUtil.escapeHtml(" - "));
                  deepNext.next.matchedData.path = pathStr;
                  searchConfigResult.push(matchedPath);
                }
              }
            }
          };
          for (let index = 0; index < content.length; index++) {
            const leftContentConfigItem = content[index];
            if (!leftContentConfigItem.views) continue;
            if (leftContentConfigItem.isBottom && leftContentConfigItem.id === "script-version") continue;
            const rightContentConfigList = leftContentConfigItem.views;
            if (rightContentConfigList && Array.isArray(rightContentConfigList)) {
              let text = leftContentConfigItem.title;
              if (typeof text === "function") text = text();
              loopContentConfig(rightContentConfigList, {
                index,
                name: text,
              });
            }
          }
          const $fragment = document.createDocumentFragment();
          for (const pathInfo of searchConfigResult) {
            const $resultItem = createSearchResultItem(pathInfo);
            $fragment.appendChild($resultItem);
          }
          clearSearchResult();
          $searchResultWrapper.append($fragment);
        };
        domUtils.on(
          $searchInput,
          "input",
          utils$1.debounce((evt2) => {
            domUtils.preventEvent(evt2);
            const searchText = domUtils.val($searchInput).trim();
            if (searchText === "") {
              clearSearchResult();
              return;
            }
            execSearch(searchText);
          }, 200)
        );
      };
      $panel.$shadowRoot
        .querySelectorAll(`aside.pops-panel-aside .pops-panel-aside-item:not(#script-version)`)
        .forEach(($asideItem) => {
          domUtils.on($asideItem, "dblclick", dbclick_callback);
        });
      const clickMap = new WeakMap();
      let isDoubleClick = false;
      let timer = void 0;
      let isMobileTouch = false;
      domUtils.on(
        $panel.$shadowRoot,
        "touchend",
        `aside.pops-panel-aside .pops-panel-aside-item:not(#script-version)`,
        (evt, $selector) => {
          isMobileTouch = true;
          clearTimeout(timer);
          timer = void 0;
          if (isDoubleClick && clickMap.has($selector)) {
            isDoubleClick = false;
            clickMap.delete($selector);
            dbclick_callback(evt);
          } else {
            timer = setTimeout(() => {
              isDoubleClick = false;
            }, 200);
            isDoubleClick = true;
            clickMap.set($selector, evt);
          }
        },
        { capture: true }
      );
      $panel.$shadowRoot.appendChild(
        domUtils.createElement("style", {
          type: "text/css",
          textContent: `
    			.pops-flashing{
    				animation: double-blink 1.5s ease-in-out;
    			}
    			@keyframes double-blink {
    				 0% {
    					background-color: initial;
    				}
    				25% {
    					background-color: yellow;
    				}
    				50% {
    					background-color: initial;
    				}
    				75% {
    					background-color: yellow;
    				}
    				100% {
    					background-color: initial;
    				}
    			}
    		`,
        })
      );
    },
    transformKey(key) {
      if (Array.isArray(key)) {
        if (key.length > 1) {
          const keyArray = key.sort();
          return JSON.stringify(keyArray);
        } else return key[0];
      } else return key;
    },
    getDynamicValue(key, defaultValue) {
      let isInit = false;
      let __value = defaultValue;
      const listenerId = this.addValueChangeListener(key, (_, newValue) => {
        __value = newValue;
      });
      return {
        get value() {
          if (!isInit) {
            isInit = true;
            __value = Panel.getValue(key, defaultValue);
          }
          return __value;
        },
        destory() {
          Panel.removeValueChangeListener(listenerId);
        },
      };
    },
  };
  var PanelSettingConfig = {
    qmsg_config_position: {
      key: "qmsg-config-position",
      defaultValue: "bottom",
    },
    qmsg_config_maxnums: {
      key: "qmsg-config-maxnums",
      defaultValue: 3,
    },
    qmsg_config_showreverse: {
      key: "qmsg-config-showreverse",
      defaultValue: false,
    },
    httpx_cookie_manager_enable: {
      key: "httpx-use-cookie-enable",
      defaultValue: false,
    },
    httpx_cookie_manager_use_document_cookie: {
      key: "httpx-use-document-cookie",
      defaultValue: false,
    },
  };
  var utils$1 = _whitesev_utils.default.noConflict();
  var domUtils = _whitesev_domutils.default.noConflict();
  var __pops__ = _whitesev_pops.default;
  var log = new utils$1.Log(_GM_info, _unsafeWindow.console || _monkeyWindow.console);
  var SCRIPT_NAME = _GM_info?.script?.name || void 0;
  var AnyTouch = _whitesev_pops.default.fn.Utils.AnyTouch();
  log.config({
    debug: false,
    logMaxCount: 250,
    autoClearConsole: true,
    tag: true,
  });
  var getPageMaxZIndex = () => {
    const deviation = 100;
    const popsZIndex = _whitesev_pops.default.fn.InstanceUtils.getPopsMaxZIndex()?.zIndex ?? 0;
    const pointZIndex = utils$1.getMaxZIndexNodeInfoFromPoint()[0]?.zIndex ?? 0;
    return Math.max(deviation, popsZIndex, pointZIndex);
  };
  qmsg.default.config({
    isHTML: true,
    autoClose: true,
    showClose: false,
    isTextWrap: true,
    consoleLogContent(qmsgInst) {
      const qmsgType = qmsgInst.setting.type;
      if (qmsgType === "loading") return false;
      const content = qmsgInst.setting.content;
      if (qmsgType === "warning") log.warn(content);
      else if (qmsgType === "error") log.error(content);
      else log.info(content);
      return false;
    },
    get position() {
      return Panel.getValue(
        PanelSettingConfig.qmsg_config_position.key,
        PanelSettingConfig.qmsg_config_position.defaultValue
      );
    },
    get maxNums() {
      return Panel.getValue(
        PanelSettingConfig.qmsg_config_maxnums.key,
        PanelSettingConfig.qmsg_config_maxnums.defaultValue
      );
    },
    get showReverse() {
      return Panel.getValue(
        PanelSettingConfig.qmsg_config_showreverse.key,
        PanelSettingConfig.qmsg_config_showreverse.defaultValue
      );
    },
    get zIndex() {
      return getPageMaxZIndex();
    },
  });
  __pops__.GlobalConfig.setGlobalConfig({
    zIndex: () => {
      return getPageMaxZIndex();
    },
    mask: {
      enable: true,
      clickEvent: {
        toClose: false,
        toHide: false,
      },
    },
    drag: true,
  });
  var MenuRegister = new utils$1.GM_Menu({
    GM_getValue: _GM_getValue,
    GM_setValue: _GM_setValue,
    GM_registerMenuCommand: _GM_registerMenuCommand,
    GM_unregisterMenuCommand: _GM_unregisterMenuCommand,
  });
  var httpx = new utils$1.Httpx({
    xmlHttpRequest: _GM_xmlhttpRequest,
    isConsoleRequestOption: false,
  });
  httpx.interceptors.request.use((data) => {
    return data;
  });
  httpx.interceptors.response.use(
    (response) => {
      return response;
    },
    (data) => {
      log.error("[Httpx-HttpxRequest.response] 响应错误", { data });
      const toastConfig = { consoleLogContent: true };
      if (data.type === "onabort") qmsg.default.warning("请求取消", toastConfig);
      else if (data.type === "onerror") {
        const errorString = data.response.error;
        if (typeof errorString == "string" && utils$1.isNotNull(errorString)) {
          if (errorString.includes("@connect list"))
            qmsg.default.error("请将该域名添加至@connect: " + data.resolveOption.requestOption.url, {
              ...toastConfig,
              timeout: 5e3,
            });
          else qmsg.default.error(errorString, toastConfig);
        } else qmsg.default.error("请求异常", toastConfig);
      } else if (data.type === "ontimeout") qmsg.default.error("请求超时", toastConfig);
      else qmsg.default.error("其它错误", toastConfig);
      return data;
    }
  );
  (_unsafeWindow.Object.defineProperty,
    _unsafeWindow.Object.keys,
    _unsafeWindow.Object.values,
    _unsafeWindow.Function.prototype.apply,
    _unsafeWindow.Function.prototype.call,
    _unsafeWindow.Element.prototype.appendChild,
    _unsafeWindow.setTimeout.bind(_unsafeWindow),
    _unsafeWindow.clearTimeout.bind(_unsafeWindow),
    _unsafeWindow.setInterval.bind(_unsafeWindow),
    _unsafeWindow.clearInterval.bind(_unsafeWindow));
  var addStyle = domUtils.addStyle.bind(domUtils);
  var addStyleWithEnd = (cssText) => {
    const $css = addStyle(cssText);
    document.documentElement.appendChild($css);
    return $css;
  };
  var addBlockCSS = CommonUtil.addBlockCSS.bind(CommonUtil);
  var addBlockCSSWithEnd = CommonUtil.addBlockCSSWithEnd.bind(CommonUtil);
  var $ = _whitesev_domutils.default.selector.bind(_whitesev_domutils.default);
  var $$ = _whitesev_domutils.default.selectorAll.bind(_whitesev_domutils.default);
  _whitesev_domutils.default.remove.bind(_whitesev_domutils.default);
  var cookieManager = new utils$1.CookieManagerService({ baseCookieHandler: "GM_cookie" });
  if (!cookieManager.isSupportGM_cookie) {
    if (cookieManager.isSupportCookieStore) cookieManager.setOptions({ baseCookieHandler: "cookieStore" });
    else cookieManager.setOptions({ baseCookieHandler: "document.cookie" });
  }
  new utils$1.DocumentCookieHandler();
  var BingWallpaper = {
    api: "https://cn.bing.com/HPImageArchive.aspx",
    imgOrigin: "https://cn.bing.com",
    get params() {
      return {
        format: "js",
        idx: 0,
        n: 8,
        mkt: "zh-CN",
      };
    },
    async getTodayImgUrlInfos() {
      const response = await httpx.get(this.api, {
        data: { ...this.params },
        fetch: false,
        allowInterceptConfig: false,
        headers: {
          Referer: "https://www.bing.com/",
          Origin: "https://www.bing.com",
          "Content-Type": "application/json",
        },
      });
      if (!response.status) return;
      const data = utils$1.toJSON(response.data.responseText);
      if (!Array.isArray(data.images) || data.images.length === 0) {
        log.error(`获取背景图片失败`, response, data);
        return;
      }
      const urls = data.images
        .map((item) => {
          let url = void 0;
          if (typeof item.urlbase === "string") url = this.imgOrigin + item.urlbase + "_UHD.jpg";
          else if (typeof item.url === "string") {
            url = this.imgOrigin + item.url;
            url = url.replace("_1920x1080.jpg", "_UHD.jpg");
          }
          if (url)
            return {
              uhd: url,
              "1080p": url.replace("_UHD.jpg", "_1920x1080.jpg"),
              "720p": url.replace("_UHD.jpg", "_1280x720.jpg"),
            };
        })
        .filter((it) => it != null);
      if (!urls.length) return;
      return urls;
    },
    async getTodayRandomImgUrlInfo() {
      const urls = await this.getTodayImgUrlInfos();
      if (!Array.isArray(urls) || urls.length === 0) return;
      return urls[Math.floor(Math.random() * urls.length)];
    },
  };
  var BACKGROUND_URL = "https://api.paugram.com/bing";
  var localWallpaperInfo = _GM_getValue("wallpaper-today-url");
  if (
    localWallpaperInfo &&
    utils$1.formatTime(localWallpaperInfo.time, "yyyy-MM-dd") === utils$1.formatTime(Date.now(), "yyyy-MM-dd")
  ) {
    BACKGROUND_URL = localWallpaperInfo.url;
    log.info("今日壁纸url已获取，使用该url作为壁纸：" + BACKGROUND_URL);
  } else
    BingWallpaper.getTodayImgUrlInfos().then((todayWallpaper) => {
      if (todayWallpaper && todayWallpaper.length) {
        BACKGROUND_URL = todayWallpaper[0].uhd;
        _GM_setValue("wallpaper-today-url", {
          url: todayWallpaper[0].uhd,
          time: Date.now(),
        });
      }
    });
  var RouterBuilder = class RouterBuilder {
    __href__;
    get __href() {
      return this.__href__ || globalThis.location.href;
    }
    __origin = {
      value: void 0,
      type: "same",
    };
    __protocol = {
      value: void 0,
      type: "same",
    };
    __host = {
      value: void 0,
      type: "same",
      hasPort: false,
    };
    __pathname = {
      value: void 0,
      type: "same",
    };
    __searchParams = { value: new Set() };
    __hash = {
      value: void 0,
      type: "same",
    };
    otherInstResultWithOr = false;
    constructor(href) {
      if (typeof href === "string") this.href(href);
    }
    href(url) {
      this.__href__ = url;
      return this;
    }
    origin(origin) {
      this.__origin = {
        value: origin,
        type: "same",
      };
      return this;
    }
    originStartsWith(origin) {
      this.__origin = {
        value: origin,
        type: "startsWith",
      };
      return this;
    }
    originEndsWith(origin) {
      this.__origin = {
        value: origin,
        type: "endsWith",
      };
      return this;
    }
    originIncludes(origin) {
      this.__origin = {
        value: origin,
        type: "includes",
      };
      return this;
    }
    originMatch(origin) {
      this.__origin = {
        value: origin,
        type: "match",
      };
      return this;
    }
    protocol(protocol) {
      this.__protocol = {
        value: protocol,
        type: "same",
      };
      return this;
    }
    protocolStartsWith(protocol) {
      this.__protocol = {
        value: protocol,
        type: "startsWith",
      };
      return this;
    }
    protocolEndsWith(protocol) {
      this.__protocol = {
        value: protocol,
        type: "endsWith",
      };
      return this;
    }
    protocolIncludes(protocol) {
      this.__protocol = {
        value: protocol,
        type: "includes",
      };
      return this;
    }
    protocolMatch(protocol) {
      this.__protocol = {
        value: protocol,
        type: "match",
      };
      return this;
    }
    host(host) {
      this.__host = {
        value: host,
        type: "same",
        hasPort: true,
      };
      return this;
    }
    hostStartsWith(host) {
      this.__host = {
        value: host,
        type: "startsWith",
        hasPort: true,
      };
      return this;
    }
    hostEndsWith(host) {
      this.__host = {
        value: host,
        type: "endsWith",
        hasPort: true,
      };
      return this;
    }
    hostIncludes(host) {
      this.__host = {
        value: host,
        type: "includes",
        hasPort: true,
      };
      return this;
    }
    hostMatch(host) {
      this.__host = {
        value: host,
        type: "match",
        hasPort: true,
      };
      return this;
    }
    hostName(name) {
      this.__host = {
        value: name,
        type: "same",
        hasPort: false,
      };
      return this;
    }
    hostNameStartsWith(name) {
      this.__host = {
        value: name,
        type: "startsWith",
        hasPort: false,
      };
      return this;
    }
    hostNameEndsWith(name) {
      this.__host = {
        value: name,
        type: "endsWith",
        hasPort: false,
      };
      return this;
    }
    hostNameIncludes(name) {
      this.__host = {
        value: name,
        type: "includes",
        hasPort: false,
      };
      return this;
    }
    hostNameMatch(name) {
      this.__host = {
        value: name,
        type: "match",
        hasPort: false,
      };
      return this;
    }
    pathname(pathname) {
      this.__pathname = {
        value: pathname,
        type: "same",
      };
      return this;
    }
    pathnameStartsWith(pathname) {
      this.__pathname = {
        value: pathname,
        type: "startsWith",
      };
      return this;
    }
    pathnameEndsWith(pathname) {
      this.__pathname = {
        value: pathname,
        type: "endsWith",
      };
      return this;
    }
    pathnameIncludes(pathname) {
      this.__pathname = {
        value: pathname,
        type: "includes",
      };
      return this;
    }
    pathnameMatch(pathname) {
      this.__pathname = {
        value: pathname,
        type: "match",
      };
      return this;
    }
    searchParams(name, value) {
      this.__searchParams.value.add({
        name,
        value,
      });
      return this;
    }
    search(value) {
      this.__searchParams.value.add({
        name: "",
        value,
        type: "same",
      });
      return this;
    }
    searchStartsWith(value) {
      this.__searchParams.value.add({
        name: "",
        value,
        type: "startsWith",
      });
      return this;
    }
    searchEndsWith(value) {
      this.__searchParams.value.add({
        name: "",
        value,
        type: "endsWith",
      });
      return this;
    }
    searchIncludes(value) {
      this.__searchParams.value.add({
        name: "",
        value,
        type: "includes",
      });
      return this;
    }
    searchMatch(value) {
      this.__searchParams.value.add({
        name: "",
        value,
        type: "match",
      });
      return this;
    }
    hash(hash) {
      this.__hash = {
        value: hash,
        type: "same",
      };
      return this;
    }
    hashStartsWith(hash) {
      this.__hash = {
        value: hash,
        type: "startsWith",
      };
      return this;
    }
    hashEndsWith(hash) {
      this.__hash = {
        value: hash,
        type: "endsWith",
      };
      return this;
    }
    hashIncludes(hash) {
      this.__hash = {
        value: hash,
        type: "includes",
      };
    }
    hashMatch(hash) {
      this.__hash = {
        value: hash,
        type: "match",
      };
      return this;
    }
    build() {
      if (!this.__host.value) throw new TypeError("host or hostName should be required");
      let url = `${this.__protocol.value || "https"}://${this.__host.value}${this.__pathname.value || "/"}`.trim();
      if (this.__searchParams.value.size > 0) {
        const searhList = [];
        this.__searchParams.value.forEach((it) => {
          if (typeof it.name === "string") {
            let value = "";
            if (typeof it.value === "string" || typeof it.value === "number" || typeof it.value === "boolean")
              value = it.value.toString();
            searhList.push(`${encodeURIComponent(it.name)}=${encodeURIComponent(value)}`);
          }
        });
        if (!url.endsWith("?")) url += "?";
        if (searhList.length) url += searhList.join("&");
      }
      if (typeof this.__hash.value === "string") {
        const hash = this.__hash.value.trim();
        if (!url.endsWith("#") && !hash.startsWith("#")) url += "#";
        url += hash;
      }
      return url;
    }
    or(href) {
      this.otherInstResultWithOr = this.otherInstResultWithOr || this.r();
      const routerBuilder = new RouterBuilder(href);
      routerBuilder.otherInstResultWithOr = this.otherInstResultWithOr;
      return routerBuilder;
    }
    r() {
      if (this.otherInstResultWithOr) return this.otherInstResultWithOr;
      const urlInst = new URL(this.__href);
      const check = (name, dataFn) => {
        const data = typeof dataFn === "function" ? dataFn() : dataFn;
        if (data.value) {
          const urlInstValue = urlInst[name];
          if (typeof urlInstValue !== "string") return false;
          if (data.type === "same") {
            if (typeof data.value === "string") return urlInstValue === data.value.toString();
            else throw new TypeError(`${name} value should be string by type ${data.type}`);
          } else if (data.type === "startsWith") {
            if (typeof data.value === "string") return urlInstValue.startsWith(data.value.toString());
            else throw new TypeError(`${name} value should be string by type ${data.type}`);
          } else if (data.type === "endsWith") {
            if (typeof data.value === "string") return urlInstValue.endsWith(data.value.toString());
            else throw new TypeError(`${name} value should be string by type ${data.type}`);
          } else if (data.type === "includes") {
            if (typeof data.value === "string") return urlInstValue.includes(data.value.toString());
            else throw new TypeError(`${name} value should be string by type ${data.type}`);
          } else if (data.type === "match") {
            if (data.value instanceof RegExp) return data.value.test(urlInstValue);
            else if (
              typeof data.value === "string" ||
              typeof data.value === "number" ||
              typeof data.value === "boolean"
            )
              return urlInstValue.match(data.value.toString());
            else throw new TypeError(`${name} value should be RegExp or string by type ${data.type}`);
          } else throw new TypeError(`${name} type should be same,startsWith,endsWith,includes,match`);
        } else return true;
      };
      return [
        () => {
          return check("origin", this.__origin);
        },
        () => {
          return check("protocol", this.__protocol);
        },
        () => {
          return check(this.__host.hasPort ? "host" : "hostname", this.__host);
        },
        () => {
          return check("pathname", this.__pathname);
        },
        () => {
          let flag = true;
          const searchParamsList = [];
          this.__searchParams.value.forEach((item) => {
            searchParamsList.push(item);
          });
          for (let index = 0; index < searchParamsList.length; index++) {
            const item = searchParamsList[index];
            if (item.type) {
              if (item.type === "same") {
                if (typeof item.value === "string" || typeof item.value === "number" || typeof item.value === "boolean")
                  return urlInst.search === item.value.toString();
                else throw new TypeError("search value should be string、number、boolean by type " + item.type);
              } else if (item.type === "startsWith") {
                if (typeof item.value === "string" || typeof item.value === "number" || typeof item.value === "boolean")
                  return urlInst.search.startsWith(item.value.toString());
                else throw new TypeError("search value should be string、number、boolean by type " + item.type);
              } else if (item.type === "endsWith") {
                if (typeof item.value === "string" || typeof item.value === "number" || typeof item.value === "boolean")
                  return urlInst.search.endsWith(item.value.toString());
                else throw new TypeError("search value should be string、number、boolean by type " + item.type);
              } else if (item.type === "includes") {
                if (typeof item.value === "string" || typeof item.value === "number" || typeof item.value === "boolean")
                  return urlInst.search.includes(item.value.toString());
                else throw new TypeError("search value should be string、number、boolean by type " + item.type);
              } else if (item.type === "match") {
                if (item.value instanceof RegExp) return item.value.test(urlInst.search);
                else if (
                  typeof item.value === "string" ||
                  typeof item.value === "number" ||
                  typeof item.value === "boolean"
                )
                  return urlInst.search.match(item.value.toString());
                else throw new TypeError("search value should be RegExp、string、number、boolean by type " + item.type);
              } else throw new TypeError("search type should be same, startsWith, endsWith, includes, match");
            } else if (typeof item.name === "string") {
              let value = item.value;
              if (
                value == null ||
                typeof value === "string" ||
                typeof value === "number" ||
                typeof value === "boolean"
              ) {
                value = value == null ? void 0 : value.toString();
                if (!urlInst.searchParams.has(item.name, value)) {
                  flag = false;
                  break;
                }
              } else if (value instanceof RegExp) {
                const targetValue = urlInst.searchParams.get(item.name);
                if (targetValue) {
                  if (!value.test(targetValue)) {
                    flag = false;
                    break;
                  }
                } else {
                  flag = false;
                  break;
                }
              } else
                throw new TypeError("searchParams value should be string, RegExp, boolean, number, null, undefined");
            } else if (item.name instanceof RegExp) {
              let targetKey = void 0;
              let targetValue = void 0;
              urlInst.searchParams.forEach((__value__, __key__) => {
                if (!targetKey && __key__.match(item.name)) {
                  targetKey = __key__;
                  targetValue = __value__;
                }
              });
              if (targetKey) {
                let value = item.value;
                if (value == null) {
                } else if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
                  value = value.toString();
                  flag = value === targetValue;
                  if (!flag) break;
                } else if (value instanceof RegExp) {
                  if (targetValue) {
                    if (!value.test(targetValue)) {
                      flag = false;
                      break;
                    }
                  } else {
                    flag = false;
                    break;
                  }
                } else
                  throw new TypeError("searchParams value should be string, RegExp, boolean, number, null, undefined");
              } else {
                flag = false;
                break;
              }
            } else throw new TypeError("searchParams name should be string or RegExp");
          }
          return flag;
        },
        () => {
          return check("hash", this.__hash);
        },
      ].every((it) => it());
    }
  };
  var RouterUtil = {
    host(host, href) {
      return RouterUtil.builder(href).host(host);
    },
    hostName(name, href) {
      return RouterUtil.builder(href).hostName(name);
    },
    search(value, href) {
      return RouterUtil.builder(href).search(value);
    },
    seachParams(name, value, href) {
      return RouterUtil.builder(href).searchParams(name, value);
    },
    pathname(name, href) {
      return RouterUtil.builder(href).pathname(name);
    },
    protocol(protocol, href) {
      return RouterUtil.builder(href).protocol(protocol);
    },
    hash(hash, href) {
      return RouterUtil.builder(href).hash(hash);
    },
    builder(href) {
      return new RouterBuilder(href);
    },
  };
  var SearchEngineRouter = {
    isBaidu() {
      return RouterUtil.builder()
        .hostNameMatch(/^(ipv6|www|www1|m).baidu.com$/)
        .r();
    },
    isBaiduHome() {
      return this.isBaidu() && RouterUtil.builder().pathname("/").r();
    },
    isBaiduSearch() {
      return this.isBaidu() && RouterUtil.builder().pathname("/s").r();
    },
    isGoogle() {
      return RouterUtil.builder().hostNameIncludes("google.com").r();
    },
    isGoogleHome() {
      return this.isGoogle() && RouterUtil.builder().pathname("/").or().pathname("/webhp").r();
    },
    isGoogleSearch() {
      return this.isGoogle() && RouterUtil.builder().pathname("/search").r();
    },
    isBing() {
      return RouterUtil.builder()
        .hostNameMatch(/.*.bing.(com|net)$/)
        .r();
    },
    isBingSearch() {
      return this.isBing() && RouterUtil.builder().pathname("/search").r();
    },
  };
  var ConcurrencyAsyncQueue = class {
    queue;
    runningCount;
    concurrency;
    intervalTime;
    constructor(concurrency = 1, intervalTime = 300) {
      this.queue = [];
      this.concurrency = concurrency;
      this.intervalTime = intervalTime;
      this.runningCount = 0;
    }
    enqueue(task) {
      this.queue.push(task);
      this.runNext();
    }
    async runNext() {
      while (this.runningCount < this.concurrency && this.queue.length > 0) {
        this.runningCount++;
        const task = this.queue.shift();
        try {
          await task();
          if (this.intervalTime > 0) await new Promise((resolve) => setTimeout(resolve, this.intervalTime));
        } catch (error) {
          console.error(error);
        } finally {
          this.runningCount--;
          this.runNext();
        }
      }
    }
  };
  var RequestQueue = class {
    queue = [];
    activeCount = 0;
    maxConcurrent;
    waitTime;
    consumers = new Set();
    constructor(options) {
      this.maxConcurrent = options.maxConcurrent;
      this.waitTime = options.waitTime ?? 0;
    }
    subscribe(task) {
      let resolve;
      let reject;
      const promise = new Promise((res, rej) => {
        resolve = res;
        reject = rej;
      });
      const wrappedTask = async () => {
        try {
          const result = await task();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      };
      this.queue.push(wrappedTask);
      this.consume();
      return promise;
    }
    consume() {
      while (this.activeCount < this.maxConcurrent && this.queue.length > 0) {
        const task = this.queue.shift();
        this.activeCount++;
        const consumerPromise = (async () => {
          try {
            if (this.waitTime > 0) await this.delay(this.waitTime);
            await task();
          } catch (error) {
            console.error("请求执行出错:", error);
          } finally {
            this.activeCount--;
            this.consume();
          }
        })();
        this.consumers.add(consumerPromise);
        consumerPromise.finally(() => this.consumers.delete(consumerPromise));
      }
    }
    async drain() {
      while (this.queue.length > 0 || this.activeCount > 0)
        if (this.consumers.size > 0) await Promise.race(this.consumers);
        else await this.delay(0);
    }
    delay(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }
  };
  var queue = new RequestQueue({
    maxConcurrent: 1,
    waitTime: 500,
  });
  var WebsiteCheck = {
    async baiduHaoma(url) {
      return await queue.subscribe(async () => {
        const response = await httpx.post("https://haoma.baidu.com/haoma/business/domain/landpage", {
          data: { url },
          headers: {
            "Content-Type": "application/json;charset=UTF-8",
            Origin: "https://cloud.baidu.com",
            Referer: `https://cloud.baidu.com/product-s/website-security?s=${url}`,
          },
        });
        if (!response.isSuccess) return;
        const data = utils$1.toJSON(response.data.responseText);
        if (data.code != 200) {
          log.error(response);
          qmsg.default.error(data.message || "未知错误");
          return;
        }
        return {
          isHttp: utils$1.isNull(data.data.ssl_expires),
          domain: data.data.domain,
        };
      });
    },
  };
  var BaiduSearchResult = {
    init() {
      Panel.execMenuOnce(
        [
          "baidu-search-optimizationResult-enable",
          "baidu-search-optimizationResult-redirect",
          "baidu-search-optimizationResult-addFavicon",
          "baidu-search-optimizationResult-markUnsafeLink",
        ],
        (config) => {
          const [enable, redirect, addFavicon, markUnsafeLink] = config.value;
          if (!enable) return;
          if (redirect || addFavicon || markUnsafeLink)
            return this.searchResultOptimization({
              removeAds: !!Panel.getValue("baidu-search-removeAds"),
              redirect,
              addFavicon,
              markUnsafeLink,
            });
        },
        void 0,
        void 0,
        true
      );
    },
    searchResultOptimization(config) {
      log.info(`搜索结果优化`, config);
      const requestQueue = new ConcurrencyAsyncQueue(1, 150);
      const isTransferLink = (url) => {
        try {
          const urlInst = new URL(url);
          if (urlInst.hostname === "www.baidu.com" && urlInst.pathname === "/link" && urlInst.searchParams.has("url"))
            return true;
        } catch {}
        return false;
      };
      const lockFn = new utils$1.LockFunction(() => {
        $$("#content_left > div:not([data-stop-direct])").forEach(async ($result) => {
          if (config.removeAds && domUtils.selector('.se_st_footer:contains("广告")', $result)) {
            $result.remove();
            return;
          }
          const $title =
            $result.querySelector("a.sc-link[href]") ||
            $result.querySelector(".c-title a[href]") ||
            $result.querySelector("a.cosc-title-a[href]") ||
            $result.querySelector('[class*="c-line-"] > a[href][class^="title_"]') ||
            $result.querySelector("h3.c-gap-bottom-small > a[href]");
          if (!$title) {
            $result.setAttribute("data-no-title", "1");
            return;
          }
          const mu = $result.getAttribute("mu");
          const realLinkList = [];
          if (typeof mu === "string") realLinkList.push(mu);
          const feedbackStr = $result.querySelector(".cosc-feedback[data-feedback]")?.getAttribute("data-feedback");
          if (feedbackStr) {
            const feedback = utils$1.toJSON(feedbackStr);
            if (typeof feedback.url === "string") realLinkList.push(feedback.url);
          }
          let isMustRequestFinalUrl = false;
          let realLink = realLinkList.find((url) => {
            try {
              const linkInst = new URL(url);
              if (linkInst.hostname === "nourl.ubs.baidu.com" || linkInst.hostname.endsWith(".lightapp.baidu.com"))
                return;
              if (linkInst.hostname === "agents.baidu.com") {
                isMustRequestFinalUrl = true;
                return;
              }
              if (isTransferLink(url)) return;
            } catch {}
            return url;
          });
          const titleUrl = $title.href?.trim();
          if (!realLink) {
            const requestAttr = "data-direct-http-request-ing";
            if ($title.hasAttribute(requestAttr)) return;
            else if (isTransferLink(titleUrl) || isMustRequestFinalUrl) {
              const requestFinalUrlAttr = "data-request-final-url";
              if ($title.hasAttribute(requestFinalUrlAttr)) realLink = $title.getAttribute(requestFinalUrlAttr);
              else {
                $title.setAttribute(requestAttr, "true");
                requestQueue.enqueue(async () => {
                  const response = await httpx.get(titleUrl.replace(/^http:\/\//, "https://"), {
                    fetch: false,
                    allowInterceptConfig: false,
                  });
                  $title.removeAttribute(requestAttr);
                  if (!response.status) return;
                  let finalUrl = response.data.finalUrl;
                  if (isTransferLink(finalUrl)) {
                    const url = response.data.responseText.match(/.location.replace\("(.+?)"\)/)?.[1];
                    if (url && !isTransferLink(url)) finalUrl = url;
                    return;
                  }
                  $title.setAttribute(requestFinalUrlAttr, finalUrl);
                });
                return;
              }
            } else return;
          }
          $result.setAttribute("data-stop-direct", "true");
          if (config.redirect && isTransferLink(titleUrl)) {
            $title.href = realLink;
            $title.setAttribute("data-before-url", titleUrl);
            $result.setAttribute("data-before-url", titleUrl);
          }
          if (config.addFavicon) {
            const $ico = domUtils.createElement("img");
            $ico.className = "website-ico";
            $ico.loading = "lazy";
            try {
              const realLinkInst = new URL(realLink);
              realLinkInst.protocol = "https:";
              $ico.src = `${realLinkInst.origin}/favicon.ico`;
              if (!realLinkInst.hostname.endsWith(".baidu.com")) $ico.crossOrigin = "anonymous";
              domUtils.prepend($title, $ico);
              domUtils.css($title, {
                display: "flex",
                "align-items": "center",
              });
              domUtils.on(
                $ico,
                "error",
                () => {
                  $ico.remove();
                },
                { once: true }
              );
            } catch {}
          }
          if (config.markUnsafeLink)
            try {
              const realInst = new URL(realLink);
              if (realInst.protocol == "http:" && !realInst.hostname.endsWith("baidu.com")) {
                const haomaResult = await WebsiteCheck.baiduHaoma(realLink);
                if (haomaResult && haomaResult.isHttp) {
                  domUtils.prepend(
                    $title,
                    `
                <svg class="extra-gm-icon" viewBox="0 0 1102 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" style="margin-right: 4px;float: left;"><path d="M1079.847385 767.133538l-389.513847-690.845538c-62.621538-101.651692-215.197538-101.769846-277.858461 0l-389.513846 690.806154c-64 103.896615 13.469538 235.441231 138.870154 235.441231H940.898462c125.282462 0 202.909538-131.426462 138.909538-235.401847zM551.384615 877.843692c-35.603692 0-64.590769-27.963077-64.590769-62.345846 0-34.343385 28.987077-62.306462 64.590769-62.306461 35.603692 0 64.590769 27.963077 64.59077 62.306461 0 34.382769-28.987077 62.345846-64.59077 62.345846z m64.59077-249.304615c0 34.343385-28.987077 62.306462-64.59077 62.306461-35.603692 0-64.590769-27.963077-64.590769-62.345846V316.849231c0-34.382769 28.987077-62.345846 64.590769-62.345846 35.603692 0 64.590769 27.963077 64.59077 62.345846v311.650461z" fill="#ED4662" p-id="6187"></path></svg>
              `
                  );
                  domUtils.css($title, {
                    color: "#ecb3b3 !important",
                    "text-decoration": "line-through !important",
                  });
                }
              }
            } catch {}
        });
      });
      const observer = utils$1.mutationObserver(document, {
        config: {
          subtree: true,
          childList: true,
          attributes: true,
        },
        immediate: true,
        callback: () => {
          lockFn.run();
        },
      });
      return [
        addStyleWithEnd(`
          img.website-ico{
            width: 1em;
            height: 1em;
            object-fit: contain;
            margin-right: 4px;
            float: left;
          }
          #content_left a.sc-link:has(img.website-ico){
            display: inline-flex !important;
          }
        `),
        () => {
          observer.disconnect();
        },
        config.removeAds
          ? addBlockCSSWithEnd("#content_left > div:has(.ec-tuiguang)", "#content_left > div:has(.c-recomm-wrap)")
          : null,
      ];
    },
  };
  var BaiduSearch = {
    init() {
      Panel.execMenuOnce("baidu-search-removeAds", () => {
        return this.removeAds();
      });
      Panel.execMenuOnce("baidu-search-removeRightPanel", () => {
        return this.removeRightPanel();
      });
      Panel.execMenuOnce("baidu-search-removeEveryOneSearch", () => {
        return this.removeEveryOneSearch();
      });
      Panel.execMenuOnce("baidu-search-removeRelatedSearch", () => {
        return this.removeRelatedSearch();
      });
      Panel.execMenuOnce("baidu-search-removeSelectTextDialog", () => {
        return this.removeSelectTextDialog();
      });
      Panel.execMenuOnce(
        ["baidu-search-showOptimization-enable", "baidu-search-showOptimization-mode"],
        (config) => {
          const [enable, mode] = config.value;
          if (!enable) return;
          if (utils$1.isNull(mode)) return;
          return this.searchResultShowOptimization(mode);
        },
        void 0,
        void 0,
        true
      );
      Panel.execMenuOnce(
        [
          "baidu-search-ownBackgroundImage-enable",
          "baidu-search-ownBackgroundImage-url",
          "baidu-search-ownBackgroundImage-opacity",
        ],
        (config) => {
          const [enable, url, opacity] = config.value;
          if (!enable) return;
          if (utils$1.isNull(url)) return;
          if (!opacity) return;
          return this.ownBackgroundImage({
            enable,
            url,
            opacity,
          });
        },
        void 0,
        void 0,
        true
      );
      BaiduSearchResult.init();
      domUtils.onReady(() => {
        Panel.execMenuOnce("baidu-search-firstResultOfficial", () => {
          return this.firstResultOfficial();
        });
      });
    },
    removeAds() {
      log.info(`移除广告`);
      return addBlockCSSWithEnd(
        "#top-ad",
        '#content_left .result-op[tpl="uer_feedback"]',
        "#content_left > div:has(.tenon_pc_material)"
      );
    },
    async firstResultOfficial() {
      log.info(`首个结果优先显示「官方」`);
      const lockFn = new utils$1.LockFunction(async () => {
        const $official = await domUtils.waitNode(
          '#content_left>div:has([class^="suffix-icon"] a[href*="aiqicha.baidu.com/feedback/official?"])',
          1e4
        );
        if ($official) {
          const $contentLeft = $official.closest("#content_left");
          if ($contentLeft) domUtils.prepend($contentLeft, $official);
          else qmsg.default.error("未找到#content_left");
        }
      });
      const observer = utils$1.mutationObserver(document, {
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
    removeRightPanel() {
      log.info(`移除右侧栏`);
      return addBlockCSSWithEnd("#content_right");
    },
    removeEveryOneSearch() {
      log.info(`移除大家都在搜`);
      return addBlockCSSWithEnd('.result-op[tpl="recommend_list"]');
    },
    removeRelatedSearch() {
      log.info(`移除相关搜索`);
      return addBlockCSSWithEnd(".result-molecule:has(#rs_new)");
    },
    removeSelectTextDialog() {
      log.info(`移除选中文本弹窗`);
      return addBlockCSSWithEnd("#wrapper_wrapper > .selected-search-box");
    },
    searchResultShowOptimization(mode) {
      log.info(`搜索结果显示优化: ` + mode);
      const resultContainerCSS = (resultCardCSSText, contentLeftCSSText) => {
        return `
        #container #content_left{
        & > .c-container,
        & > .new-pmd,
        & > .c-group-wrapper{
          ${resultCardCSSText}
        }

        ${contentLeftCSSText || ""}
      }
      `;
      };
      const result = [
        addStyleWithEnd(
          resultContainerCSS(
            "",
            `
          /* AI回答结果变成滚动条形式 */
          & .cosc-card-content [class^="fold-content_"]{
            min-height: unset !important;
            overflow: auto !important;
          }
          /* 隐藏展开按钮 */
          & .cosc-card-content [class^="wenda-general-fold-switch_"]{
            display: none !important;
          }
          /* 百度百科内容不换行 */
          & .c-row[class*="card-normal_"]{
            display: inline-flex;
          }
      `
          )
        ),
        addStyleWithEnd(`
        #wrapper #head{
            background: rgba(248, 248, 248, 0.4) !important;
            border-bottom: none;
            backdrop-filter: blur(10px);
        }
      `),
      ];
      const titleHoverCSS = resultContainerCSS(`
      & a.cosc-title-a,
      & .c-title a[href],
      & [class*="_sc-title"] a.sc-link,
      & [class*="c-line-"]:has(> a[href][class^="title_"]) {
          position: relative;

          &,
          & span,
          & p.sc-paragraph{
              text-decoration: none !important;
          }
          /* 如果插入了图标，要保持图标和标题垂直居中 */
          &:has(>img.website-ico),
          &:has(>svg){
            line-height: 1;
            float: inline-end;
            
            & span{
              display: inline-flex;
            }
          }
          &:hover:after {
              left: 0;
              width: 100%;
              transition: width 350ms;
          }

          &:after {
              content: "";
              position: absolute;
              border-bottom: 2px solid #3476d2;
              bottom: 0px;
              left: 100%;
              width: 0;
              transition: width 350ms, left 350ms;
              left: 0;
          }
      }
    `);
      const centerCSS = `
      #container{
          margin: 0px auto !important;
          width: auto !important;
      }
      #container #content_left{
          width:  100% !important;
          margin: unset;
          justify-self: center;
          float: unset;
      }
      ${resultContainerCSS(`
        &{
          width: 100%;
        }
        /* 内容宽度适配 */
        & .c-row .c-span-last[class*="content_"]{
          width: auto;
          float: unset;
        }
        & .cosc-card-content [class*="company-info_"]{
          width: 100%;
        }
      `)}
      /* 顶部输入框居中 */
      .head_wrapper .s_form,
      .input-head-wrapper [class^="head-left_"]{
        width: unset;
        padding: unset;
        justify-self: center;
        margin: 0 auto;
      }
      #s_tab_inner{
        padding: 0 !important;
        justify-self: center;
      }
      #image-search-header [class^="input-container-"]{
        margin: 0 auto !important;
      }

      #header_top_bar{
        margin: 0 auto;
      }
      /* 顶部的搜索结果涉及价格仅作参考，请以商家官网为准 */
      #content_left > div:first-child:not(:has(*)) {
        text-align: center;
      }
      /* 抱歉，未找到相关结果 */
      #container .content_none{
        float: unset;
        margin: 0 auto;
      }
      /* 页码居中 */
      #page [class^="page-inner"]{
        width: min-content !important;
        padding-left: 0px !important;
        margin: 0 auto;
      }
      /* 底部 */
      #foot .foot-inner{
        width: unset !important;
        justify-self: center !important;
      }
      #foot .foot-inner #help{
        margin: 0 !important;
      }

      `;
      const resultCardCSSText = resultContainerCSS(
        `
        &{
          padding: 15px 20px;
          margin: 0 0 30px 0;
          border-radius: 8px;
          background: #fff;
          box-sizing: border-box;
          border: 1px solid rgba(0, 0, 0, 0.1);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        
        /* AI总结卡片 样式移除 */
        & [class*="card-border"]{
          border: none;
          border-radius: 0px;
        }
        & [class*="card-border"] [class^="baikan-card-header"]{
          background: none;
        }
        /* 标题背景色 */
        & a.sc-link[href],
        & .c-title a[href],
        & [class*="title-box_"],
        & [class*="c-line-"]:has(> a[href][class^="title_"]),
        & [class*="title-container_"]:has(>.cosc-title a.cosc-title-a),
        & .cosc-card .cosc-title a.cosc-title-a{
            background: #f8f8f8;
            width: 100%;
            max-width: unset;
            margin: 0px -20px;
            padding: 5px 20px;
        }
        /* 标题宽度适配（撑满） */
        & [class*="c-line-"] > a[href][class^="title_"],
        & [class*="title-container_"] >.cosc-title a.cosc-title-a{
          width: 100%;
          max-width: unset;
          display: inline-flex !important;
        }
        /* 标题容器高度适配 */
        & [class*="title-wrapper"] {
          &{
            margin-bottom: 8px;
          }
          & [class*="title-box"],
          & [class*="title-box"] h3.cosc-title{
            margin-bottom: 0px;
            padding-bottom: 0px;
          }
        }

        /* 标题移除省略号 */
        & .c-title a,
        & a.cosc-title-a{
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
          width: 100%;
        }
    `,
        `
      /* 您要找的是不是 xxx */
      .result-molecule.hit-toptip > .c-gap-bottom-large{
        margin-bottom: 0px;
      }
      /* 没有找到该URL。您可以直接访问 xxx */
      .result-molecule > .hit_top_new.res-border-bottom{
        &,
        & [class*="gap-bottom-small"]{
          margin-bottom: 0px;
          border: 0px;
        }
      }
      /* 顶部的百度AI 大型卡片容器 */
      .c-group-wrapper{
        margin: 0px 0px 30px 0px !important;

        & > .c-container,
        & > .new-pmd{
          padding: 0px !important;
          width: 100% !important;
        }
      }
    `
      );
      const moreColumnCSS = resultContainerCSS(
        `
       & .c-row[class*="source_"]:has(a),
       & .cos-row [class*="source-pc_"]{
          position: relative;
        }
      `,
        `
      &{
        display: grid;
        grid-gap: 0 20px;
        grid-template-columns: repeat(2, 48%);
        grid-template-areas: "xmain xmain";
        margin: 0 auto;
        position: relative;
        padding-left: 2%;
        float: unset;
        width: 90%;
        max-width: 1400px;
        margin-bottom: 30px;
      }
    `
      );
      result.push(addStyleWithEnd(resultCardCSSText), addStyleWithEnd(titleHoverCSS));
      if (mode === "single-center")
        result.push(
          addStyleWithEnd(centerCSS),
          addStyleWithEnd(`
        #container #content_left{
          & > div:not(:empty)[class]{
            width: 55%;
            justify-self: center;
          }
        }
      `)
        );
      else if (mode === "double-column-center")
        result.push(
          addStyleWithEnd(moreColumnCSS),
          addStyleWithEnd(centerCSS),
          addBlockCSSWithEnd(`
        #container #content_left{
          &>div:not(:empty){
            max-width: 100%;
          }
        }
        `)
        );
      else if (mode === "three-column-center")
        result.push(
          addStyleWithEnd(moreColumnCSS),
          addStyleWithEnd(centerCSS),
          addStyleWithEnd(`
        #container #content_left{
          grid-template-columns: repeat(3, 33.3%);
          grid-template-areas: "xmain xmain xmain";
          &>div:not(:empty){
            max-width: 100%;
          }
        }
      `)
        );
      else if (mode === "four-column-center")
        result.push(
          addStyleWithEnd(moreColumnCSS),
          addStyleWithEnd(centerCSS),
          addStyleWithEnd(`
        #container #content_left{
          grid-template-columns: repeat(4, 25%);
          grid-template-areas: "xmain xmain xmain xmain";
          &>div:not(:empty){
            max-width: 100%;
          }
        }
      `)
        );
      else log.error(`不支持的搜索结果显示模式: ` + mode);
      return result;
    },
    ownBackgroundImage: (config) => {
      log.info(`自定义背景图`);
      return addStyleWithEnd(`
      body:before {
        pointer-events: none;
        position: fixed;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        content: "";
        background-image: url("${config.url.trim()}");
        background-size: 100% auto;
        opacity: ${config.opacity ?? 0.8};
      }
    `);
    },
  };
  var BaiduHome = {
    init() {
      Panel.execMenuOnce("baidu-search-home-simplifyTheHomepage", () => {
        return this.simplifyTheHomepage();
      });
    },
    simplifyTheHomepage() {
      log.info(`精简首页`);
      return addBlockCSSWithEnd("#chat-input-extension", "#s-hotsearch-wrapper");
    },
  };
  var Baidu = {
    init() {
      if (SearchEngineRouter.isBaiduSearch()) {
        log.info(`百度 - 搜索`);
        BaiduSearch.init();
      } else if (SearchEngineRouter.isBaiduHome()) {
        log.info(`百度 - 首页`);
        BaiduHome.init();
      }
    },
  };
  var BingSearch = {
    init() {
      Panel.execMenuOnce("bing-search-removeAds", () => {
        return this.removeAds();
      });
      Panel.execMenuOnce("bing-search-removeSelectTextDialog", () => {
        return this.removeSelectTextDialog();
      });
      Panel.execMenuOnce("bing-search-removeInputPrediction", () => {
        return this.removeInputPrediction();
      });
      Panel.execMenuOnce("bing-search-removeInputHistory", () => {
        return this.removeInputHistory();
      });
      Panel.execMenuOnce("bing-search-removeInputHistory-relatedToRecentSearches", () => {
        return this.removeInputHistoryAndRelatedToRecentSearches();
      });
      Panel.execMenuOnce("bing-search-removeRightMoreSearchResult", () => {
        return this.removeRightMoreSearchResult();
      });
      Panel.execMenuOnce("bing-search-removeCopilotSearch", () => {
        return this.removeCopilotSearch();
      });
      Panel.execMenuOnce("bing-search-removeBottomFloatingToolbar", () => {
        return this.removeBottomFloatingToolbar();
      });
      Panel.execMenuOnce("bing-search-removeOtherUserSearch", () => {
        return this.removeOtherUserSearch();
      });
      Panel.execMenuOnce("bing-search-removeTopLeftAreaSwtich", () => {
        return this.removeTopLeftAreaSwtich();
      });
      Panel.execMenuOnce("bing-search-removeTopRightAccountSetting", () => {
        return this.removeTopRightAccountSetting();
      });
      Panel.execMenuOnce("bing-search-removeAboutAnyResultsTip", () => {
        return this.removeAboutAnyResultsTip();
      });
      Panel.execMenuOnce("bing-search-removeBottomPartOfSearchResultTip", () => {
        return this.removeBottomPartOfSearchResultTip();
      });
      Panel.execMenuOnce("bing-search-removeBottomRightCopyright", () => {
        return this.removeBottomRightCopyright();
      });
      Panel.execMenuOnce(
        ["bing-search-showOptimization-enable", "bing-search-showOptimization-mode"],
        (config) => {
          const [enable, mode] = config.value;
          if (!enable) return;
          if (utils$1.isNull(mode)) return;
          return this.searchResultShowOptimization(mode);
        },
        void 0,
        void 0,
        true
      );
      Panel.execMenuOnce(
        [
          "bing-search-ownBackgroundImage-enable",
          "bing-search-ownBackgroundImage-url",
          "bing-search-ownBackgroundImage-opacity",
        ],
        (config) => {
          const [enable, url, opacity] = config.value;
          if (!enable) return;
          if (utils$1.isNull(url)) return;
          if (!opacity) return;
          return this.ownBackgroundImage({
            enable,
            url,
            opacity,
          });
        },
        void 0,
        void 0,
        true
      );
      Panel.execMenuOnce("bing-search-removeResultYouMayLikeSearch", () => {
        return this.removeResultYouMayLikeSearch();
      });
      Panel.execMenuOnce("bing-search-removeResultRelatedSearch", () => {
        return this.removeResultRelatedSearch();
      });
    },
    removeAds() {
      return addBlockCSSWithEnd(
        "#b_bnp_bopc",
        "#b_topw:has(.b_ad)",
        "#b_results .b_ad",
        "#b_results .b_algo:has(.jrwmcyhr)",
        ".b_vfly_c",
        "#b_results .b_mop:has(.b_mrwu_c)",
        "#b_content #b_pole"
      );
    },
    removeSelectTextDialog() {
      log.info(`移除选中文本的弹窗`);
      return addBlockCSSWithEnd('#qs_searchBoxOuter[role="dialog"]');
    },
    removeInputPrediction() {
      log.info(`移除输入预测`);
      return addStyleWithEnd(`
    #b_header{
      & #sa_ul ~ * {
          display: none !important;
      }

      & #sa_ul {
          width: 100% !important;
      }

      & #sb_form {
          max-width: 600px;
          white-space: nowrap;
          & input.b_searchbox {
              width: 500px;
          }
      }
    }
    `);
    },
    removeInputHistory() {
      log.info(`移除输入历史记录`);
      return addBlockCSSWithEnd(
        "#b_header #sa_ul #sa_hs_block",
        "#sw_as #sa_ul:has(#sa_hs_block):not(:has(#sa_sug_block))"
      );
    },
    removeInputHistoryAndRelatedToRecentSearches() {
      log.info(`移除输入历史记录 - 与最近的搜索相关`);
      return addBlockCSSWithEnd("#b_header #sa_ul #sa_sse_block");
    },
    removeRightMoreSearchResult() {
      log.info(`移除右侧更多搜索结果`);
      return addBlockCSSWithEnd("#b_content aside");
    },
    removeCopilotSearch() {
      log.info(`移除Copilot Search`);
      return addBlockCSSWithEnd(
        "#b_content .b_ans:has(.cht_container)",
        '#b_content .b_ans:has(.answer_container[aria-label*="Copilot 搜索"])'
      );
    },
    removeResultRelatedSearch() {
      log.info(`移除「相关搜索」`);
      return addBlockCSSWithEnd('.b_inline_ajax_rs:has([aria-label*="相关搜索"])');
    },
    removeResultYouMayLikeSearch() {
      log.info(`移除「你可能喜欢的搜索」`);
      return addBlockCSSWithEnd(".b_ans:has(#brsv3)");
    },
    removeBottomFloatingToolbar() {
      log.info(`移除底部悬浮的工具栏`);
      return addBlockCSSWithEnd("#b_bop_cs_sb_place");
    },
    removeOtherUserSearch() {
      log.info(`移除「其他用户还搜索过/其他用户还问了以下问题」`);
      return addBlockCSSWithEnd(
        '#b_results .b_ans:has(a[aria-label*="还搜索"])',
        '#b_results .b_algo:has(a[aria-label*="还搜索"])',
        "#b_results .b_ans:has(#df_listaa)",
        '#b_results .b_inline_ajax_rs:has(a[aria-label*="还搜索"])'
      );
    },
    removeTopLeftAreaSwtich() {
      log.info(`移除左上角 国内版/国际版`);
      return addBlockCSSWithEnd("#est_switch");
    },
    removeTopRightAccountSetting() {
      log.info(`移除右上角 帐户奖励和偏好设置`);
      return addBlockCSSWithEnd("#id_h");
    },
    removeAboutAnyResultsTip() {
      log.info(`移除约xxx个结果`);
      return addBlockCSSWithEnd("#b_tween");
    },
    removeBottomPartOfSearchResultTip() {
      log.info(`移除底部 部分搜索结果未予显示`);
      return addBlockCSSWithEnd('#b_results li.b_msg:has(a[href*="microsoft.com/fwlink"])');
    },
    removeBottomRightCopyright() {
      log.info(`移除底部右下角 备案信息`);
      return addBlockCSSWithEnd("#b_footer");
    },
    searchResultShowOptimization(mode) {
      const result = [
        addBlockCSSWithEnd(`
        header#b_header[style*="top"][role="banner"]{
            background: rgba(248, 248, 248, 0.4) !important;
            border-bottom: none !important;
            backdrop-filter: blur(10px);
            top: 0px !important;
        }
        /* auto是在顶部，0是滚动到下面 */
        body:not([class*="b_pinhead"]) header#b_header[style*="top"][role="banner"]{
            position: relative;
            z-index: 50;
        }
      `),
      ];
      const centerCSS = `
      #b_header {
          /* 输入框居中 */
          & #sb_form {
              display: block;
              justify-self: center;
              position: relative;


              /* 仅让输入框居中，左边的logo图标在里面会造成视觉上的不居中 */
              /* 这时候需要让logo移出文档流 */
              & .b_logoArea{
                left: 0;
                position: absolute;
                transform: translateX(-64px);
                margin-left: 0;
                margin-right: 0;
                vertical-align: unset;
                margin-top: 0px;
                place-self: center;
              }
          }

          /* 搜索结果类型居中 */
          & nav.b_scopebar {
              margin: 11px;
              justify-self: center;
          }
      }

      #b_content {
          padding: 0;

          /* 顶部某个网站的快捷功能 */
          & #b_pole{
            justify-items: center;
          }
          /* 约 xxx个结果 居中 */
          & #b_tween {
              text-align: center;
              padding: 0;
              margin: 10px;
          }
          /* 搜索结果居中 */
          & #b_results,
          & #b_mcw {
              display: block;
              justify-self: center;
              max-width: 1400px;
              width: auto;
              margin: 32px 0px 0px 0px !important;
          }
          /* 未登录的情况下 b_results会在 b_widemop_layout内，而b_widemop_layout会被设置为grid*/
          & .b_widemop_layout:has(#b_results){
            display: block !important;
          }
      }
    `;
      const resultCardCSS = `
      #b_results,
      #b_mcw {
        & .b_ans,
        & .b_algo,
        & .b_ans.b_vidAns {
            padding: 15px 20px;
            margin-top: 0;
            margin-left: 0;
            margin-bottom: 30px;
            border-radius: 8px;
            background: #fff;
            box-sizing: border-box;
            border: 1px solid rgba(0, 0, 0, 0.1);
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05) !important;
            transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);

            /* 资讯 */
            & [id^="ACFContainer_"]{
              justify-content: center;
            }
        }
        & .b_ans,
        & .b_algo {
          & .b_vlist2col{
            justify-content: space-between;
          }
        }
        /* xxx的视频 */
        & .b_ans.b_vidAns:has(#serpvidans),
        /* xxx的图片 */
        & .b_ans.b_imgansacf{
            padding: 15px 20px !important;
        }
        /* 页码 */
        & .b_pag{
            justify-self: center;
        }
      }
      /* 顶部的特殊搜索结果卡片宽度溢出适配 */
      #b_mcw #b_wpt_container{
        width: 100% !important;
      }
      /* 搜索结果顶部的 包含xx结果 是否只需要 xxx 的结果 */
      /* 这个屏蔽好了，不好弄宽度 */
      #b_suptop .b_ans{
        display: none !important;
      }
    `;
      const moreColumnCSS = `
      #b_content {
          & #b_results{
            display: grid;
            grid-template-columns: repeat(2, 48%);
            grid-gap: 0 20px;
            grid-template-areas: "xmain xmain";
            margin: 0 auto;
            position: relative;
            padding-left: 2%;
            float: unset;
            width: 90%;
            max-width: 1400px;
            margin-bottom: 30px;
          }
      }     
    `;
      result.push(addStyleWithEnd(resultCardCSS), addStyleWithEnd(centerCSS));
      if (mode === "single-center") {
      } else if (mode === "double-column-center") result.push(addStyleWithEnd(moreColumnCSS));
      else if (mode === "three-column-center")
        result.push(
          addStyleWithEnd(moreColumnCSS),
          addBlockCSSWithEnd(`
        #b_content {
          & #b_results{
            grid-template-columns: repeat(3, 33.3%);
            grid-template-areas: "xmain xmain xmain";
          }
        }
      `)
        );
      else if (mode === "four-column-center")
        result.push(
          addStyleWithEnd(moreColumnCSS),
          addBlockCSSWithEnd(`
        #b_content {
          & #b_results{
            grid-template-columns: repeat(4, 25%);
            grid-template-areas: "xmain xmain xmain xmain";
          }
        }
      `)
        );
      return result;
    },
    ownBackgroundImage: (config) => {
      log.info(`自定义背景图`);
      return addStyleWithEnd(`
      body:before {
        pointer-events: none;
        position: fixed;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        content: "";
        background-image: url("${config.url.trim()}");
        background-size: 100% auto;
        opacity: ${config.opacity ?? 0.8};
      }
      #b_content{
        background: transparent;
      }
    `);
    },
  };
  var Bing = {
    init() {
      if (SearchEngineRouter.isBingSearch()) {
        log.info(`Bing - 搜索`);
        BingSearch.init();
      }
    },
  };
  var GoogleSearchResult = {
    init() {
      Panel.execMenuOnce(
        ["google-search-optimizationResult-enable", "google-search-optimizationResult-openBlank"],
        (config) => {
          const [enable, openBlank] = config.value;
          if (!enable) return;
          if (!openBlank) return;
          return this.searchResultOptimization({ openBlank });
        },
        void 0,
        void 0,
        true
      );
    },
    searchResultOptimization(config) {
      log.info(`搜索结果优化`, config);
      const lockFn = new utils$1.LockFunction(() => {
        const $results = [
          ...$$("#rso:not(:has(>script)) > div:not(:empty) > div[data-rpos]:not(:empty):not([data-hijack])"),
          ...$$(
            "#rso:has(>script)>div:not(:empty)>div:not(:empty):has(>div):not(:has(.related-question-pair)):not([data-hijack])"
          ),
        ];
        for (const $result of $results)
          if (config.openBlank)
            $result.querySelectorAll("a[href]:not([target='blank_'])").forEach(($link) => {
              $link.setAttribute("target", "_blank");
            });
      });
      const observer = utils$1.mutationObserver(document, {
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
          observer.disconnect();
        },
      ];
    },
  };
  var GoogleSearch = {
    init() {
      Panel.execMenuOnce("google-search-removeAds", () => {
        return this.removeAds();
      });
      Panel.execMenuOnce("google-search-removeAIOverview", () => {
        return this.removeAIOverview();
      });
      Panel.execMenuOnce("google-search-removeRightPanel", () => {
        return this.removeRightPanel();
      });
      Panel.execMenuOnce("google-search-removeRelatedSearch", () => {
        return this.removeRelatedSearch();
      });
      Panel.execMenuOnce("google-search-removeQuestions", () => {
        return this.removeQuestions();
      });
      Panel.execMenuOnce(
        ["google-search-showOptimization-enable", "google-search-showOptimization-mode"],
        (config) => {
          const [enable, mode] = config.value;
          if (!enable) return;
          if (utils$1.isNull(mode)) return;
          return this.searchResultShowOptimization(mode);
        },
        void 0,
        void 0,
        true
      );
      Panel.execMenuOnce(
        [
          "google-search-ownBackgroundImage-enable",
          "google-search-ownBackgroundImage-url",
          "google-search-ownBackgroundImage-opacity",
        ],
        (config) => {
          const [enable, url, opacity] = config.value;
          if (!enable) return;
          if (utils$1.isNull(url)) return;
          if (!opacity) return;
          return this.ownBackgroundImage({
            enable,
            url,
            opacity,
          });
        },
        void 0,
        void 0,
        true
      );
      GoogleSearchResult.init();
    },
    removeAds() {
      log.info(`移除广告`);
      const result = [addBlockCSS("#bottomads", "#b_results > .b_algo:has(.MRkD9SUpy4)")];
      const lockFn = new utils$1.LockFunction(() => {
        for (const $el of $$("#b_results > .b_algo:has(.b_caption)")) {
          const $caption = $el.querySelector(".b_caption > p");
          if ($caption) {
            if (
              getComputedStyle($caption, "::before").content.includes(
                "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAALCAYAAACOAvbOAAABzklEQVR4AYxTTUsCURQ9DCiCSmGZK93oTvcuJJTwJ6gU7sRdmyDxj7gpUSikheBC0X24EBQkUARRFCFbhC60BA1zmLi3ZmBGxR6c+965X4e5854g7Virz5mUvr+T6vU6R0VxKS2/+nyWTT6fl6rVKtNsNiv1++o4BzRGwN9qNptIp9OMh9wT3t9eUSqVmGcyOeQenzEcDjl7Mpmg0+mg1WpxfDAYoFKp8Jl6UC9O1BhFbDwew2w2IxQKIXJ5heubWyQSCebkI9jtdmw2G5TLZQQCAUSjUY47HA74/X4+U57b7dbI/FJFjKjBYIDFYtkLvV6P1WoFl8sFj8dDJTtBOev1eiumEtuK7nDQCHu9HorFIgqFAkMQBNDoZE47TUpbrhKjr9ImaLnT6UQ8HkckElHGRqOTEQ6HEYvFcHriwMf8W1WuEqMxqqJ7yHw+58vQbrfR7XYVEE+lUhiNRlzZfpnxLhsWE0UR0+kUVqtV9h/c6TJ5vV74fD4FxE0mE9ceHetwfnHGZ9mwGAnRT7XZbLL/4L5YLNBoNFCr1RQQpz77JsRi9H7ouhqNxoMihxJ0Oh329WExGkUwGMR/F12kZDLJb41qZdDbIz/Fd/X6AQAA//9+UU30AAAABklEQVQDAKyqGbrVhObvAAAAAElFTkSuQmCC"
              )
            )
              $el.remove();
          }
        }
      });
      const observer = utils$1.mutationObserver(document, {
        config: {
          subtree: true,
          childList: true,
        },
        immediate: true,
        callback: () => {
          lockFn.run();
        },
      });
      result.push(() => {
        observer.disconnect();
      });
      return result;
    },
    removeAIOverview() {
      log.info(`移除AI概览`);
      return addBlockCSS("#rcnt > div:not([role='main']):not(:empty):has([data-mcpr])");
    },
    removeRightPanel() {
      log.info(`移除右侧栏`);
      return addBlockCSS("#rhs");
    },
    removeRelatedSearch() {
      log.info(`移除用户还搜索了`);
      return addBlockCSS("#botstuff");
    },
    removeQuestions() {
      log.info(`移除相关问题`);
      return addBlockCSS("#rso > div:not(:empty) > div:has(.related-question-pair)");
    },
    searchResultShowOptimization(mode) {
      log.info(`搜索结果显示优化: ` + mode);
      const result = [
        addBlockCSS(".kp-wholepage-osrp"),
        addStyle(`
        div[style*="top"] #searchform {
            background: rgba(248, 248, 248, 0.4) !important;
            border-bottom: none;
            backdrop-filter: blur(10px)
        }
      `),
      ];
      const titleHoverCSS = `
        #rso a,
        #rso a h3 {
            text-decoration: none !important;
        }

        #rso a h3 {
            &:hover:after{
                left: 0;
                width: 100%;
                transition: width 350ms;
            }
            &:after{
                content: "";
                position: absolute;
                border-bottom: 2px solid #3476d2;
                bottom: -3px;
                left: 100%;
                width: 0;
                transition: width 350ms, left 350ms;
            }
        }

    `;
      const centerCSS =
        '\n    #rcnt{\n        display: flex !important;\n        flex-direction: column;\n        width: 80%;\n        margin: 0 auto;\n    }\n    [id^="center_"][role="main"]{\n        display: flex;\n        flex-direction: column;\n        justify-self: center;\n    }\n    #center_col:has(#rso){\n      max-width: unset;\n    }\n    /* 隐藏空结果 */\n    #rso:not(:has(>script)) > div:empty,\n    #rso:not(:has(>script)) > div:not(:has([data-rpos])),\n    #rso:has(>script)>div:not(:empty)>div:not(:has(>div)){\n        display: none;\n    }\n    /* 顶部输入框居中 */\n    #searchform{\n        display: block;\n        justify-items: center;\n\n        >div{\n            justify-content: center;\n            /* logo的偏移↓ */\n            margin-left: calc(160px + 92px + 24px + 44px);\n        }\n\n        textarea{\n            min-width: 300px;\n        }\n\n        button[type="submit"]{\n            margin-right: 2em;\n        }\n    }\n    /* 顶部搜索结果选项导航栏居中 */\n    [data-st-tgt="fb"] > div:not(:empty){\n        display: block !important;\n    }\n    [data-st-tgt="fb"] > div:not(:empty) [role="navigation"]{\n        justify-self: center;\n    }\n    [role="navigation"] [style*="overflow-x: auto"]{\n        justify-self: center;\n    }\n    /* 小提示： 限制此搜索仅展示xxx搜索结果。 详细了解如何按语言过滤搜索结果 */\n    [id^="center_"][role="main"] #taw{\n        justify-items: center;\n    }\n    \n      /* 显示更多 */\n      .RDmXvc{\n          margin: 0 !important;\n          padding: 0 !important;\n      }\n      /* 展开的遮罩元素 */\n      [aria-controls="m-x-content"][aria-expanded]{\n          width: 100%;\n          text-align: center;\n      }\n      /* 提问输入框 */\n      .wPoHPd{\n        margin: 0px !important;\n        max-width: unset !important;\n      }\n      /* 内容 */\n      .mZJni{\n        max-width: unset !important;\n      }\n    ';
      const resultCSS = `
        /* 搜索结果的样式和标题的悬浮样式 */
        #rso:not(:has(>script)) > div:not(:empty) > div[data-rpos]:not(:empty),
        #rso:has(>script)>div:not(:empty)>div:not(:empty):has(>div):not(:has(.related-question-pair)):not(:has(#bottomads)){
            width: 100% !important;
            padding: 15px 20px;
            margin-top: 0px;
            margin-bottom: 20px;
            border-radius: 5px;
            background: #fff;
            box-sizing: border-box;
            border: 1px solid rgba(0, 0, 0, 0.1);
            transition: all 0.25s cubic-bezier(0.23, 1, 0.32, 1) 0s;

            &:hover{
                border: 1px solid rgba(0, 0, 0, 0.3);
                box-shadow: 0 0 1px grey;
                -webkit-box-shadow: 0 0 1px grey;
                -moz-box-shadow: 0 0 1px gray;
            }
        }
    `;
      const moreColumnCSS = `
      #rso:not(:has(>script)),
      #rso:has(>script)>div:not(:empty){
          display: grid;
          grid-template-columns: repeat(2, 48%);
          grid-gap: 0 20px;
          grid-template-areas: "xmain xmain";
          margin: 0 auto;
          position: relative;
          padding-left: 2%;
          float: unset;
          width: 90%;
          max-width: 1400px;
          margin-bottom: 30px;
      }
      /* 高度统一 */
      #rso:not(:has(>script)) > div:not(:empty) > div[data-rpos]:not(:empty),
      #rso:has(>script)>div:not(:empty)>div:not(:empty):has(>div):not(:has(.related-question-pair)){
          height: -webkit-fill-available;
      }
    `;
      result.push(addStyle(centerCSS), addStyle(resultCSS), addStyle(titleHoverCSS));
      if (mode === "single-center")
        result.push(
          addStyle(`
        #rso{
            width: 55%;
            justify-self: center;
        }
      `)
        );
      else if (mode === "double-column-center") result.push(addStyle(moreColumnCSS));
      else if (mode === "three-column-center")
        result.push(
          addStyle(moreColumnCSS),
          addStyle(`
        #rso:not(:has(>script)),
        #rso:has(>script)>div:not(:empty){
            grid-template-columns: repeat(3, 33.3%);
            grid-template-areas: "xmain xmain xmain";
        }
      `)
        );
      else if (mode === "four-column-center")
        result.push(
          addStyle(moreColumnCSS),
          addStyle(`
        #rso:not(:has(>script)),
        #rso:has(>script)>div:not(:empty){
          grid-template-columns: repeat(4, 25%);
          grid-template-areas: "xmain xmain xmain xmain";
        }
      `)
        );
      else log.error(`不支持的搜索结果显示模式: ` + mode);
      return result;
    },
    ownBackgroundImage: (config) => {
      log.info(`自定义背景图`);
      return addStyle(`
      body:before {
        pointer-events: none;
        position: fixed;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        content: "";
        background-image: url("${config.url.trim()}");
        background-size: 100% auto;
        opacity: ${config.opacity ?? 0.8};
      }
    `);
    },
  };
  var Google = {
    init() {
      if (SearchEngineRouter.isGoogleSearch()) {
        log.info(`Google - 搜索`);
        GoogleSearch.init();
      }
      Panel.execMenuOnce("google-search-imitateBaidu", () => {
        return this.imitateBaidu();
      });
    },
    imitateBaidu() {
      log.info(`伪装百度`);
      const result = [];
      domUtils.waitNode("link[rel='icon']", 1e4).then(($link) => {
        if (!$link) return;
        const originUrl = $link.getAttribute("href");
        if (originUrl) $link.setAttribute("href", originUrl);
        $link.setAttribute("href", "https://www.baidu.com/favicon.ico");
        result.push(() => {
          if (originUrl) $link.setAttribute("href", originUrl);
        });
      });
      const baiduLogo = `data:image/png;base64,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`;
      if (SearchEngineRouter.isGoogleSearch()) {
        result.push(
          addStyle(`
        /* 输入框左边的logo替换 */
        a#logo[aria-label*="首页"][aria-label*="Google"]:has(>svg){
          width: 101px;
          height: 33px;
          background: url("${baiduLogo}");
          background-size: 100% 100%;
          background-repeat: no-repeat;
        }
        a#logo[aria-label*="首页"][aria-label*="Google"] > svg{
          display: none;
        }
      `)
        );
        const $logo = $(".logo a img");
        if ($logo) $logo.src = baiduLogo;
      } else if (SearchEngineRouter.isGoogleHome()) {
        result.push(
          addStyle(`
        *:has(>svg[aria-label="Google"]){
          background: url("data:image/png;base64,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Ukk3/Mu1H72ejW7sb7GI9dOPhi+14IT/or+LPd6ixZ9f3xj77DM9ZgyQoeGWBjrYIObNu2HTO0vn0srbcygWx8l0bCLVjaqILRWBvINEkf3+lApKJtPph6r9VrvppOik9ead2l+6UXbSj3mHh3vXjwqHm51yoaT3qHjbgkF/JvmkKqt86NAY/+QTU+9dSKU7E+kzZ7aM6FLUu+nyehU5dwnCdGXCEq0MWrfEWYh+kevpR7mBS0ILDrdTYny3JKQOxSt3sLjYI9PIkMKVISoTQ2UmDaF4LsNI7nBSMIEcvAnkIB9GEwSz/zDD2T+ZR/rBhhXVKZ9k7SDc7JfP4hTjzA5dTtEhFAoJLvF24ri55sZbN5h91XqLT75AlZmu33f1Tbcv2l/OlpKSiqgSPkEvD+16ylW+y8c9H48Mhz/LxLWzfdiwYd2RPRNVRYyiM9ir11bu9TRWd0Q+0SufC3J553DkQqOhDrlHYOrMliNicfU6wcWldPMuTX8NuUrPZE10fV5B3cTveFT1PV7m/2DNK6MsRz6smy984rPgeHJfptDlfxY5JrPImTqK6pR2Z5VuMNrqgr9yLt/f1FC5LP0cUQIIgIBeAnA49JKCHAhkgMCcOW2l7T09l5EjMJ+Km21LTwH1mlGvw3pyZJqoB4OcDGk1K/WtzOTkSc0JYZ+2TKPeEG1p5CSyRYvJMJHqWU5/LW9Uv/epg+Y5r0968P3l1aaG0SwbAQUgAAJJCcDhSIoHiSCQPQKzZu0Y0hHvOpFuykdTb8FEuqFW0VDbcOqZ8NOJK1Gk6Dg5ED3UjdxNVu7gQuygCcVtNN+nhZ70m5kimj1e6dM1K6pasleL5CUfNXdzeaQ7Po4JtVYwqZZztZrqWkFDMyOoniOoh6SE/lJ0SqF1VWvDj9qbXnZT/Vtp90PB5QaJ+15tWlmBSK7JUSMVBEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAABEAgXwj8P1QjL/BchIZ8AAAAAElFTkSuQmCC");
              background-size: 100% 100%;
              background-repeat: no-repeat;
              width: 240px;
              height: 92px;
        }
          svg[aria-label="Google"]{
            display: none
          }
        `)
        );
        domUtils.waitNodeList('input[value="Google 搜索"]', 1e4).then(($inputList) => {
          if (!$inputList) return;
          $inputList.forEach(($input) => {
            $input.setAttribute("value", "百度搜索");
          });
        });
      }
      return result;
    },
  };
  var SearchEngine = {
    init() {
      let isInit = false;
      domUtils
        .on(window, "urlchange", () => {
          if (isInit) log.info("url change => reload!!!");
          isInit = true;
          this.run();
        })
        .emit();
    },
    run() {
      if (SearchEngineRouter.isBaidu()) {
        log.info(`Baidu`);
        Baidu.init();
      } else if (SearchEngineRouter.isGoogle()) {
        log.info(`Google`);
        Google.init();
      } else if (SearchEngineRouter.isBing()) {
        log.info(`Bing`);
        Bing.init();
      }
    },
  };
  var UIInput = function (
    text,
    key,
    defaultValue,
    description,
    changeCallback,
    placeholder = "",
    inputType = "text",
    afterAddToUListCallBack,
    valueChangeCallback
  ) {
    const result = {
      text,
      type: "input",
      inputType,
      attributes: {},
      props: {},
      description,
      placeholder,
      afterAddToUListCallBack,
      getValue() {
        return this.props[PROPS_STORAGE_API].get(key, defaultValue);
      },
      callback(event, value) {
        const isValid = event.target.validity.valid;
        if (typeof changeCallback === "function") {
          if (changeCallback(event, value, isValid)) return;
        }
        this.props[PROPS_STORAGE_API].set(key, value);
        if (typeof valueChangeCallback === "function") valueChangeCallback(event, value, isValid);
      },
    };
    Reflect.set(result.attributes, ATTRIBUTE_KEY, key);
    Reflect.set(result.attributes, ATTRIBUTE_DEFAULT_VALUE, defaultValue);
    PanelComponents.initComponentsStorageApi("input", result, {
      get(key, defaultValue) {
        return Panel.getValue(key, defaultValue);
      },
      set(key, value) {
        Panel.setValue(key, value);
      },
    });
    return result;
  };
  var UISelect = function (text, key, defaultValue, data, selectCallBack, description, valueChangeCallBack) {
    const result = {
      text,
      type: "select",
      description,
      attributes: {},
      props: {},
      getValue() {
        return this.props[PROPS_STORAGE_API].get(key, defaultValue);
      },
      callback(isSelectedInfo) {
        if (isSelectedInfo == null) return;
        const value = isSelectedInfo.value;
        log.info(`选择：${isSelectedInfo.text}`);
        if (typeof selectCallBack === "function") {
          if (selectCallBack(isSelectedInfo)) return;
        }
        this.props[PROPS_STORAGE_API].set(key, value);
        if (typeof valueChangeCallBack === "function") valueChangeCallBack(isSelectedInfo);
      },
      data,
    };
    Reflect.set(result.attributes, ATTRIBUTE_KEY, key);
    Reflect.set(result.attributes, ATTRIBUTE_DEFAULT_VALUE, defaultValue);
    PanelComponents.initComponentsStorageApi("select", result, {
      get(key, defaultValue) {
        return Panel.getValue(key, defaultValue);
      },
      set(key, value) {
        Panel.setValue(key, value);
      },
    });
    return result;
  };
  var UISlider = function (
    text,
    key,
    defaultValue,
    min,
    max,
    changeCallback,
    getToolTipContent,
    description,
    step,
    valueChangeCallBack
  ) {
    const result = {
      text,
      type: "slider",
      description,
      attributes: {},
      props: {},
      getValue() {
        return this.props[PROPS_STORAGE_API].get(key, defaultValue);
      },
      getToolTipContent(value) {
        if (typeof getToolTipContent === "function") return getToolTipContent(value);
        else return `${value}`;
      },
      callback(event, value) {
        if (typeof changeCallback === "function") {
          if (changeCallback(event, value)) return;
        }
        this.props[PROPS_STORAGE_API].set(key, value);
        if (typeof valueChangeCallBack === "function") valueChangeCallBack(event, value);
      },
      min,
      max,
      step,
    };
    Reflect.set(result.attributes, ATTRIBUTE_KEY, key);
    Reflect.set(result.attributes, ATTRIBUTE_DEFAULT_VALUE, defaultValue);
    PanelComponents.initComponentsStorageApi("slider", result, {
      get(key, defaultValue) {
        return Panel.getValue(key, defaultValue);
      },
      set(key, value) {
        Panel.setValue(key, value);
      },
    });
    return result;
  };
  var UISwitch = function (
    text,
    key,
    defaultValue = false,
    clickCallBack,
    description,
    afterAddToUListCallBack,
    disabled,
    valueChangeCallBack,
    shortCutOption
  ) {
    if (shortCutOption && typeof shortCutOption.defaultValue === "object" && shortCutOption.defaultValue != null) {
      const shortCutKey = shortCutOption.key ?? key;
      shortCutOption.handler.add({
        key: shortCutKey,
        name: text,
      });
      shortCutOption.handler.shortCut.initConfig(shortCutKey, shortCutOption.defaultValue);
    }
    const result = {
      text,
      type: "switch",
      description,
      disabled,
      attributes: {},
      props: {},
      getValue() {
        return this.props[PROPS_STORAGE_API].get(key, defaultValue);
      },
      callback(event, __value) {
        const value = Boolean(__value);
        log.success(`${value ? "开启" : "关闭"} ${text}`);
        if (typeof clickCallBack === "function") {
          if (clickCallBack(event, value)) return;
        }
        this.props[PROPS_STORAGE_API].set(key, value);
        if (typeof valueChangeCallBack === "function") valueChangeCallBack(event, value);
      },
      afterAddToUListCallBack: (...args) => {
        afterAddToUListCallBack?.(...args);
        if (shortCutOption) {
          const shortCut = shortCutOption.handler.shortCut;
          const shortCutKey = shortCutOption.key ?? key;
          const [_, container] = args;
          const $leftMainText = container.target?.querySelector(".pops-panel-item-left-main-text");
          if (!$leftMainText) return;
          const renderKeyboard = () => {
            const tooltipShowText = shortCutOption.handler.shortCut.getShowText(shortCutKey, "暂未录入快捷键");
            const $wrapper = domUtils.createElement(
              "div",
              {
                className: "pops-switch-shortcut-wrapper",
                innerHTML: `
              <i class="pops-bottom-icon" is-loading="false">
                <svg viewBox="0 0 1123 1024" xmlns="http://www.w3.org/2000/svg" data-type="keyboard">
                  <path d="M1014.122186 1024H109.753483A109.753483 109.753483 0 0 1 0 914.246517V392.917471a109.753483 109.753483 0 0 1 109.753483-109.753484h904.368703a109.753483 109.753483 0 0 1 109.753484 109.753484v521.329046a109.753483 109.753483 0 0 1-109.753484 109.753483zM109.753483 370.966774a21.950697 21.950697 0 0 0-21.950696 21.950697v521.329046a21.950697 21.950697 0 0 0 21.950696 21.950696h904.368703a21.950697 21.950697 0 0 0 21.950697-21.950696V392.917471a21.950697 21.950697 0 0 0-21.950697-21.950697z"></path>
                  <path d="M687.056806 891.198285H307.309753a43.901393 43.901393 0 0 1 0-87.802787h379.747053a43.901393 43.901393 0 0 1 0 87.802787zM175.605573 803.395498a43.901393 43.901393 0 1 0 43.901394 43.901394 43.901393 43.901393 0 0 0-43.901394-43.901394zM432.428725 414.868167a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM561.937835 414.868167a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM690.349411 414.868167a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM818.760986 414.868167a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM947.172562 414.868167a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM175.605573 546.572347a43.901393 43.901393 0 1 0 43.901394 43.901394 43.901393 43.901393 0 0 0-43.901394-43.901394zM304.017149 546.572347a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM432.428725 546.572347a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM561.937835 546.572347a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM690.349411 546.572347a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM818.760986 546.572347a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM818.760986 803.395498a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM175.605573 678.276527a43.901393 43.901393 0 1 0 43.901394 43.901394 43.901393 43.901393 0 0 0-43.901394-43.901394zM304.017149 678.276527a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM432.428725 678.276527a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM561.937835 678.276527a43.901393 43.901393 0 1 0 43.901393 43.901394 43.901393 43.901393 0 0 0-43.901393-43.901394zM948.270096 803.395498a43.901393 43.901393 0 1 0 43.901394 43.901394 43.901393 43.901393 0 0 0-43.901394-43.901394z"></path>
                  <path d="M881.320472 766.079314H689.251876a43.901393 43.901393 0 0 1 0-87.802787h192.068596a21.950697 21.950697 0 0 0 21.950696-21.950696v-65.85209a43.901393 43.901393 0 0 1 87.802787 0v65.85209a109.753483 109.753483 0 0 1-109.753483 109.753483zM305.114684 502.670954H175.605573a43.901393 43.901393 0 0 1 0-87.802787h129.509111a43.901393 43.901393 0 0 1 0 87.802787zM563.03537 365.4791a43.901393 43.901393 0 0 1-43.901394-43.901394v-105.363344A109.753483 109.753483 0 0 1 628.88746 106.460879h61.461951a21.950697 21.950697 0 0 0 21.950696-21.950697V43.901393a43.901393 43.901393 0 0 1 87.802787 0v40.608789a109.753483 109.753483 0 0 1-109.753483 109.753484h-61.461951a21.950697 21.950697 0 0 0-21.950697 21.950696v105.363344a43.901393 43.901393 0 0 1-43.901393 43.901394z"></path>
                </svg>
              </i>
            `,
              },
              { style: "margin-right: 5px;display: inline-flex;" }
            );
            const $icon = $wrapper.querySelector(".pops-bottom-icon");
            domUtils.on(
              $icon,
              "click",
              function (evt) {
                shortCutOption.handler.shortCut.deleteOption(shortCutKey);
                $tooltip.toolTip.offEvent();
                $tooltip.toolTip.close();
                $tooltip.toolTip.destory();
                $wrapper.remove();
              },
              { once: true }
            );
            const $tooltip = __pops__.tooltip({
              $target: $icon,
              content: () => {
                return tooltipShowText;
              },
              className: "github-tooltip",
              isFixed: true,
              only: true,
            });
            domUtils.empty($leftMainText);
            domUtils.append($leftMainText, $wrapper, text);
          };
          __pops__.rightClickMenu({
            $target: $leftMainText,
            only: true,
            data: [
              {
                text: () => {
                  if (shortCutOption.handler.shortCut.hasOption(shortCutKey)) return "修改快捷键";
                  else return "添加快捷键";
                },
                icon: __pops__.config.iconSVG.keyboard,
                callback(clickEvent, contextMenuEvent, $li, $listenerRootNode) {
                  if (shortCut.isWaitKeyboardPress()) {
                    qmsg.default.warning("请先执行当前的录入操作");
                    return;
                  }
                  const $loading = qmsg.default.loading("请按下快捷键...", {
                    showClose: true,
                    onClose() {
                      shortCut.cancelEnterShortcutKeys();
                    },
                  });
                  shortCut.enterShortcutKeys(shortCutKey).then(({ status, option, key: isUsedKey }) => {
                    $loading.close();
                    if (status) {
                      log.success("录入快捷键", option);
                      qmsg.default.success("录入成功");
                      renderKeyboard();
                    } else
                      qmsg.default.error(
                        `快捷键 ${shortCut.translateKeyboardValueToButtonText(option)} 已被 ${isUsedKey} 占用`
                      );
                  });
                },
              },
            ],
          });
          if (!shortCut.hasOption(shortCutKey)) return;
          renderKeyboard();
        }
      },
    };
    Reflect.set(result.attributes, ATTRIBUTE_KEY, key);
    Reflect.set(result.attributes, ATTRIBUTE_DEFAULT_VALUE, defaultValue);
    PanelComponents.initComponentsStorageApi("switch", result, {
      get(key, defaultValue) {
        return Panel.getValue(key, defaultValue);
      },
      set(key, value) {
        Panel.setValue(key, value);
      },
    });
    return result;
  };
  var PanelComponents = {
    $data: {
      __storeApiFn: null,
      get storeApiValue() {
        if (!this.__storeApiFn) this.__storeApiFn = new _whitesev_utils.default.Dictionary();
        return this.__storeApiFn;
      },
    },
    getStorageApi(type) {
      if (!this.hasStorageApi(type)) return;
      return this.$data.storeApiValue.get(type);
    },
    hasStorageApi(type) {
      return this.$data.storeApiValue.has(type);
    },
    setStorageApi(type, storageApiValue) {
      this.$data.storeApiValue.set(type, storageApiValue);
    },
    initComponentsStorageApi(type, config, storageApiValue) {
      let propsStorageApi;
      if (this.hasStorageApi(type)) propsStorageApi = this.getStorageApi(type);
      else propsStorageApi = storageApiValue;
      this.setComponentsStorageApiProperty(config, propsStorageApi);
    },
    setComponentsStorageApiProperty(config, storageApiValue) {
      Reflect.set(config.props, PROPS_STORAGE_API, storageApiValue);
    },
  };
  var Component_Baidu = {
    id: "baidu",
    title: "百度搜索",
    isDefault: SearchEngineRouter.isBaidu(),
    views: [
      {
        type: "container",
        text: "功能",
        views: [
          UISwitch("精简首页", "baidu-search-home-simplifyTheHomepage", true),
          UISwitch("首个结果优先显示「官方」", "baidu-search-firstResultOfficial", true),
        ],
      },
      {
        text: "屏蔽",
        type: "container",
        views: [
          UISwitch("移除广告", "baidu-search-removeAds", true),
          UISwitch("移除右侧栏", "baidu-search-removeRightPanel", true),
          UISwitch("移除选中文本的弹窗", "baidu-search-removeSelectTextDialog", true),
          UISwitch("移除「大家都在搜」", "baidu-search-removeEveryOneSearch", true),
          UISwitch("移除「相关搜索」", "baidu-search-removeRelatedSearch", true),
        ],
      },
      {
        text: "显示模式优化",
        type: "container",
        views: [
          UISwitch("开启", "baidu-search-showOptimization-enable", true),
          UISelect("模式", "baidu-search-showOptimization-mode", "single-center", [
            {
              text: "无",
              value: "",
            },
            {
              text: "单列居中",
              value: "single-center",
            },
            {
              text: "双列居中",
              value: "double-column-center",
            },
            {
              text: "三列居中",
              value: "three-column-center",
            },
            {
              text: "四列居中",
              value: "four-column-center",
            },
          ]),
        ],
      },
      {
        type: "container",
        text: "自定义背景图",
        views: [
          UISwitch("启用", "baidu-search-ownBackgroundImage-enable", false),
          UIInput("图片地址", "baidu-search-ownBackgroundImage-url", BACKGROUND_URL, "url地址或base64图片"),
          UISlider(
            "图片透明度",
            "baidu-search-ownBackgroundImage-opacity",
            0.8,
            0,
            1,
            void 0,
            void 0,
            "值越低越透明",
            0.1
          ),
        ],
      },
      {
        type: "container",
        text: "搜索结果优化",
        views: [
          UISwitch("启用", "baidu-search-optimizationResult-enable", true, void 0, "开启后下面的功能才会生效"),
          UISwitch("链接重定向", "baidu-search-optimizationResult-redirect", true),
          UISwitch("添加favicon", "baidu-search-optimizationResult-addFavicon", true),
          UISwitch(
            "标识非安全的链接",
            "baidu-search-optimizationResult-markUnsafeLink",
            true,
            void 0,
            "开启「链接重定向」后会更准确"
          ),
        ],
      },
    ],
  };
  var Component_Bing = {
    id: "bing",
    title: "Bing搜索",
    isDefault: SearchEngineRouter.isBing(),
    views: [
      {
        text: "屏蔽",
        type: "container",
        views: [
          UISwitch("移除广告", "bing-search-removeAds", true),
          UISwitch("移除选中文本的弹窗", "bing-search-removeSelectTextDialog", true),
          UISwitch("移除输入预测", "bing-search-removeInputPrediction"),
          UISwitch("移除输入历史记录", "bing-search-removeInputHistory"),
          UISwitch("移除输入历史记录「与最近的搜索相关」", "bing-search-removeInputHistory-relatedToRecentSearches"),
          UISwitch("移除右侧更多搜索结果", "bing-search-removeRightMoreSearchResult", true),
          UISwitch("移除「Copilot Search」", "bing-search-removeCopilotSearch"),
          UISwitch("移除底部悬浮的工具栏", "bing-search-removeBottomFloatingToolbar", true),
          UISwitch("移除「其他用户还搜索过/其他用户还问了以下问题」", "bing-search-removeOtherUserSearch", true),
          UISwitch("移除左上角「国内版/国际版」", "bing-search-removeTopLeftAreaSwtich"),
          UISwitch("移除右上角「帐户奖励和偏好设置」", "bing-search-removeTopRightAccountSetting"),
          UISwitch(
            "移除「约xxx个结果」",
            "bing-search-removeAboutAnyResultsTip",
            false,
            void 0,
            "搜索结果最上面的提示文字和图标"
          ),
          UISwitch("移除「相关搜索」", "bing-search-removeResultRelatedSearch"),
          UISwitch("移除「你可能喜欢的搜索」", "bing-search-removeResultYouMayLikeSearch"),
          UISwitch("移除底部「部分搜索结果未予显示」", "bing-search-removeBottomPartOfSearchResultTip"),
          UISwitch("移除底部右下角 备案信息", "bing-search-removeBottomRightCopyright"),
        ],
      },
      {
        text: "显示模式优化",
        type: "container",
        views: [
          UISwitch("开启", "bing-search-showOptimization-enable", true),
          UISelect("模式", "bing-search-showOptimization-mode", "single-center", [
            {
              text: "无",
              value: "",
            },
            {
              text: "单列居中",
              value: "single-center",
            },
            {
              text: "双列居中",
              value: "double-column-center",
            },
            {
              text: "三列居中",
              value: "three-column-center",
            },
            {
              text: "四列居中",
              value: "four-column-center",
            },
          ]),
        ],
      },
      {
        type: "container",
        text: "自定义背景图",
        views: [
          UISwitch("启用", "bing-search-ownBackgroundImage-enable", false),
          UIInput("图片地址", "bing-search-ownBackgroundImage-url", BACKGROUND_URL, "url地址或base64图片"),
          UISlider(
            "图片透明度",
            "bing-search-ownBackgroundImage-opacity",
            0.8,
            0,
            1,
            void 0,
            void 0,
            "值越低越透明",
            0.1
          ),
        ],
      },
    ],
  };
  var Component_Common = {
    id: "view-general",
    title: "通用",
    views: [
      {
        text: "Toast配置",
        type: "container",
        views: [
          UISelect(
            "Toast位置",
            PanelSettingConfig.qmsg_config_position.key,
            PanelSettingConfig.qmsg_config_position.defaultValue,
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
            PanelSettingConfig.qmsg_config_maxnums.key,
            PanelSettingConfig.qmsg_config_maxnums.defaultValue,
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
          UISwitch(
            "逆序弹出",
            PanelSettingConfig.qmsg_config_showreverse.key,
            PanelSettingConfig.qmsg_config_showreverse.defaultValue,
            void 0,
            "修改Toast弹出的顺序"
          ),
        ],
      },
      {
        text: "Cookie配置",
        type: "container",
        views: [
          UISwitch(
            "启用",
            PanelSettingConfig.httpx_cookie_manager_enable.key,
            PanelSettingConfig.httpx_cookie_manager_enable.defaultValue,
            void 0,
            "Api请求时会自动使用下面的Cookie设置"
          ),
          UISwitch(
            "使用document.cookie",
            PanelSettingConfig.httpx_cookie_manager_use_document_cookie.key,
            PanelSettingConfig.httpx_cookie_manager_use_document_cookie.defaultValue,
            void 0,
            "会自动根据请求的域名来使用cookie"
          ),
        ],
      },
    ],
  };
  var Component_Google = {
    id: "google",
    title: "Google搜索",
    isDefault: SearchEngineRouter.isGoogle(),
    views: [
      {
        text: "功能",
        type: "container",
        views: [UISwitch("伪装百度", "google-search-imitateBaidu", false)],
      },
      {
        type: "container",
        text: "屏蔽",
        views: [
          UISwitch("移除广告", "google-search-removeAds", true),
          UISwitch("移除AI概览", "google-search-removeAIOverview", false),
          UISwitch("移除右侧栏", "google-search-removeRightPanel", true),
          UISwitch("移除「用户还搜索了」", "google-search-removeRelatedSearch", true),
          UISwitch("移除「相关问题」", "google-search-removeQuestions", true),
        ],
      },
      {
        text: "显示模式优化",
        type: "container",
        views: [
          UISwitch("开启", "google-search-showOptimization-enable", true),
          UISelect("模式", "google-search-showOptimization-mode", "single-center", [
            {
              text: "无",
              value: "",
            },
            {
              text: "单列居中",
              value: "single-center",
            },
            {
              text: "双列居中",
              value: "double-column-center",
            },
            {
              text: "三列居中",
              value: "three-column-center",
            },
            {
              text: "四列居中",
              value: "four-column-center",
            },
          ]),
        ],
      },
      {
        type: "container",
        text: "自定义背景图",
        views: [
          UISwitch("启用", "google-search-ownBackgroundImage-enable", false),
          UIInput("图片地址", "google-search-ownBackgroundImage-url", BACKGROUND_URL, "url地址或base64图片"),
          UISlider(
            "图片透明度",
            "google-search-ownBackgroundImage-opacity",
            0.8,
            0,
            1,
            void 0,
            void 0,
            "值越低越透明",
            0.1
          ),
        ],
      },
      {
        type: "container",
        text: "搜索结果优化",
        views: [
          UISwitch("启用", "google-search-optimizationResult-enable", true),
          UISwitch("新标签页打开", "google-search-optimizationResult-openBlank", true),
        ],
      },
    ],
  };
  PanelContent.addContentConfig([Component_Common, Component_Baidu, Component_Google, Component_Bing]);
  Panel.init();
  SearchEngine.init();
})(DOMUtils, pops, Utils, Qmsg);
