// ==UserScript==
// @name         抖音优化
// @namespace    https://github.com/WhiteSevs/TamperMonkeyScript
// @version      2026.12.23
// @author       WhiteSevs
// @description  视频过滤，包括广告、直播或自定义规则，屏蔽登录弹窗、自定义视频清晰度（支持自动降档）、禁止自动播放、自动进入全屏、双击进入全屏、屏蔽弹幕和礼物特效、手机模式、自定义视频和评论区背景色、收藏音乐下载等
// @license      GPL-3.0-only
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAAXNSR0IArs4c6QAAF19JREFUeF7tnQl8U1X2x38vabqlLWOFrpStUMrWsrdUEARkEREQCoiAghswHQdQEFREGXfhD24MjOiMIqKD4IyICCObFCgt1JaC0ELpmq0L3ZLuyft/bkpL8pI07yUvaVre/Xz6KTT3nnvOud93381dzqXAU+riGzJarMMoGogGqD4A3RXAPQC8eKribhSjBVBJA0UUkAfgGgXq90YRzpZUybL4cAhlj5BAn9DxoOkFAGYB8LdHllCWsweuAfgvDWpvkUaWzrn07QI2ARDkExpPg14FGqNsrVgox58HaFCHAd2HRRrFEa5SOQEQ7B08VEdR7wCYxLUiIb8TPEDjB0qke1WpVv7BtjbWAARJQ9bQwPtsBQv52tID9CqVRrGNjQZsAKACpSG7ATzORqCQxzU8QIHerdQoFlvTplUAuvp19W/Q0gcAeqw1QcLnrugB+qRELJ5dWFl4y5J2FgFoanztYYAa6YqmCTqx9QCdLBGLp1qCwCIAgdLgEwA1jm01Qj5X9gB1SqWRPQCAZmppFoAgafBXNKhFrmySoBtnD+xRaeQLrQIQKA1eCVBbOYsXCri8ByhgrVIj/8BQUaMeIMgnqD9Ni664vCWCgjZ7QETTwxTVitRmAUYABHqHHACln9YVUsf1wFGVRj7ZBIAAafBkCtQvHddu85aJ40bYbbL2bIrdMpwpgKKouUq1bB+ps6UHCJCG/kyBnupMRVyhLj/VZbvUqN/5FWpfa2cTpBTOqdTyuBYAAqSh0RToNLs80U4L2wtAw76DqElY3/6sp6gJKrXsuL4HCJSGvAvgpfZnhf0a2wtA45GTqF6cYL8izpfwuUojf7oZgKsAIp2vQ9vXyARg2NVsTkr1u5aPtJWvmpQ5W1vBSU4bZL6l0sjvpTr7hkaIdXRmGyjgElUyARh+LRvfDBvOWrfClEvotGQTfChRS5knVVdxpNri9Dtr2Y7OqBNhDBUkDX2SBv1PR1fmqvKZAIy4lo09HAAgdmWMegwD1WT3VlNKKM7CfnWxq5rcoheZGCJLvR8CeN7ltXWQgkwARl7LxtccAUhauh4xKXdeHa+U3sQXlQoHacyr2D0EALKN6K7d4cMEIObaTeweNoyTl7P2/4I+r3/RUmZzWT62lBdwktE2malkKkAaco0C+raNAm1fKxOA2Myb+GooNwCIFckPLMaIklq9QadqyjFf2S5m1OWkByCjFbJ9+65MTABGZd7ElzYAcGnHNxj06X/0PizWNiAqP7k9+LOGANAIQNwetHWEjnwBQHS7GLcAQ6uIO4EJsjT8Ua9xhMq8yiQAmGwS4LUGFxfGBCAuMwf/GjrUJq1vHDyGLuu3w48S441budhRIbNJjjMLCQAw1gLuy8rBP4fYBgBpuLPLNmDUmUxcqKvCdPklZ7alTXUJADAAGJ2Vgy/sAMDwVRCvvIzEGteeERQAYAAwJisHn9sJQPOr4LCmFCuLr9v0ZDqrkAAAA4D7s3Kxa8gQu/2f/vFX6LLjAN4szcUBF54VFABgADD2ei4+G2w/AISggp9PomrtVswtSEeJtsFuqBwhQADAgQCQBqu/no+f5iZgxfWLjmg/u2UKADAAGHc9D/8YPNhuxxoJKK/CW7OfxsfnE/mVy4M0AQAGAA9cz8NOvgEgDUXTmLNtO85s/gR0RSUPTcePCAEABgDjb+RhRzTPPYBBWy0+cRKnjv+G+m8OgFa1/ZKxAAADgAk38vB3BwJAWFiReAb/69UV2sRkNJ5OQsOPR0GXts0GEgEABgATb+Rje3Q0P/1rK1I+/y0R2yN6oMpXqs/VeDYFdKECOpkCdHEp6JJS6IpvwdFbzgUAGAA8mJ2PT6McDwBp9CtZ2fiopAgnos1vx9TMWiIA4OhHkbkY5EwAmm376XwK9rhRuBgZbmSuAICjWx8AE4BJ2fn4xEk9ANO8vYnncBxapPcIQ/k9fhAAaAMAJmcX4OOoKCfUbLkKlaoY57NvomrLl0g5ew5FjQ0o0tajSNv0m88kjAEYY4ApNwvw0aC2BaC5gS8Pj8eAOuMQDsE5Z/hsfwgAMACYerMAHwoA8AqZSwtjjgEeulmAbQIALt1mvCpnCkAhtg0axGsdtgoTXgG2eo5DOSYA03IKsXUgewAq8mTo1D2UQ43sswoAsPeVzTmZADycU4j/4wDA5S/2oTpXhpGbVtqsg6WCAgC8u9RUIBOA6TkybBk4kHXNBIABW/chuYsX7n1+IXrPfJB1WWsZBQCseYiHz5kAPJIjw2YbACCqqGktMgb3xJCPNsDLv5Pd2gkAMFxIBQdCPKgfRIFdQJGfoC76f8PDHaiuAa2pBq2uBtQaNBw7zWoenQnAjFwZPhjAvQcwVPWGWIvioX3Q7Zm56DrK9i3mAgDkyFLcCLiNHw23cXH6xmeb2E6jOgKAVSXXscm/FzwoEdI7e0E8JQ7D1i1jq3pLvrsWAFG3UEgemwXJzKkQ9erO2XGkgK0AzMyV4/0BA1jX2TwGMCwwW3EZJEJIQqeueMW/Sf8ckRaKAd3h98AIRC6cBYmXp9U67joARJG94U4a/rFZoDr5WXVQaxlsBWBWrhzv8QQA0a+HxFMPwuO+gS3qVtJa3PDzQF1UOAKmjUPv6RPMmnLXAEBJveHx+ov6xodEwrnhO5eUIbi0DKHqanTT0ejr44OeL3yEvIIClOkaUU1rUa3T4d0ycu+ScWK+Ah7Nk+Pd/vz0AIY1TfS+B3N9AjBd2tlEBx1o1NA0akGjjiI/FBrETT8dfi1A1LMbPLe8Drf72Eeld6+tw8jLWZgAEaYOGgB/f9PT7edHxmNkjfWFFCYAs/PkeMcBADS3+jAPX8z1DUC8TwC8DOIKsaW+Qy0GiWOGwvubv4PyadoW1VoKkasQU6BErMQdU4YPgZdX67fRHY+NxwMa7gDMyVPg7f79ralzZ6B2ex7A3BigNSG9JF76HmGStz/6uXuzrq/DACB5ZDK8Ptti1XC/SjWeysrF8rFjrOY1zHBoVDweUnMHID5fgbf6OR4AQ10Dxe6I8vBBlLsU0eS3hw/I38ylDgGA53sb4P7kPKsNOj31Cp4L7YqIXj2s5mVm2B8Xj0er2gcA5ozzpkS4Vyxp+eksavr3dp5jDjh9P4DXzs2QzJzSaoP2y87HMzX1eDjG9kDO394Xj3mV3AGYm6/Am07uATjTzWMBpwLgvmQ+PN81jappaM/ylAwsj42Bp6eHXWbaCsC8fCX+1o/9hFNr8wB2GeCkwk4DgHzH9znVFETJUlqeeBGrJk/kxXRbAZhfoMSmSAEAXhrBUIjPyQMQ9YuwKPe53T/ghWVLeavXVgAeK1DiDQEA3tpBL8jzg41wXxxvUeizu77Di3/lPlfempa2ArCgQInXBQD4A0Aydwa8Pn7LosBlPx3H6nmz+avwtiTbAVDh9Uj2gdOFMUArTUf5+kB6aA9EfY1PvDQXWZ5yGavGcft+z5YUWwF4vFCFjX0FANj6udV8Hi+ugMeaFWbzRJ1Pw7f33w83NztjVNbWAeVVQFkV0NAIRPYA3CWwFYCFhSq8JgBgf/uTp548/aQXYCZdbgH+cUuN8WP019ZwT9dy8cdn38LvdDpCa+6EaW8WVCemIBPR6MUIy2NuFo25FrCosAgb+rIPnSy8Aiw0n+db6+H+tPkLxxd8/zNef4L7ZeSl+/8HzdbdCKtoCsrMNbEBYHFhEV4VAODqWtP8Pkk/g6z0MVOPU0n4NjbW7AqexVq1OmQl/A19Eu2LwM0GgCdkRXglQugB7CLAbcIY/SqfufT++QzMHH8/e/nZhchZ8gp6lNWwL2MhpwCAqWMcMhNoqfufkXIJH4wby74hswshm78GIbWm73mmkNS6Kn1AxtQ6Ncp1DSjTNqJc14ieEk/0dPPS//7czC0ezDHAk7JivBxhecKKWa8wBjDTnD6//dfsV79d1wtw/2CWJ2+ra5E/bgnCzAzyDKskjb67SomkWtsibzEBWCIrxnoBAPYPKTMnGf0TAJgpXF6Ew33Yv1szlr6CgSmtx9ndVl6A98rybVfWTICIpfJirOsj9AA2O1WycDa8trxhUn5ZRhZWx8awkluRdhV+iza2mndYwQXIG+tYyWstE7MHeEpejJcEAGz3q9cX2yCZZrqit09WiuiI3qwEX0zYhKGnLN/pO7QgBYpGfiJlMAF4Wl6CtX36sNKTZBLGAAxXSY9+B3G08a5art3/leFz0d/Cw9285551C1nJKADA85Ux5r7/L0+9glVjRrNqs8zTyYhYsdls3rdu5eGTikJWcthmYgLwjKIEa3oLPQBb/5nk8716GhRjm/aeHAVGDGS30fL7v7yG2SevmchNq1NjuuISGml+rzhiAvCsogQvCgDY3P7wk6UDjAWeQ0WV6NOT3RGvg8texsNnbpgo8FxRJn7UlNiumIWSTACeU5Tihd7sxirCGMCMU81dx36mRocune9l1XhHn3oJDybnGOW92VCD+wpTWZXnmomp7zJlKVaHCwBw9WNLfnMA/OHhCzc3N1YyTy56EWPTjL/bkyef9AB8J3Lc3DftmJHY5cpSrBIAsN3VTACkmmr8HsA+hs7/lqzFxAu5Rgq8VpqDzyrltitloSQ5ei79wfji9BXKW1gZbn4Dizkx5zduw8gDZ40+4vubCu+GGwjkfS2ACUCwshinwtnPrKUc+hXD1/3DyOZ5yiv4raacdz+Ym7TiCsCJmcsxLrtUAKDZA74ZJ0EF3DkBG5mdjx85xt49FjkF4yV3joc7agDo+c4rcF/6mFHjPS8vQQKHiaCk4XMQUycykjFNfglkcao9JN57AO+9O/QRPZrTkMyb+I7jZcy7Jy3GQsWdTR/rSrPxZaWSV3+S+AM+p/+rDzVjmF7OLsSTUezDxGX3fwS9xMbBHkYXpiK7wf7la14NtiCMdwA8N6yGe8Kd/f3heXIc5nDcmuh5YOeXGLJ1vz64AknkXP+H5fxOAEkWPAqvrZtM3PJOZi5mD2V3bVz66fOIWmF6wHVgfjJKXfSaOKbBvAPAdGyXkjKc6d6LM8xfT3kCj8uaniJHfAvw3rMdbhNNN6Z8kpmHSUPZ3Rl0eNM2TNlnPAAk+oblnuV9woqzA1kW4B0A8ZBBkP6yt6V6j7p6ZPjfCY/CUi+kpaajZv46xHr4oqCxDiMLLrAtajWfJ4lGsvxJs/m+zCrAqCHs9izsm5uAOVeLjOSotPUYnJ9iVQdXycA7AMQw7+93wW1MbIuNp9QNCA4M4GzzD39+FQ+dugZ3SoSxhb8jq6GaswxmAfHwaP1uZXMpLCkVxyaYj9djLv+h4bPwUJ1xSJvk2krMUGTYraezBDgEADKyJiPs5vThlWxMHTncJpu+W7kRsUd+xy+aW9h4y3iGkKtAMuDzvXTCYrFlv57F6hnTWIk9tWsvYrbt14eCM0z71EV43sUvjDbU1yEAUMEB8Ek82BL65dmUDLw4jsNGUEYT/Oulv6HfgTN6AMiikC3JbdI4eO/+xGJRt0I5jnh3QlhYV1biD49fhCnFpmvWm8vysaW8gJUMV8jkEACIYWSETQaEJI1Pv4odcTYeArntpezMG8h4Yj2WXTYddLXmSFFYCCTzZlo8odRc9pnTF7BmCrs4v1eOn0FAwmZ0FptGNBtTmIob7eQrILHdYQC4jR4J7/1f6P3bqaIKR7074Z4/2R8/9+W3P8Hu3Ew07DsINFi+kVs8MBKSeTP0jU918m31YXsoKxfbOFwZ/+ucBEzINB78kQou1akxWZ7uCg82ax0cBgDRwHBS6L30LMyKY7cn0Jr2Pfd+CxJkqvG3c6DLKpp+yisgCugMqkcYyFMvCmO//pAlNQ0zZ0mH0nwZqqb+Gd1FpkGc3i7Lw8c8z1dY84W9nzsUAMmch+H16bt6Haf9fgVbR7PbFWTNqAvJFzEnKQnuTy2wlrXVzwedPo/9U1qPV8QUkLj8NdyXaLphheSbJEtHRr1tYxS7DLGjsEMB0PcC+z+H2+gY/WvgkMQbAV1MI2Xaon9VZRWe27ELydMfBIktzCk1NmJRSgY2TBzPqVjZzXyUzlqFcJ3piWYy90/WANpbcjgA5Hu39/efg/LyxKoLlznH+7Pm0P8cPIyk2loc6x6MigGtnzugi0oQn5WL+d26Iaof+zMKzTokTVqKGIX5J3xNSTa+ruJ3vcKa7Xx87nAAiJLuyxbD84216FGgwMGe4fDwsC8CmCXDz6VdwpnyclRSFKpEFKokboCORoSmBj0oCpEBXRAVxf4uAMN6kl54GzFH08xW3R4Hf82GOAUAUhmJCkoGbq+lXsVCW+MC8IG8DTKyfzqOe9Z9inso88Es2uvTT1zhNABIZT6//4rQ+kZ87eePMA6jdBvajNciabHzEa3Rdbin3+kAkAp9s87ikQuXseURdlOuvLakDcLOLFiNuAzLS9Ht+elvEwBIpdKj/8Y7VbWYO5n9wosNbWd3kbOPJmDUddMJn2bB/9GUYLkDNqvarTgHAU59BRjqFfTdZ9gV1g3DbRyUcbDRpqznpj2L2HzL+xBzGmoRV3jRJtmuVKjNACBOGPb+RvxzzqMIMNhD6ArOSXpwKWKUrU/oTJCl4Y96jSuoa48OWgIAWWRv/fYFe6qwUvbhZUuwK2EF0CPEgbWwF508bjFGlLYehOovxVn4Xl3MXqjr5iwjAMgAtKn3n+kXjUXjJyDivRfazFUX3vwU0gMnENlgvL7PVGhDaQ52OeCMQlsYTgOZVKA09DxAs7+wx0GaksuU1vbsD9Gf5yN80QwH1WIq9ureg9Bs/w7Dyq3HG5guv4QL7WS7N0sHHiU9wNcAuAftY1kDl2wEgvc7hyOrTzBCVj+BsPsdx+WVf30P9e5DGFlk/T1OtnmtLLkOMvDrYOkjKkgasoYG3ncVw8gFSiv/FIZHpJ2R4Qmoo8IROGsiwh+2/yujWlWC63t+hPbAMQyrsLyXwNAXhzSlWF1yA5W6RldxEW96UKCWUF18Q0aLdDjNm1SeBJGLFgkIXd2a1g1kaERBty4QR/eBf+xg9Jw8FmIPy3cM1mlqoEzNQFHaVVQnpsLvphwRNTTIXTxsUka9BjsrZNjfMQZ7Zk3Wiqi++kt1AqUh5HCbPxvHODNPkNgdS/2CscQvGD4i03n4PKoRanfjv4u1NPwbdAig2J1GZtpDDnTsrJRjZ4Uc9bT56V9n+sCBdV1TaeT9mgHYBeApB1Zml+jeEq8WEOwS1ErhKp0W+9VF+sbP7XjvenOWv6fSyNc1AeATOh40bXxQ3lGetkNuhMQb06X36q9f7cvhssXWqjxWXYYj1bfwc3VpuznOZYcLW4rSoAYXaWTpLfeqBfqEnAWNUXwId4aMkZ5+eNDbHz3cPPVnCMlvc68JQ11qaZ0+vJxCW4eDmlIc1JTcVY3e7Asa1OEijewh8v8WAIJ8QuNpmv63MxrPUXWQbdrNQHR384RSW3+7wcnvOn3sYCEBNOgpRRrFESMAbg8GyR8nCU7qwB6g8YOqWt50YMOwByD/CfYOHqqjqPa/xNWB289e0yhKN0CpVv5hFgDyR1ebGLLXYKG8oQfoVSqNYpvhX4wv1739iStNDwsNyI8HKNC7lRrFYqY0swA07RUMPQHQHG534EdRQYojPECfVGkUD5iTbAkAdPXr6t+g1R4GKMetyDjCVkEmwwN0skQsnlpYWXiLEwAk820I9gPUOMGv7dED1CmJmHrUUuObfAuwZGKQNPgrGtSi9uiCu1jnPSqNnLRZq9G1Lb4CmI4LlAavBKitd7FD243pFLBWqZF/wEZh1gDovyL6BPWndaI3QWEWG+FCHqd74KiIptcrqhWsI2tzAqDZnABp8GRA9FcK9FSnmyhUaOoBCucoUFuVatk+ru6xCYA7IIRGU6BJrFWyiY/9ldtctRTym/MAGdX/AIr6RqWWHbfVRXYBYFhpZ9/QCDcd4mjQJMxmJA10pwASG44E/bXzinBbzesQ5Ui0zDKAKgTo6xSQrhXhXHGVPJEP6/4fAayH1yFvEgIAAAAASUVORK5CYII=
// @supportURL   https://github.com/WhiteSevs/TamperMonkeyScript/issues
// @match        *://*.douyin.com/*
// @match        *://*.iesdouyin.com/*
// @exclude      *://creator.douyin.com/*
// @require      https://fastly.jsdelivr.net/gh/WhiteSevs/TamperMonkeyScript@86be74b83fca4fa47521cded28377b35e1d7d2ac/lib/CoverUMD/index.js
// @require      https://fastly.jsdelivr.net/npm/@whitesev/utils@2.15.4/dist/index.umd.js
// @require      https://fastly.jsdelivr.net/npm/@whitesev/domutils@2.0.12/dist/index.umd.js
// @require      https://fastly.jsdelivr.net/npm/@whitesev/pops@4.2.11/dist/index.umd.js
// @require      https://fastly.jsdelivr.net/npm/qmsg@1.7.4/dist/index.umd.js
// @connect      *
// @connect      www.toutiao.com
// @grant        GM_addValueChangeListener
// @grant        GM_deleteValue
// @grant        GM_download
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
  var _GM_download = (() => (typeof GM_download != "undefined" ? GM_download : void 0))();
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
        keyList,
        checkMenuExec: panelMenuResultsHandler.checkMenuExec.bind(panelMenuResultsHandler),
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
          this.removeUrlChangeWithExecMenuOnceListener(key);
          const urlChangeCallback = () => {
            result.reload();
          };
          const { off } = this.addUrlChangeWithExecMenuOnceListener(key, urlChangeCallback);
          const originClear = result.clear.bind(result);
          result.clear = () => {
            off();
            originClear();
          };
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
      const __keyList = keyList.map(([key]) => key);
      const panelMenuResultsHandler = new PanelMenuResultsHandler({
        keyList: __keyList,
        getValue: (key) => {
          const value = this.getValue(key);
          return Boolean(value);
        },
      });
      const groupKey = "more:" + JSON.stringify(keyList);
      if (once) {
        const cached = this.$data.onceExecMenuData.get(groupKey);
        if (cached) return cached;
      }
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
      const handle = {
        keyList: __keyList,
        checkMenuExec: panelMenuResultsHandler.checkMenuExec.bind(panelMenuResultsHandler),
        reload() {
          __allExecCallback__();
        },
        clear() {
          for (const result of results) result?.clear();
          this.execDestoryFnAndClear();
          this.removeValueChangeListener();
          this.clearOnceExecMenuData();
        },
        clearStoreNodeList: panelMenuResultsHandler.clearStoreNodeList.bind(panelMenuResultsHandler),
        clearOnceExecMenuData: () => {
          if (once) Panel.$data.onceExecMenuData.delete(groupKey);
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
      this.$data.onceExecMenuData.set(groupKey, handle);
      return handle;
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
      return this.$data.urlChangeReloadMenuExecOnce.delete(key);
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
  var OriginPrototype = {
    Object: {
      defineProperty: _unsafeWindow.Object.defineProperty,
      keys: _unsafeWindow.Object.keys,
      values: _unsafeWindow.Object.values,
    },
    Function: {
      apply: _unsafeWindow.Function.prototype.apply,
      call: _unsafeWindow.Function.prototype.call,
    },
    Element: { appendChild: _unsafeWindow.Element.prototype.appendChild },
    setTimeout: _unsafeWindow.setTimeout.bind(_unsafeWindow),
    clearTimeout: _unsafeWindow.clearTimeout.bind(_unsafeWindow),
    setInterval: _unsafeWindow.setInterval.bind(_unsafeWindow),
    clearInterval: _unsafeWindow.clearInterval.bind(_unsafeWindow),
  };
  var addStyle = domUtils.addStyle.bind(domUtils);
  var addBlockCSS = CommonUtil.addBlockCSS.bind(CommonUtil);
  CommonUtil.addBlockCSSWithEnd.bind(CommonUtil);
  var $ = _whitesev_domutils.default.selector.bind(_whitesev_domutils.default);
  var $$ = _whitesev_domutils.default.selectorAll.bind(_whitesev_domutils.default);
  _whitesev_domutils.default.remove.bind(_whitesev_domutils.default);
  var cookieManager = new utils$1.CookieManagerService({ baseCookieHandler: "GM_cookie" });
  if (!cookieManager.isSupportGM_cookie) {
    if (cookieManager.isSupportCookieStore) cookieManager.setOptions({ baseCookieHandler: "cookieStore" });
    else cookieManager.setOptions({ baseCookieHandler: "document.cookie" });
  }
  new utils$1.DocumentCookieHandler();
  var _SCRIPT_NAME_ = SCRIPT_NAME || "抖音优化";
  var ApiConfig = {
    BASE_URL: "https://www.douyin.com/",
    getCommonData() {
      return {
        aid: 6383,
        channel: "channel_pc_web",
        device_platform: "webapp",
        pc_client_type: 1,
        pc_libra_divert: "Windows",
        version_code: 170400,
        version_name: "17.4.0",
        cookie_enabled: true,
        screen_width: window.outerWidth,
        screen_height: window.outerHeight,
        browser_language: "zh-CN",
        browser_platform: "Win32",
        browser_name: "Edge",
        browser_version: "132.0.0.0",
        browser_online: true,
        engine_name: "Blink",
        engine_version: "132.0.0.0",
        os_name: "Windows",
        os_version: 10,
        cpu_core_num: 16,
        device_memory: 8,
        platform: "PC",
        effective_type: "4g",
        round_trip_time: 250,
      };
    },
    getWebId() {
      return utils$1.toJSON(_unsafeWindow.localStorage.getItem("SysInfo"))["webid"];
    },
    getSecUserId() {
      return utils$1.toJSON(_unsafeWindow.localStorage.getItem("user_info"))["uid"];
    },
    async getTtwid() {
      const response = await httpx.post("https://ttwid.bytedance.com/ttwid/union/register/", {
        anonymous: true,
        headers: {
          "Content-Type": "application/json",
          "User-Agent": utils$1.getRandomPCUA(),
        },
        data: {
          region: "cn",
          aid: 1768,
          needFid: false,
          service: "www.ixigua.com",
          migrate_info: {
            ticket: "",
            source: "node",
          },
          cbUrlProtocol: "https",
          union: true,
        },
      });
      const ttwidMatcher = /ttwid=([^;\r\n]+)/i.exec(response.data.responseHeaders || "");
      if (!ttwidMatcher) {
        log.error("ttwid 注册失败");
        return;
      }
      return ttwidMatcher[1];
    },
  };
  var MIN_REQUESTS = 3;
  var CHUNK_ID = "douyin_optimization_edge_hevc";
  var initializedQueues = new WeakSet();
  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function maskStringsAndComments(source) {
    return source.replace(
      /\/\/[^\n]*|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g,
      (match) => " ".repeat(match.length)
    );
  }
  function parseRawModuleId(source, start, end) {
    const match = source
      .slice(start, end)
      .trim()
      .match(/^(?:["']([\w$-]+)["']|(\d+))$/);
    return match ? (match[1] ?? match[2]) : null;
  }
  function hasMinRequestCompare(code, exprPattern) {
    const forward = new RegExp(`(?:${exprPattern})\\s*<\\s*3(?![.\\d\\w$])`);
    const reverse = new RegExp(`(?<![.\\d\\w$])3\\s*>\\s*(?:${exprPattern})`);
    return forward.test(code) || reverse.test(code);
  }
  function resolvePlayOrderTarget(source) {
    const headerMatch = source
      .trimStart()
      .match(/^(?:function(?:\s+[\w$]+)?\s*\(|\()\s*[\w$]+\s*,\s*[\w$]+\s*,\s*([\w$]+)\s*\)/);
    if (!headerMatch) return null;
    const reqVarRaw = headerMatch[1];
    const reqVar = escapeRegExp(reqVarRaw);
    const code = maskStringsAndComments(source);
    const targets = new Map();
    const recordIfCompared = (moduleId, exportKey, callPattern) => {
      if (hasMinRequestCompare(code, callPattern)) {
        targets.set(`${moduleId}\0${exportKey}`, {
          moduleId,
          exportKey,
        });
        return;
      }
      const assignRe = new RegExp(`\\b([A-Za-z_$][\\w$]*)\\s*=\\s*(?:${callPattern})`, "g");
      for (const m of code.matchAll(assignRe))
        if (hasMinRequestCompare(code, `\\b${escapeRegExp(m[1])}\\b`))
          targets.set(`${moduleId}\0${exportKey}`, {
            moduleId,
            exportKey,
          });
    };
    const bindRe = new RegExp(`\\b([A-Za-z_$][\\w$]*)\\s*=\\s*${reqVar}\\(([^()]+)\\)`, "g");
    for (const bm of code.matchAll(bindRe)) {
      const argStart = bm.index + bm[0].indexOf("(") + 1;
      const depId = parseRawModuleId(source, argStart, argStart + bm[2].length);
      if (!depId) continue;
      const depVar = escapeRegExp(bm[1]);
      const callRe = new RegExp(
        `(?:\\b${depVar}\\.([A-Za-z_$][\\w$]*)|\\(0,\\s*${depVar}\\.([A-Za-z_$][\\w$]*)\\))\\(\\s*\\)`,
        "g"
      );
      const seen = new Set();
      for (const cm of code.matchAll(callRe)) {
        const exportKey = cm[1] ?? cm[2];
        if (!exportKey || seen.has(exportKey)) continue;
        seen.add(exportKey);
        const key = escapeRegExp(exportKey);
        recordIfCompared(depId, exportKey, `\\b${depVar}\\.${key}\\(\\s*\\)|\\(0,\\s*${depVar}\\.${key}\\)\\(\\s*\\)`);
      }
    }
    const directRe = new RegExp(
      `(?:${reqVar}\\(([^()]+)\\)\\.([A-Za-z_$][\\w$]*)|\\(0,\\s*${reqVar}\\(([^()]+)\\)\\.([A-Za-z_$][\\w$]*)\\))\\(\\s*\\)`,
      "g"
    );
    const seenDirect = new Set();
    for (const dm of code.matchAll(directRe)) {
      const argText = dm[1] ?? dm[3];
      const exportKey = dm[2] ?? dm[4];
      if (!argText || !exportKey) continue;
      const argStart = dm.index + dm[0].indexOf(`${reqVarRaw}(`) + reqVarRaw.length + 1;
      const depId = parseRawModuleId(source, argStart, argStart + argText.length);
      if (!depId || seenDirect.has(`${depId}\0${exportKey}`)) continue;
      seenDirect.add(`${depId}\0${exportKey}`);
      const arg = escapeRegExp(argText);
      const key = escapeRegExp(exportKey);
      recordIfCompared(
        depId,
        exportKey,
        `${reqVar}\\(${arg}\\)\\.${key}\\(\\s*\\)|\\(0,\\s*${reqVar}\\(${arg}\\)\\.${key}\\)\\(\\s*\\)`
      );
    }
    return targets.size === 1 ? (targets.values().next().value ?? null) : null;
  }
  function canProxyOverride(obj, prop) {
    const desc = Object.getOwnPropertyDescriptor(obj, prop);
    if (!desc || desc.configurable) return true;
    return "get" in desc ? desc.get !== void 0 : Boolean(desc.writable);
  }
  function hookEdgeHevcWarmup(page) {
    if (page.location.hostname !== "www.douyin.com" && page.location.hostname !== "douyin.com") return;
    const edgeMajor = page.navigator.userAgent.match(/\bEdg\/(\d+)/)?.[1];
    if (edgeMajor == null || Number(edgeMajor) < 124) return;
    const queue = (page.webpackChunkdouyin_web ??= []);
    if (!Array.isArray(queue) || initializedQueues.has(queue)) return;
    initializedQueues.add(queue);
    let warnReported = false;
    function passedHevcProbe() {
      try {
        const raw = page.localStorage.getItem("IS_SUPPORT_HEVC_TEST_1");
        if (!raw) return false;
        const result = JSON.parse(raw);
        return result?.has_detect === true && result?.is_support === true && result?.pure_support === true;
      } catch {
        if (!warnReported) {
          warnReported = true;
          log.warn("无法读取抖音的 HEVC 检测结果，沿用原降档策略");
        }
        return false;
      }
    }
    let reported = false;
    const wrappedByOriginal = new WeakMap();
    const wrappedSet = new WeakSet();
    function wrapFactory(candidate) {
      if (typeof candidate !== "function" || candidate.length < 3) return candidate;
      const factory = candidate;
      if (wrappedSet.has(factory)) return factory;
      const cached = wrappedByOriginal.get(factory);
      if (cached) return cached;
      const source = Function.prototype.toString.call(factory);
      if (!source.includes("IsSupportHevc") || !source.includes("FrameInfoList")) return factory;
      const target = resolvePlayOrderTarget(source);
      if (!target) return factory;
      const wrapped = function (module, exports, require) {
        const requireForGate = new Proxy(require, {
          apply(reqTarget, self, args) {
            const value = Reflect.apply(reqTarget, self, args);
            if (
              String(args[0]) !== target.moduleId ||
              value === null ||
              typeof value !== "object" ||
              !(target.exportKey in value)
            )
              return value;
            return new Proxy(value, {
              get(targetObj, prop) {
                const original = Reflect.get(targetObj, prop, targetObj);
                if (prop !== target.exportKey || typeof original !== "function" || !canProxyOverride(targetObj, prop))
                  return original;
                return function () {
                  const count = Reflect.apply(original, targetObj, []);
                  if (typeof count !== "number" || count >= MIN_REQUESTS || !passedHevcProbe()) return count;
                  if (!reported) {
                    reported = true;
                    log.info("Edge 已通过抖音的 HEVC 检测，跳过冷启动预热降档");
                  }
                  return MIN_REQUESTS;
                };
              },
            });
          },
        });
        return Reflect.apply(factory, this, [module, exports, requireForGate]);
      };
      wrappedByOriginal.set(factory, wrapped);
      wrappedSet.add(wrapped);
      return wrapped;
    }
    const install = (require) => {
      const factories = require.m;
      if (!factories || typeof factories !== "object") return;
      for (const id of Object.keys(factories)) factories[id] = wrapFactory(factories[id]);
      require.m = new Proxy(factories, {
        set(target, key, value) {
          return Reflect.set(target, key, typeof key === "string" ? wrapFactory(value) : value);
        },
      });
    };
    const entry = [[CHUNK_ID], {}, install];
    if (Object.hasOwn(queue, "push")) queue.push(entry);
    else queue.unshift(entry);
  }
  var FIREFOX_HEVC_CHUNK = "douyin_optimization_firefox_hevc";
  var firefoxHevcQueues = new WeakSet();
  var HIGH_QUALITY_GEARS = [
    "adapt_lowest_1440_1",
    "adapt_lower_1440_1",
    "adapt_lowest_4_1",
    "adapt_lower_4_1",
    "adapt_lowest_hdr_4_1",
  ];
  function isFirefoxPlaybackConfigSource(source) {
    return (
      source.includes("disableCacheHit") &&
      source.includes("bitRateList") &&
      source.includes("playApiH265") &&
      source.includes("codecType")
    );
  }
  function is2kOrHigherHevcTrack(track) {
    if (track?.isH265 !== 1) return false;
    const gear = track.gearName;
    if (typeof gear === "string") {
      if (HIGH_QUALITY_GEARS.some((name) => gear.includes(name))) return true;
      if (gear.includes("normal_1440_0") || /(?:^|_)(?:1080|720|540|480|360)_/.test(gear)) return false;
    }
    const width = Number(track.width);
    const height = Number(track.height);
    return (
      Number.isFinite(width) &&
      Number.isFinite(height) &&
      width > 0 &&
      height > 0 &&
      (Math.min(width, height) >= 1440 || Math.max(width, height) >= 2560)
    );
  }
  function hookFirefoxHevc(page, scriptInfo) {
    if (page.location.hostname !== "www.douyin.com" && page.location.hostname !== "douyin.com") return;
    const ua = page.navigator.userAgent;
    if (!/\bFirefox\/\d+/.test(ua) || /\b(?:Mobile|Tablet|Android)\b/.test(ua)) return;
    if (scriptInfo && "injectInto" in scriptInfo && scriptInfo.injectInto === "content") {
      log.warn("检测到 content 隔离沙箱注入模式，Firefox 沿用原画质策略");
      return;
    }
    if (typeof globalThis.cloneInto === "function")
      try {
        if (!({} instanceof page.Object)) {
          log.warn("当前处于 Firefox 隔离沙箱上下文，沿用原画质策略");
          return;
        }
      } catch (error) {
        log.warn("无法确认 Firefox 页面上下文，沿用原画质策略", error);
        return;
      }
    const queue = (page.webpackChunkdouyin_web ??= []);
    if (!Array.isArray(queue) || firefoxHevcQueues.has(queue)) return;
    firefoxHevcQueues.add(queue);
    const factoriesWrapped = new WeakMap();
    const buildersWrapped = new WeakMap();
    let warnedProbe = false;
    let reported = false;
    function passedHevcProbe() {
      try {
        const raw = page.localStorage.getItem("IS_SUPPORT_HEVC_TEST_1");
        if (!raw) return false;
        const probe = JSON.parse(raw);
        return probe?.has_detect === true && probe?.is_support === true && probe?.pure_support === true;
      } catch {
        if (!warnedProbe) {
          warnedProbe = true;
          log.warn("无法读取抖音的 HEVC 检测结果，Firefox 沿用原画质策略");
        }
        return false;
      }
    }
    function wrapConfigBuilder(value) {
      if (typeof value !== "function") return value;
      if (buildersWrapped.has(value)) return buildersWrapped.get(value);
      if (!isFirefoxPlaybackConfigSource(Function.prototype.toString.call(value))) {
        buildersWrapped.set(value, value);
        return value;
      }
      const previousOverrides = new Set();
      const wrapped = new Proxy(value, {
        apply(target, self, args) {
          const input = args[0];
          const id = input?.awemeInfo?.awemeId;
          if (!input || typeof id !== "string" || !id) return Reflect.apply(target, self, args);
          const tracks = input.awemeInfo?.video?.bitRateList;
          const override =
            (input.abtestData?.use265HardParse ?? 0) === 0 &&
            Array.isArray(tracks) &&
            tracks.some(is2kOrHigherHevcTrack) &&
            passedHevcProbe();
          const changed = previousOverrides.has(id) !== override;
          if (!override && !changed) return Reflect.apply(target, self, args);
          const options = { ...input };
          if (changed) options.disableCacheHit = true;
          if (override)
            options.abtestData = {
              ...input.abtestData,
              use265HardParse: 1,
            };
          const result = Reflect.apply(target, self, [options, ...args.slice(1)]);
          if (changed) {
            if (override) previousOverrides.add(id);
            else previousOverrides.delete(id);
          }
          if (
            !reported &&
            override &&
            result?.codecType === "h265" &&
            Array.isArray(result.definition?.list) &&
            result.definition.list.some(is2kOrHigherHevcTrack)
          ) {
            reported = true;
            log.info("Firefox 已通过抖音的 HEVC 实播检测，选流结果包含 2K 及以上 HEVC 轨道");
          }
          return result;
        },
      });
      buildersWrapped.set(value, wrapped);
      return wrapped;
    }
    function wrapFactory(candidate) {
      if (typeof candidate !== "function" || candidate.length < 3) return candidate;
      const factory = candidate;
      const cached = factoriesWrapped.get(factory);
      if (cached) return cached;
      if (!isFirefoxPlaybackConfigSource(Function.prototype.toString.call(factory))) return factory;
      const wrapped = function (module, exports, require) {
        const defineExports = require.d;
        const defineWrapped = function (output, getters) {
          if (output !== exports) return Reflect.apply(defineExports, this, [output, getters]);
          const replacements = { ...getters };
          for (const name of Object.keys(replacements)) {
            const getter = replacements[name];
            replacements[name] = function () {
              return wrapConfigBuilder(Reflect.apply(getter, this, []));
            };
          }
          return Reflect.apply(defineExports, this, [output, replacements]);
        };
        const requireForBuilder = new Proxy(require, {
          get(target, key, receiver) {
            return key === "d" ? defineWrapped : Reflect.get(target, key, receiver);
          },
        });
        return Reflect.apply(factory, this, [module, exports, requireForBuilder]);
      };
      factoriesWrapped.set(factory, wrapped);
      factoriesWrapped.set(wrapped, wrapped);
      return wrapped;
    }
    const install = (require) => {
      const factories = require.m;
      if (!factories || typeof factories !== "object") return;
      for (const id of Object.keys(factories)) {
        const original = factories[id];
        const wrapped = wrapFactory(original);
        if (wrapped !== original) Reflect.set(factories, id, wrapped);
      }
      require.m = new Proxy(factories, {
        set(target, key, value) {
          return Reflect.set(target, key, typeof key === "string" ? wrapFactory(value) : value);
        },
      });
    };
    const entry = [[FIREFOX_HEVC_CHUNK], {}, install];
    if (Object.hasOwn(queue, "push")) queue.push(entry);
    else queue.unshift(entry);
  }
  var DouYinNetWorkHook = {
    __ajaxHooker: null,
    get ajaxHooker() {
      if (this.__ajaxHooker == null) this.__ajaxHooker = utils$1.ajaxHooker();
      return this.__ajaxHooker;
    },
    init() {
      Panel.execMenuOnce("dy-hook-higher-quality", () => {
        return this.hookVideoQuality();
      });
      Panel.execMenuOnce("dy-hook-recommend-no-user-profile", () => {
        return this.hookRecommendNoUserProfile();
      });
      Panel.execMenuOnce("dy-video-disableReportPlayRecord", () => {
        return this.disableReportPlayRecord();
      });
    },
    hookUserNoLoginResponse() {
      this.ajaxHooker.hook((request) => {
        const originResponse = request.response;
        request.response = (response) => {
          originResponse && originResponse(response);
          const data = utils$1.toJSON(response.responseText);
          if (typeof data["status_code"] === "number" && data["status_code"] !== 0) {
            data["status_code"] = 0;
            if (typeof data["status_msg"] === "string") data["status_msg"] = "";
          }
          if (
            typeof data?.["user_collect_count"]?.["status_code"] === "number" &&
            data?.["user_collect_count"]?.["status_code"] !== 0
          ) {
            data["user_collect_count"]["status_code"] = 0;
            if (typeof data?.["user_collect_count"]?.["status_msg"] === "string")
              data["user_collect_count"]["status_msg"] = "";
          }
          response.responseText = JSON.stringify(data);
        };
      });
    },
    hookVideoQuality() {
      log.info(`篡改显示视频清晰度，让其显示最高清晰度`);
      hookEdgeHevcWarmup(_unsafeWindow);
      hookFirefoxHevc(_unsafeWindow, _GM_info);
      const FAKE_RENDERER = "NVIDIA GeForce RTX 4080/PCIe/SSE2";
      const FAKE_VENDOR = "NVIDIA Corporation";
      if (_unsafeWindow.MediaCapabilities && _unsafeWindow.MediaCapabilities.prototype.decodingInfo) {
        const orig = _unsafeWindow.MediaCapabilities.prototype.decodingInfo;
        _unsafeWindow.MediaCapabilities.prototype.decodingInfo = function (cfg) {
          if (cfg && cfg.video)
            return Promise.resolve({
              supported: true,
              smooth: true,
              powerEfficient: true,
            });
          return orig.call(this, cfg);
        };
      }
      try {
        Object.defineProperty(_unsafeWindow.navigator, "hardwareConcurrency", {
          configurable: true,
          get() {
            return 16;
          },
        });
      } catch (e) {
        log.error("hardwareConcurrency 伪装失败", e.message);
      }
      try {
        Object.defineProperty(_unsafeWindow.navigator, "deviceMemory", {
          configurable: true,
          get() {
            return 64;
          },
        });
      } catch (e) {
        log.error("deviceMemory 伪装失败", e.message);
      }
      function wrapGetParameter(proto) {
        if (!proto || !proto.getParameter) return;
        const orig = proto.getParameter;
        proto.getParameter = function (pname) {
          try {
            const ext = this.getExtension && this.getExtension("WEBGL_debug_renderer_info");
            if (ext) {
              if (pname === ext.UNMASKED_RENDERER_WEBGL) return FAKE_RENDERER;
              if (pname === ext.UNMASKED_VENDOR_WEBGL) return FAKE_VENDOR;
            }
            if (pname === 7937) return FAKE_RENDERER;
            if (pname === 7936) return FAKE_VENDOR;
          } catch {}
          return orig.call(this, pname);
        };
      }
      if (_unsafeWindow.WebGLRenderingContext) wrapGetParameter(_unsafeWindow.WebGLRenderingContext.prototype);
      if (_unsafeWindow.WebGL2RenderingContext) wrapGetParameter(_unsafeWindow.WebGL2RenderingContext.prototype);
      function patchCanPlay(proto) {
        if (!proto || !proto.canPlayType) return;
        const orig = proto.canPlayType;
        proto.canPlayType = function (type) {
          if (/hev|hvc|av0|av1|vp0|mp4/i.test(type)) return "probably";
          return orig.call(this, type);
        };
      }
      patchCanPlay(_unsafeWindow.HTMLMediaElement && _unsafeWindow.HTMLMediaElement.prototype);
      if (_unsafeWindow.MediaSource && _unsafeWindow.MediaSource.isTypeSupported) {
        const orig = _unsafeWindow.MediaSource.isTypeSupported;
        _unsafeWindow.MediaSource.isTypeSupported = function (type) {
          if (/hev|hvc|av0|av1|vp0|mp4/i.test(type)) return true;
          return orig.call(this, type);
        };
      }
      const localAbTestKey = Object.keys(_unsafeWindow.localStorage).find((it) => {
        return it.startsWith("__tea_sdk_ab_version_");
      });
      if (localAbTestKey) {
        const abTestDataStr = _unsafeWindow.localStorage.getItem(localAbTestKey);
        const abTestData = utils$1.toJSON(abTestDataStr);
        if (abTestData["data"]) {
          abTestData["data"]["exposure_defination"] = {
            val: 1,
            vid: "",
          };
          abTestData["data"]["has_2k"] = {
            val: 1,
            vid: "",
          };
          abTestData["data"]["has_hdr"] = {
            val: 1,
            vid: "",
          };
          _unsafeWindow.localStorage.setItem(localAbTestKey, JSON.stringify(abTestData));
        }
      }
      this.ajaxHooker.hook((request) => {
        const url = CommonUtil.fixUrl(request.url);
        if (new URL(url).pathname.startsWith("/service/2/abtest_config/"))
          request.response = (response) => {
            const data = utils$1.toJSON(response.responseText);
            if (data["data"]) {
              data["data"]["has_2k"] = {
                val: 1,
                vid: "",
              };
              data["data"]["has_hdr"] = {
                val: 1,
                vid: "",
              };
            }
            response.responseText = JSON.stringify(data);
          };
      });
    },
    hookRecommendNoUserProfile() {
      log.info(`劫持拉取的推荐视频请求`);
      let ttwid = void 0;
      const refreshTtwidCount = 5;
      let currentRequestCount = 5;
      this.ajaxHooker.hook(async (request) => {
        const url = CommonUtil.fixUrl(request.url);
        if (new URL(url).pathname.startsWith("/aweme/v1/web/tab/feed")) {
          if (currentRequestCount >= refreshTtwidCount) {
            ttwid = await ApiConfig.getTtwid();
            currentRequestCount = 0;
            log.success("new ttwid: " + ttwid);
          }
          if (!ttwid) return;
          currentRequestCount++;
          const recommendResponsePromise = httpx.get(url, {
            anonymous: true,
            headers: {
              "User-Agent": utils$1.getRandomPCUA(),
              Referer: "https://www.douyin.com/?recommend=1",
              Accept: "*/*",
              Cookie: "ttwid=" + ttwid,
            },
          });
          request.response = async (response) => {
            const recommendResponse = await recommendResponsePromise;
            if (!recommendResponse.isSuccess) return;
            const dataText = recommendResponse.data.responseText || "";
            if (utils$1.isNull(dataText)) {
              log.error("ttwid 返回空 body（被风控）");
              return;
            }
            const data = utils$1.toJSON(dataText);
            if (data.status_code === 0 && data.aweme_list) response.responseText = dataText;
          };
        }
      });
    },
    disableReportPlayRecord() {
      log.info(`[beta] 禁止上报观看记录`);
      const RULES = [
        {
          id: "history_write",
          label: "观看历史写入",
          re: /\/aweme\/v1\/web\/history\/write\//,
          fake: '{"status_code":0,"BaseResp":{"StatusCode":0}}',
        },
        {
          id: "play_progress",
          label: "播放进度上报",
          re: /\/aweme\/v1\/web\/play\/progress\//,
          fake: '{"status_code":0}',
        },
        {
          id: "aweme_stats",
          label: "播放统计上报",
          re: /\/aweme\/v2\/web\/aweme\/stats\//,
          fake: '{"status_code":0}',
        },
        {
          id: "mcs_events",
          label: "MCS 行为埋点",
          re: /^https?:\/\/mcs\.zijieapi\.com\/list/,
          fake: '{"e":0,"sc":1,"tc":1}',
        },
        {
          id: "monitor_browser",
          label: "前端监控上报",
          re: /^https?:\/\/mon\.zijieapi\.com\/monitor_browser\/collect\//,
          fake: "",
        },
        {
          id: "page_turn",
          label: "翻页行为上报",
          re: /\/aweme\/v1\/web\/page\/turn\/offline/,
          fake: '{"status_code":0}',
        },
      ];
      const matchRule = function (url) {
        if (!url) return;
        const urlFixed = typeof url == "string" ? CommonUtil.fixUrl(url) : url.toString();
        for (const item of RULES) {
          if (!item.re.test(urlFixed)) continue;
          return item;
        }
      };
      const { remove } = this.ajaxHooker.hook((request) => {
        const ret = matchRule(request.url);
        if (ret) {
          request.abort = true;
          request.response = (response) => {
            response.responseText = ret.fake;
            response.text = ret.fake;
          };
        }
      });
      const nav = _unsafeWindow.navigator;
      const origBeacon = nav.sendBeacon;
      if (typeof origBeacon === "function")
        nav.sendBeacon = function (url) {
          try {
            if (matchRule(url)) return true;
          } catch {}
          return origBeacon.apply(nav, arguments);
        };
      return () => {
        remove();
        nav.sendBeacon = origBeacon;
      };
    },
  };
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
  var DouYinRouter = {
    isIndex(href) {
      return RouterUtil.builder(href).hostName("www.douyin.com").or(href).hostName("douyin.com").r();
    },
    isLive(href) {
      return (
        RouterUtil.hostName("live.douyin.com").r() ||
        this.isFollowLive(href) ||
        this.isRootLive(href) ||
        this.isPortalLive(href)
      );
    },
    isPortalLive(href) {
      return this.isIndex(href) && RouterUtil.builder(href).searchParams("live_web_rid").r();
    },
    isLiveUCenter() {
      return this.isLive() && RouterUtil.builder().pathnameStartsWith("/ucenter/").r();
    },
    isCreator(href) {
      return RouterUtil.hostName("creator.douyin.com").r();
    },
    isFollow(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/follow").r();
    },
    isFollowLive(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/follow/live/").r();
    },
    isRootLive(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/root/live/").r();
    },
    isRecommend(href) {
      return this.isIndex(href) && RouterUtil.pathname("/").r() && RouterUtil.seachParams("recommend").r();
    },
    isSearch(href) {
      return (
        this.isIndex(href) &&
        (this.isRootSearch(href) ||
          RouterUtil.builder(href).pathnameStartsWith("/search/").r() ||
          this.isUserSearch(href))
      );
    },
    isRootSearch(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/root/search/").r();
    },
    isChannel(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/channel/").r();
    },
    isDiscover(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/discover/").r();
    },
    isUser(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/user/").r();
    },
    isUserSearch(href) {
      return this.isUser(href) && RouterUtil.builder(href).pathnameIncludes("/search/").r();
    },
    isVideo(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/video/").r();
    },
    isNote(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/note/").r();
    },
    isJingXuan(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/jingxuan").r();
    },
    isFriend(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/friend").r();
    },
    isChat(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/chat").r();
    },
    isAISearch(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/aisearch").r();
    },
    isHot(href) {
      return this.isIndex(href) && RouterUtil.builder(href).pathnameStartsWith("/hot").r();
    },
  };
  var DouYinUtils = {
    isVerticalScreen() {
      return !globalThis.screen.orientation.type.includes("landscape");
    },
    parseDuration(duration) {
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
    isVideoEmptySrc($video) {
      if (
        $video != null &&
        utils$1.isNull($video.src) &&
        utils$1.isNull($video.currentSrc) &&
        $video.srcObject == null &&
        !$video.querySelector("source[src]")
      )
        return true;
      return false;
    },
    simulateClick(target, options = {}) {
      const { clientX = 0, clientY = 0, ...restOptions } = options;
      target.dispatchEvent(
        new PointerEvent("pointerdown", {
          clientX,
          clientY,
          bubbles: true,
          cancelable: true,
          ...restOptions,
        })
      );
      target.dispatchEvent(
        new PointerEvent("pointerup", {
          clientX,
          clientY,
          bubbles: true,
          cancelable: true,
          ...restOptions,
        })
      );
      target.dispatchEvent(
        new MouseEvent("mousedown", {
          clientX,
          clientY,
          bubbles: true,
          cancelable: true,
          ...restOptions,
        })
      );
      target.dispatchEvent(
        new MouseEvent("mouseup", {
          clientX,
          clientY,
          bubbles: true,
          cancelable: true,
          ...restOptions,
        })
      );
      target.dispatchEvent(
        new MouseEvent("click", {
          clientX,
          clientY,
          bubbles: true,
          cancelable: true,
          ...restOptions,
        })
      );
    },
    simulateTouchClick(target, clientX, clientY) {
      if (clientX == null && clientY == null) {
        const rect = target.getBoundingClientRect();
        clientX = rect.left + rect.width / 2;
        clientY = rect.top + rect.height / 2;
      } else {
        clientX = clientX ?? 0;
        clientY = clientY ?? 0;
      }
      const touchOptions = {
        touches: [
          new Touch({
            identifier: 0,
            target,
            clientX,
            clientY,
          }),
        ],
        changedTouches: [
          new Touch({
            identifier: 0,
            target,
            clientX,
            clientY,
          }),
        ],
        targetTouches: [
          new Touch({
            identifier: 0,
            target,
            clientX,
            clientY,
          }),
        ],
        bubbles: true,
        cancelable: true,
      };
      target.dispatchEvent(new TouchEvent("touchstart", touchOptions));
      target.dispatchEvent(new TouchEvent("touchend", touchOptions));
      this.simulateClick(target, {
        clientX,
        clientY,
      });
    },
  };
  var DouYinElementUtil = {
    watchFeedVideoListChange(callback) {
      let $os = null;
      domUtils.onReady(() => {
        domUtils.waitAnyNode(["#slidelist", '#search-content-area ul[data-e2e="scroll-list"]']).then((_$ele) => {
          log.info(`启用观察器观察加载的视频`);
          const lockFn = new utils$1.LockFunction((observer) => {
            $os = $os || this.selectorRootOSNode();
            if (!$os) {
              log.error("watchVideDataListChange：获取osElement失败");
              return;
            }
            callback($os, observer);
          }, 50);
          utils$1.mutationObserver(document, {
            config: {
              childList: true,
              subtree: true,
            },
            immediate: true,
            callback: (mutations, observer) => {
              lockFn.run(observer);
            },
          });
        });
      });
    },
    selectorRootOSNode() {
      return $("#root div[class*='-os']") || $("#douyin-right-container");
    },
    getPercentInWindowView($el) {
      const rect = $el.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const visibleLeft = Math.max(0, rect.left);
      const visibleTop = Math.max(0, rect.top);
      const visibleRight = Math.min(viewportWidth, rect.right);
      const visibleBottom = Math.min(viewportHeight, rect.bottom);
      const visibleWidth = Math.max(0, visibleRight - visibleLeft);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const elementArea = rect.width * rect.height;
      const visibleArea = visibleWidth * visibleHeight;
      if (elementArea === 0)
        return {
          percentage: 0,
          horizontal: 0,
          vertical: 0,
          toCenter: 0,
          nodeCenterX: 0,
          nodeCenterY: 0,
        };
      const visibleCenterX = visibleLeft + Math.max(0, (visibleRight - visibleLeft) / 2);
      const visibleCenterY = visibleTop + Math.max(0, (visibleBottom - visibleTop) / 2);
      const viewportCenterX = Math.max(0, viewportWidth / 2);
      const viewportCenterY = Math.max(0, viewportHeight / 2);
      const percentage = (visibleArea / elementArea) * 100;
      const toCenter = Math.sqrt(
        Math.pow(visibleCenterX - viewportCenterX, 2) + Math.pow(visibleCenterY - viewportCenterY, 2)
      );
      const horizontalPercentage = (visibleWidth / rect.width) * 100;
      const verticalPercentage = (visibleHeight / rect.height) * 100;
      return {
        percentage: Math.round(percentage * 100) / 100,
        horizontal: Math.round(horizontalPercentage * 100) / 100,
        vertical: Math.round(verticalPercentage * 100) / 100,
        toCenter,
        nodeCenterX: visibleCenterX,
        nodeCenterY: visibleCenterY,
      };
    },
    getInViewVideo() {
      const $videos = Array.from($$("video"))
        .map(($video) => {
          if (DouYinUtils.isVideoEmptySrc($video)) return;
          return $video;
        })
        .filter((it) => it != null);
      return this.getInViewNode($videos);
    },
    getInViewPlayButton() {
      const $btn = Array.from($$(".xgplayer-play"));
      $btn.push(...Array.from($$("#slidelist .douyin-player-play")));
      return this.getInViewNode($btn)
        .map((it) => {
          const $el = it.$el;
          const $point = document.elementFromPoint(it.nodeCenterX, it.nodeCenterY);
          if ($point !== $el && !$el.contains($point)) return;
          return {
            ...it,
            state: $el.getAttribute("data-state"),
          };
        })
        .filter((it) => it != null);
    },
    getInViewNode($el) {
      if (!Array.isArray($el)) $el = [$el];
      const nodeInViewData = $el
        .map(($it) => {
          const positionInfo = this.getPercentInWindowView($it);
          if (positionInfo.percentage <= 0) return;
          return {
            ...positionInfo,
            $el: $it,
          };
        })
        .filter((it) => it != null);
      utils$1.sortListByProperty(nodeInViewData, (it) => it.toCenter, false);
      return nodeInViewData;
    },
    findUpward($el, selector) {
      const $elChild = domUtils.selector(selector, $el);
      if ($elChild) return $elChild;
      while ($el.parentElement) {
        $el = $el.parentElement;
        const $elChild = domUtils.selector(selector, $el);
        if ($elChild) return $elChild;
      }
    },
  };
  var DouYinAccount = {
    disguiseLogin() {
      log.info("伪装登录");
      const result = [addBlockCSS(".login-tooltip-slot")];
      const WAIT_TIME = 2e4;
      const info = {
        uid: parseInt((Math.random() * 1e5).toString()),
        secUid: "",
        shortId: parseInt((Math.random() * 1e9).toString()),
        realName: "乌萨奇",
        nickname: "乌萨奇",
        desc: "除草证3级",
        gender: 0,
        avatarUrl: "https://picshack.net/ib/F9JKlC3yhh.gif",
        avatar300Url: "https://picshack.net/ib/F9JKlC3yhh.gif",
        followStatus: 0,
        followerStatus: 0,
        awemeCount: 0,
        watchLaterCount: 0,
        followingCount: 0,
        followerCount: 0,
        followerCountStr: "",
        mplatformFollowersCount: 9999999,
        favoritingCount: 0,
        totalFavorited: 9999999,
        userCollectCount: {
          logPb: { impr_id: "" },
          collectCountList: [],
          statusCode: 0,
          extra: {
            fatal_item_ids: [],
            logid: "",
            now: Date.now(),
          },
        },
        uniqueId: "",
        customVerify: "",
        generalPermission: { is_hit_active_fans_grayed: false },
        age: new Date().getFullYear() - 2019,
        country: "",
        province: "",
        city: "",
        district: "",
        school: "chiikawa",
        schoolVisible: 1,
        enterpriseVerifyReason: "",
        secret: 1,
        userCanceled: false,
        roomData: {},
        shareQrcodeUrl: "",
        shareInfo: {
          boolPersist: 1,
          shareDesc: "长按复制此条消息，打开抖音搜索，查看TA的更多作品。",
          shareImageUrl: {
            uri: "",
            url_list: [],
          },
          shareQrcodeUrl: {
            uri: "",
            url_list: [],
          },
          shareUrl: "",
          shareWeiboDesc: "长按复制此条消息，打开抖音搜索，查看TA的更多作品。",
        },
        coverAndHeadImageInfo: { profileCoverList: [] },
        roomId: 0,
        favoritePermission: 1,
        viewHistoryPermission: true,
        isGovMediaVip: false,
        isStar: false,
        hideLocation: false,
        needSpecialShowFollowerCount: false,
        continuationState: 0,
        im_role_ids: [],
        accountCertInfo: {},
        close_consecutive_chat: 0,
        profileRankLabel: null,
      };
      Object.freeze(info);
      const getUserInfo = function ($el) {
        const userInfoList = [];
        const reactFiber = utils$1.getReactInstance($el)?.reactFiber;
        if (reactFiber?.alternate?.return?.memoizedProps?.userInfo)
          userInfoList.push(reactFiber?.alternate?.return?.memoizedProps?.userInfo);
        if (reactFiber?.alternate?.return?.memoizedProps?.userInfo?.userInfo)
          userInfoList.push(reactFiber?.alternate?.return?.memoizedProps?.userInfo.userInfo);
        if (reactFiber?.alternate?.return?.return?.memoizedProps?.userInfo)
          userInfoList.push(reactFiber?.alternate?.return?.return?.memoizedProps?.userInfo);
        if (reactFiber?.alternate?.return?.return?.memoizedProps?.userInfo?.userInfo)
          userInfoList.push(reactFiber?.alternate?.return?.return?.memoizedProps?.userInfo.userInfo);
        return userInfoList;
      };
      const setLogin = function ($el) {
        getUserInfo($el).forEach((userInfo) => {
          if (!userInfo.isLogin) {
            userInfo.info = info;
            userInfo.isLogin = true;
            userInfo.statusCode = 0;
          }
        });
      };
      DouYinElementUtil.watchFeedVideoListChange(setLogin);
      domUtils.waitNode("#root div[class*='-os']", WAIT_TIME).then(() => {
        const lockFn = new utils$1.LockFunction(() => {
          const $os = DouYinElementUtil.selectorRootOSNode();
          if (!$os) return;
          setLogin($os);
        }, 70);
        const observer = utils$1.mutationObserver(document.body, {
          config: {
            subtree: true,
            childList: true,
          },
          immediate: true,
          callback: () => {
            lockFn.idleRun();
          },
        });
        result.push(() => {
          observer.disconnect();
        });
      });
      if (DouYinRouter.isLive()) {
        log.info("伪装登录：live");
        domUtils.waitNode(`[id^="douyin-header"] div:has(.dy-tip-container)`, WAIT_TIME).then(() => {
          const lockFn = new utils$1.LockFunction(() => {
            setLogin($(`[id^="douyin-header"]`));
          }, 70);
          utils$1.mutationObserver(document.body, {
            config: {
              subtree: true,
              childList: true,
            },
            immediate: true,
            callback: () => {
              lockFn.idleRun();
            },
          });
        });
      } else if (DouYinRouter.isSearch()) {
        log.info("伪装登录：search");
        function setUserInfoBySearch($ele) {
          const reactProps = utils$1.getReactInstance($ele)?.reactProps;
          if (typeof reactProps?.children?.[1]?.props?.userInfo?.isLogin === "boolean")
            Reflect.set(reactProps.children[1].props.userInfo, "isLogin", true);
          if (typeof reactProps?.children?.[1]?.props?.isClient === "boolean")
            Reflect.set(reactProps.children[1].props, "isClient", true);
        }
        domUtils.waitNode("#root > div", WAIT_TIME).then(($rootDiv) => {
          if (!$rootDiv) {
            log.error("#root > div获取失败");
            return;
          }
          const lockFn = new utils$1.LockFunction(() => {
            setUserInfoBySearch($rootDiv);
          }, 70);
          utils$1.mutationObserver(document, {
            config: {
              subtree: true,
              childList: true,
            },
            immediate: true,
            callback: () => {
              lockFn.idleRun();
            },
          });
        });
      }
      if (!Panel.getValue("watchLoginDialogToClose")) result.push(...this.watchLoginDialogToClose());
      result.push(...this.watchCommentDialogToClose());
      window.localStorage.removeItem("UNLOGIN_CLARITY_NEW");
      window.localStorage.setItem("HasUserLogin", "1");
      window.localStorage.setItem(
        "has_login_show",
        JSON.stringify({
          count: 1,
          lastTime: Date.now() - 432e5,
          firstTime: Date.now() - 432e5,
        })
      );
      return result;
    },
    watchLoginDialogToClose() {
      log.info("监听登录弹窗并关闭");
      const watchLoginDialogToClose = Panel.getDynamicValue("watchLoginDialogToClose");
      const disguiseLogin = Panel.getDynamicValue("disguiseLogin");
      const lockFn = new utils$1.LockFunction(() => {
        if (!watchLoginDialogToClose.value && !disguiseLogin.value) return;
        domUtils.remove(".douyin_login_iframe:has(iframe)");
        const $loginDialog = $('div[id^="login-full-panel-"]');
        if ($loginDialog && $loginDialog.children.length) {
          const $loginDialogCloseBtn =
            $loginDialog.querySelector(".dy-account-close") ||
            $loginDialog.querySelector(
              'div:has(>svg path[d="M12.7929 22.2426C12.4024 22.6331 12.4024 23.2663 12.7929 23.6568C13.1834 24.0474 13.8166 24.0474 14.2071 23.6568L18.5 19.3639L22.7929 23.6568C23.1834 24.0474 23.8166 24.0474 24.2071 23.6568C24.5976 23.2663 24.5976 22.6331 24.2071 22.2426L19.9142 17.9497L24.1066 13.7573C24.4971 13.3668 24.4971 12.7336 24.1066 12.3431C23.7161 11.9526 23.0829 11.9526 22.6924 12.3431L18.5 16.5355L14.3076 12.3431C13.9171 11.9526 13.2839 11.9526 12.8934 12.3431C12.5029 12.7336 12.5029 13.3668 12.8934 13.7573L17.0858 17.9497L12.7929 22.2426Z"])'
            );
          if ($loginDialogCloseBtn) {
            const onClick = utils$1.getReactInstance($loginDialogCloseBtn)?.reactProps?.onClick;
            if (typeof onClick === "function") {
              onClick(new Event("click"));
              log.success(`调用onClick触发关闭弹窗`);
            } else log.error("监听到登录弹窗但是关闭失败，原因：未获取到onClick函数");
          } else {
            const $logPanelNew = $loginDialog.querySelector("#login-panel-new > div");
            if (!$logPanelNew || ($logPanelNew && $logPanelNew.children.length))
              log.error(
                "未找到登录弹出的关闭按钮，此时键盘被聚焦在登录弹窗上从而导致'快捷键'失效",
                $loginDialog.cloneNode(true)
              );
          }
        }
        const $ohterDialog = $("body > div > div:contains('为保障更好的访问体验，请在登录后继续使用抖音')");
        if ($ohterDialog) {
          const onClick = utils$1.getReactInstance($ohterDialog)?.reactProps?.onClick;
          if (typeof onClick === "function") onClick(new Event("click"));
          else
            log.error("监听到【为保障更好的访问体验，请在登录后继续使用抖音】但是关闭失败，原因：未获取到onClick函数");
        }
      });
      const observer = utils$1.mutationObserver(document, {
        config: {
          subtree: true,
          childList: true,
        },
        immediate: true,
        callback: () => {
          lockFn.idleRun();
        },
      });
      return [
        addBlockCSS('div[id^="login-full-panel-"]', ".douyin_login_iframe:has(iframe)"),
        () => {
          observer.disconnect();
        },
        watchLoginDialogToClose.destory,
        disguiseLogin.destory,
      ];
    },
    watchCommentDialogToClose() {
      const lockFn = new utils$1.LockFunction(() => {
        const $cardLoginGuide = $('[id^="related-video-card-login-guide"]');
        if (!$cardLoginGuide) return;
        const $close = $cardLoginGuide.querySelector(".related-video-card-login-guide__footer-close");
        if (!$close) {
          log.error("监听到评论区的登录遮罩层但是未获取到关闭按钮");
          return;
        }
        $close.click();
      });
      const observer = utils$1.mutationObserver(document, {
        config: {
          subtree: true,
          childList: true,
        },
        immediate: true,
        callback: () => {
          lockFn.idleRun();
        },
      });
      return [
        addBlockCSS('[id^="related-video-card-login-guide"]'),
        addStyle(`
        /* 去除遮罩层 */
        [id^="related-video-card-login-guide"]+div{
          filter: none !important;
        }
      `),
        () => {
          observer?.disconnect();
        },
      ];
    },
  };
  var DouYinLiveMessageFilter = {
    key: "douyin-live-danmu-rule",
    $data: {
      rule: [],
      block_gift: false,
      block_lucky_bag: false,
      block_emoji: false,
      block_room_message: false,
    },
    init() {
      this.initRule();
      [
        {
          key: "live-danmu-shield-gift",
          callback: (v) => (this.$data.block_gift = v),
        },
        {
          key: "live-danmu-shield-lucky-bag",
          callback: (v) => (this.$data.block_lucky_bag = v),
        },
        {
          key: "live-message-shield-method-emoji-chat",
          callback: (v) => (this.$data.block_emoji = v),
        },
        {
          key: "live-message-shield-room-message",
          callback: (v) => (this.$data.block_room_message = v),
        },
      ].forEach((item) => {
        Panel.addValueChangeListener(
          item.key,
          (_, value) => {
            item.callback(value);
          },
          { immediate: true }
        );
      });
    },
    initRule() {
      this.$data.rule.length = 0;
      this.get()
        .trim()
        .split("\n")
        .forEach((item) => {
          if (item.trim() == "") return;
          item = item.trim();
          const itemRegExp = new RegExp(item.trim());
          this.$data.rule.push(itemRegExp);
        });
    },
    change() {
      this.execMessageFilterWithNode(
        Array.from($$("#chatroom .webcast-chatroom .webcast-chatroom___item:not([data-is-filter])"))
      );
    },
    execMessageFilterWithNode(messageQueue) {
      for (let index = 0; index < messageQueue.length; index++) {
        const $danmu = messageQueue[index];
        const react = utils$1.getReactInstance($danmu);
        const messageIns =
          react?.reactFiber?.return?.memoizedProps?.message ||
          react?.reactFiber?.memoizedProps?.children?.props?.children?.props?.message ||
          react?.reactContainer?.memoizedState?.element?.props?.message;
        if (typeof messageIns !== "object" || messageIns == null) continue;
        if (this.checkMessageFilter(messageIns)) {
          $danmu.setAttribute("data-is-filter", "true");
          domUtils.remove($danmu);
        }
      }
    },
    checkMessageFilter(messageInst, method) {
      const payload = messageInst?.payload;
      const message = payload?.content || payload?.common?.describe;
      method = method ?? messageInst?.method;
      const chat_by = payload?.chat_by;
      const biz_scene = payload?.biz_scene;
      const public_area_common = payload?.public_area_common || {};
      let flag = false;
      if (!flag) {
        if (method === "WebcastGiftMessage") {
          if (this.$data.block_gift) flag = true;
        } else if (method === "WebcastChatMessage") {
          if (
            chat_by === "9" ||
            chat_by === "10" ||
            Object.keys(public_area_common?.individual_strategy_result || {}).length !== 0
          ) {
            if (this.$data.block_lucky_bag) flag = true;
          } else if (chat_by === "0") {
          } else if (chat_by === "5") {
          } else if (chat_by === "11") {
          }
        } else if (method === "WebcastRoomMessage") {
          if (this.$data.block_room_message) flag = true;
          if (biz_scene === "live_recommend") {
          } else if (payload?.system_top_msg) {
          }
        } else if (method === "WebcastFansclubMessage") {
        } else if (method === "WebcastEmojiChatMessage") {
          if (this.$data.block_emoji) flag = true;
        } else if (method === "WebcastExhibitionChatMessage") {
        } else if (method === "WebcastScreenChatMessage") {
        } else if (method === "WebcastLikeMessage") {
        } else if (method === "WebcastRoomStatsMessage") {
        }
      }
      if (!flag)
        flag =
          typeof message === "string" &&
          this.$data.rule.some((ruleText) => {
            if (message.match(ruleText)) return true;
          });
      return flag;
    },
    set(value) {
      _GM_setValue(this.key, value);
    },
    get() {
      return _GM_getValue(this.key, "");
    },
  };
  var DouYinLiveMessage = {
    filterMessage() {
      log.info("消息过滤");
      const lockFn = new utils$1.LockFunction(() => {
        if (!DouYinRouter.isLive()) return;
        DouYinLiveMessageFilter.change();
      });
      DouYinLiveMessageFilter.init();
      const observer = utils$1.mutationObserver(document.body, {
        config: {
          childList: true,
          subtree: true,
        },
        immediate: true,
        callback: () => {
          lockFn.run();
        },
      });
      return [
        addStyle(`
				/* 修复一下聊天室屏蔽了某些聊天导致上下抖动不停 */
				.webcast-chatroom___list > div{
					height: 100% !important;
				}
			`),
        () => observer.disconnect(),
      ];
    },
    execFilter(messageInst, method) {
      return DouYinLiveMessageFilter.checkMessageFilter(messageInst, method);
    },
  };
  var Hook = {
    $data: {
      document_addEventListener: [],
      element_addEventListener: [],
      setTimeout: [],
      setInterval: [],
      function_apply: [],
      function_call: [],
      defineProperty: [],
    },
    document_addEventListener(handler) {
      this.$data.document_addEventListener.push(handler);
      log.info("document.addEventListener hook新增劫持判断回调");
      if (this.$data.document_addEventListener.length > 1) return;
      const that = this;
      const weakMap = new WeakMap();
      const originAddEventListener = _unsafeWindow.document.addEventListener;
      const originRemoveEventListener = _unsafeWindow.document.removeEventListener;
      _unsafeWindow.document.addEventListener = function (...args) {
        const target = this;
        const eventName = args[0];
        const listener = args[1];
        const options = args[2];
        for (let index = 0; index < that.$data.document_addEventListener.length; index++) {
          const callback = that.$data.document_addEventListener[index];
          const result = Reflect.apply(callback, this, [target, eventName, listener, options]);
          if (typeof result === "function") {
            args[1] = result;
            weakMap.set(listener, {
              eventName,
              fn: result,
              options,
            });
            break;
          } else if (typeof result === "boolean" && !result) return;
        }
        return Reflect.apply(originAddEventListener, this, args);
      };
      _unsafeWindow.document.removeEventListener = function (...args) {
        const eventName = args[0];
        const listener = args[1];
        const options = args[2];
        if (weakMap.has(listener)) {
          const { eventName: __eventName__, fn: __listener__, options: __options__ } = weakMap.get(listener);
          let flag = false;
          if (eventName === __eventName__) {
            if (typeof options === "boolean" && options === __options__) flag = true;
            else if (
              typeof options === "object" &&
              typeof __options__ === "object" &&
              options["capture"] === __options__["capture"]
            )
              flag = true;
            else if (options == options) flag = true;
          }
          if (flag) args[1] = __listener__;
        }
        return Reflect.apply(originRemoveEventListener, this, args);
      };
    },
    element_addEventListener(handler) {
      this.$data.element_addEventListener.push(handler);
      log.info("Element.prototype.addEventListener hook新增劫持判断回调");
      if (this.$data.element_addEventListener.length > 1) return;
      const that = this;
      const weakMap = new WeakMap();
      const originAddEventListener = _unsafeWindow.Element.prototype.addEventListener;
      const originRemoveEventListener = _unsafeWindow.Element.prototype.removeEventListener;
      _unsafeWindow.Element.prototype.addEventListener = function (...args) {
        const target = this;
        const eventName = args[0];
        const listener = args[1];
        const options = args[2];
        for (let index = 0; index < that.$data.element_addEventListener.length; index++) {
          const callback = that.$data.element_addEventListener[index];
          const result = Reflect.apply(callback, this, [target, eventName, listener, options]);
          if (typeof result === "function") {
            args[1] = result;
            weakMap.set(listener, {
              eventName,
              fn: result,
              options,
            });
            break;
          } else if (typeof result === "boolean" && !result) return;
        }
        return Reflect.apply(originAddEventListener, this, args);
      };
      _unsafeWindow.Element.prototype.removeEventListener = function (...args) {
        const eventName = args[0];
        const listener = args[1];
        const options = args[2];
        if (weakMap.has(listener)) {
          const { eventName: __eventName__, fn: __listener__, options: __options__ } = weakMap.get(listener);
          let flag = false;
          if (__eventName__ === eventName) {
            if (typeof options === "boolean" && options === __options__) flag = true;
            else if (
              typeof options === "object" &&
              typeof __options__ === "object" &&
              options["capture"] === __options__["capture"]
            )
              flag = true;
            else if (options == __options__) flag = true;
          }
          if (flag) args[1] = __listener__;
        }
        return Reflect.apply(originRemoveEventListener, this, args);
      };
    },
    setTimeout(handler) {
      this.$data.setTimeout.push(handler);
      log.info("window.setTimeout hook新增劫持");
      if (this.$data.setTimeout.length > 1) return;
      const that = this;
      const originSetTimeout = _unsafeWindow.setTimeout;
      _unsafeWindow.setTimeout = function (...args) {
        const fn = args[0];
        const timeout = args[1];
        for (let index = 0; index < that.$data.setTimeout.length; index++) {
          const item = that.$data.setTimeout[index];
          const result = item(fn, timeout);
          if (typeof result === "boolean" && !result) return;
          if (typeof result === "function") {
            args[0] = result;
            break;
          }
        }
        return Reflect.apply(originSetTimeout, this, args);
      };
    },
    setInterval(handler) {
      this.$data.setInterval.push(handler);
      log.info("window.setInterval hook新增劫持");
      if (this.$data.setInterval.length > 1) return;
      const that = this;
      const originSetInterval = _unsafeWindow.setInterval;
      _unsafeWindow.setInterval = function (...args) {
        const fn = args[0];
        const timeout = args[1];
        for (let index = 0; index < that.$data.setInterval.length; index++) {
          const item = that.$data.setInterval[index];
          const result = item(fn, timeout);
          if (typeof result === "boolean" && !result) return;
          if (typeof result === "function") {
            args[0] = result;
            break;
          }
        }
        return Reflect.apply(originSetInterval, this, args);
      };
    },
    function_apply(handler) {
      this.$data.function_apply.push(handler);
      log.info("Function.prototype.apply hook新增劫持");
      if (this.$data.function_apply.length > 1) return;
      const that = this;
      const originApply = _unsafeWindow.Function.prototype.apply;
      _unsafeWindow.Function.prototype.apply = function (...args) {
        const thisArg = args[0];
        const argArray = args[1];
        let fn = this;
        for (let index = 0; index < that.$data.function_apply.length; index++) {
          const item = that.$data.function_apply[index];
          if (typeof item.paramsHandler === "function") {
            const handlerResult = item.paramsHandler(fn, thisArg, argArray, args);
            if (handlerResult != null) {
              if (handlerResult.args) {
                if ("thisArg" in handlerResult.args) args[0] = handlerResult.args.thisArg;
                if ("argArray" in handlerResult.args) args[1] = handlerResult.args.argArray;
                if (typeof handlerResult.args.fn === "function") fn = handlerResult.args.fn;
              }
              if (handlerResult.preventDefault) {
                if ("result" in handlerResult) return handlerResult.result;
                return;
              }
              break;
            }
          }
        }
        let result = originApply.call(fn, ...args);
        for (let index = 0; index < that.$data.function_apply.length; index++) {
          const item = that.$data.function_apply[index];
          if (typeof item.returnsHandler === "function") {
            let handlerResult = item.returnsHandler(fn, args[0], args[1], result, args);
            if (handlerResult != null && "result" in handlerResult) result = handlerResult.result;
          }
        }
        return result;
      };
    },
    function_call(handler) {
      this.$data.function_call.push(handler);
      log.info("Function.prototype.call hook新增劫持");
      if (this.$data.function_call.length > 1) return;
      const that = this;
      const originCall = _unsafeWindow.Function.prototype.call;
      _unsafeWindow.Function.prototype.call = function (...args) {
        const thisArg = args[0];
        const argArray = args.slice(1);
        let fn = this;
        for (let index = 0; index < that.$data.function_call.length; index++) {
          const item = that.$data.function_call[index];
          if (typeof item.paramsHandler === "function") {
            const handlerResult = item.paramsHandler(fn, thisArg, argArray, args);
            if (handlerResult != null) {
              if (handlerResult.args) {
                if ("thisArg" in handlerResult.args) args[0] = handlerResult.args.thisArg;
                if ("argArray" in handlerResult.args) args.splice(1, argArray.length, ...handlerResult.args.argArray);
                if (typeof handlerResult.args.fn === "function") fn = handlerResult.args.fn;
              }
              if (handlerResult.preventDefault) {
                if ("result" in handlerResult) return handlerResult.result;
                return;
              }
              break;
            }
          }
        }
        let result = originCall.apply(fn, args);
        for (let index = 0; index < that.$data.function_call.length; index++) {
          const item = that.$data.function_call[index];
          if (typeof item.returnsHandler === "function") {
            const handlerResult = item.returnsHandler(fn, args[0], args[1], result, args);
            if (handlerResult != null && "result" in handlerResult) result = handlerResult.result;
          }
        }
        return result;
      };
    },
    defineProperty(handler) {
      this.$data.defineProperty.push(handler);
      log.info("Object.defineProperty hook新增劫持");
      if (this.$data.defineProperty.length > 1) return;
      const that = this;
      const originDefineProperty = _unsafeWindow.Object.defineProperty;
      _unsafeWindow.Object.defineProperty = function (...args) {
        const target = args[0];
        const key = args[1];
        const attributes = args[2];
        for (let index = 0; index < that.$data.defineProperty.length; index++) {
          const item = that.$data.defineProperty[index];
          const result = item(target, key, attributes);
          if (result != null) {
            args[0] = result.target;
            args[1] = result.key;
            args[2] = result.attributes;
            break;
          }
        }
        return Reflect.apply(originDefineProperty, this, args);
      };
    },
    window_webpack(webpackName = "webpackJsonp", mainCoreData, handler) {
      let webpackList = void 0;
      OriginPrototype.Object.defineProperty(_unsafeWindow, webpackName, {
        get() {
          return webpackList;
        },
        set(value) {
          webpackList = value;
          const originPush = value.push;
          value.push = function (...args) {
            const __mainCoreData = args[0][0];
            let isCoreIdMatched = false;
            if (typeof mainCoreData === "function") {
              const ret = mainCoreData(__mainCoreData);
              if (typeof ret === "boolean") isCoreIdMatched = ret;
            } else {
              isCoreIdMatched = mainCoreData == __mainCoreData;
              if (!isCoreIdMatched) {
                if (Array.isArray(mainCoreData) && Array.isArray(__mainCoreData))
                  isCoreIdMatched = JSON.stringify(mainCoreData) === JSON.stringify(__mainCoreData);
              }
            }
            if (isCoreIdMatched) {
              const exportObj = args[0][1];
              OriginPrototype.Object.keys(exportObj).forEach((keyName) => {
                const fn = exportObj[keyName];
                if (typeof fn === "function")
                  args[0][1][keyName] = function (...args2) {
                    const result = fn.call(this, ...args2);
                    const exports = args2[0];
                    args2[0] = handler(exports);
                    return result;
                  };
              });
            }
            return originPush.call(this, ...args);
          };
        },
      });
    },
  };
  var DouYinHook = {
    $data: { hookElementAddEventListener: [] },
    init() {
      Panel.execMenuOnce("hookKeyboard", () => {
        return DouYinHook.hookKeyboard();
      });
      Panel.execMenu("dy-cookie-remove__ac__", () => {
        this.removeCookie();
      });
    },
    removeCookie() {
      ["__ac_signature", "__ac_referer", "__ac_nonce"].forEach((cookieName) => {
        cookieManager.delete(
          {
            name: cookieName,
            firstPartyDomain: "",
          },
          (error) => {
            if (error) log.error(`移除Cookie失败 ==> ${cookieName}`, error);
            else log.success(`移除Cookie成功 ==> ${cookieName}`);
          }
        );
      });
    },
    hookKeyboard() {
      const isIgnore = ($target) => {
        const $shadowRootActive = document.activeElement?.shadowRoot?.activeElement;
        const $active = $target ?? $shadowRootActive ?? document.activeElement;
        if ($active == null) return true;
        if (["input", "textarea"].includes($active?.tagName?.toLowerCase())) return true;
        if (
          Boolean(
            $active?.closest(".DraftEditor-editorContainer") ||
            $active?.closest(".im-richtext-container") ||
            $active?.closest(".comment-input-container") ||
            $active?.closest(".danmakuInputContainer")
          )
        )
          return true;
        if ($active?.closest(".pops") && $active?.getRootNode() instanceof ShadowRoot) return true;
        if ($active?.closest("[contenteditable]")) return true;
        return false;
      };
      let timeId;
      const callback = (keyboardEvent) => {
        let stopPropagation = false;
        const code = keyboardEvent.code;
        const otherCodeList = [];
        if (keyboardEvent.ctrlKey) otherCodeList.push("ctrl");
        if (keyboardEvent.altKey) otherCodeList.push("alt");
        if (keyboardEvent.metaKey) otherCodeList.push("meta");
        if (keyboardEvent.shiftKey) otherCodeList.push("shift");
        if (isIgnore()) {
          stopPropagation = false;
          return stopPropagation;
        }
        let keyboardConfigList = [
          {
            enableKey: "dy-keyboard-hook-likeOrDislike",
            code: ["KeyZ", "Space"],
            callback(option) {
              if (option.code === "KeyZ") return true;
              if (option.code !== "Space") return;
              if (DouYinRouter.isChat() || DouYinRouter.isLive()) return;
              utils$1.workerClearTimeout(timeId);
              if (isIgnore()) return;
              timeId = utils$1.workerSetTimeout(() => {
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
        const otherKeyboardConfigList = [];
        if (DouYinRouter.isIndex())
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
        else if (DouYinRouter.isLive()) {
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
          keyboardConfigList = utils$1.uniqueArray(keyboardConfigList, otherKeyboardConfigList, (it1, it2) => {
            return it1.code.toSorted().toString() === it2.code.toSorted().toString();
          });
        }
        keyboardConfigList = otherKeyboardConfigList.concat(keyboardConfigList);
        for (let index = 0; index < keyboardConfigList.length; index++) {
          const config = keyboardConfigList[index];
          if (!config.code.includes(code)) continue;
          if (Array.isArray(config.otherCodeList) && config.otherCodeList.length) {
            if (config.otherCodeList.find((it) => !otherCodeList.includes(it))) continue;
          }
          if (!Panel.getValue(config.enableKey)) continue;
          if (typeof config.callback === "function") {
            const result = config.callback({
              code,
              otherCodeList,
              keyboardEvent,
            });
            if (result == null) continue;
            else if (typeof result === "boolean" && result) {
            }
          }
          stopPropagation = true;
          break;
        }
        return stopPropagation;
      };
      return domUtils.on(
        document,
        "keydown",
        (keyboardEvent) => {
          if (Reflect.get(keyboardEvent, "disableHook")) return;
          if (callback(keyboardEvent)) domUtils.preventEvent(keyboardEvent, true);
        },
        {
          capture: true,
          overrideTarget: false,
        }
      ).off;
    },
    liveMessage() {
      log.info(`对直播消息过滤的劫持`);
      Hook.window_webpack(
        "webpackChunkdouyin_live_v2",
        () => {
          return true;
        },
        (webpackExports) => {
          if (webpackExports == null || typeof webpackExports?.exports !== "object" || webpackExports?.exports == null)
            return webpackExports;
          if (webpackExports.loaded) return webpackExports;
          OriginPrototype.Object.values(webpackExports?.exports).forEach((value) => {
            if (typeof value !== "function") return;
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
              const version = value?.VERSION;
              log.success(`version：${version}`);
              const start = value.prototype.start;
              value.prototype.start = function (...args) {
                const decoder = this?.decoder;
                if (typeof decoder?.decode === "function") {
                  log.success(`hook live message decode success`);
                  const decode = decoder?.decode;
                  this.decoder.decode = async function (...args2) {
                    const [, method] = args2;
                    const payload = await Reflect.apply(decode, this, args2);
                    const flag = await DouYinLiveMessage.execFilter({ payload }, method);
                    if (typeof flag === "boolean" && flag) {
                      log.success(`过滤：`, payload);
                      return;
                    }
                    return payload;
                  };
                }
                if (typeof start === "function") return Reflect.apply(start, this, args);
              };
            }
          });
          return webpackExports;
        }
      );
    },
    async hookLiveMessageDecoder() {
      DouYinLiveMessageFilter.init();
      const decoder = await domUtils.wait(() => {
        const decoder = unsafeWindow["__MESSAGE_INSTANCE__"]?.decoder;
        return {
          data: decoder,
          success: typeof decoder?.decode === "function",
        };
      }, 5e3);
      if (!decoder) {
        log.warn("can't find live message decoder");
        return DouYinLiveMessage.filterMessage();
      }
      log.success("hook live message decode success");
      const decode = decoder?.decode;
      decoder.decode = async function (...args2) {
        const [_, method] = args2;
        const payload = await Reflect.apply(decode, this, args2);
        const flag = await DouYinLiveMessage.execFilter({ payload }, method);
        if (typeof flag === "boolean" && flag) return {};
        return payload;
      };
      return [
        () => {
          decoder.decode = decode;
        },
      ];
    },
  };
  var BlockLeftNavigator = {
    init() {
      Panel.exec(
        ["shieldLeftNavigator", "search-shieldLeftNavigator"],
        () => {
          return this.shieldLeftNavigator();
        },
        (keyList) => {
          const [mainKey, childKey] = keyList;
          const mainValue = Panel.getValue(mainKey);
          const childValue = Panel.getValue(childKey);
          if (DouYinRouter.isSearch()) {
            if (childValue == 1) return true;
            else if (childValue == 0) return false;
          }
          return mainValue;
        }
      );
      Panel.execMenuOnce("shieldLeftNavigator-tab-home", () => {
        return this.block_tab_home();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-recommend", () => {
        return this.block_tab_recommend();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-follow", () => {
        return this.block_tab_follow();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-friend", () => {
        return this.block_tab_friend();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-user_self", () => {
        return this.block_tab_user_self();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-live", () => {
        return this.block_tab_live();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-vs", () => {
        return this.block_tab_vs();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-series", () => {
        return this.block_tab_series();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-microgame", () => {
        return this.block_tab_microgame();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-ai-search", () => {
        return this.block_tab_ai_search();
      });
      Panel.execMenuOnce("shieldLeftNavigator-tab-activity", () => {
        return this.block_tab_activity();
      });
      Panel.execMenuOnce("shieldLeftNavigator-panel-menu-setting", () => {
        return this.block_panel_menu_setting();
      });
      Panel.execMenuOnce("shieldLeftNavigator-panel-menu-about", () => {
        return this.block_panel_menu_about();
      });
      Panel.execMenuOnce("shieldLeftNavigator-panel-menu-q_a", () => {
        return this.block_panel_menu_q_a();
      });
      Panel.execMenuOnce("shieldLeftNavigator-panel-menu-survey", () => {
        return this.block_panel_menu_survey();
      });
    },
    shieldLeftNavigator() {
      log.info("【屏蔽】左侧导航栏");
      const result = [];
      result.push(addBlockCSS("#douyin-navigation"));
      result.push(
        addStyle(`
			/* 修复顶部导航栏的宽度 */
			#douyin-header{
				width: 100%;
			}`)
      );
      return result;
    },
    block_tab_home() {
      log.info("【屏蔽】精选");
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has(.tab-discover)');
    },
    block_tab_recommend() {
      log.info("【屏蔽】推荐");
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has(.tab-recommend)');
    },
    block_tab_ai_search() {
      log.info(`【屏蔽】AI搜索/抖音`);
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has([class^="tab-aisearch"])');
    },
    block_tab_follow() {
      log.info("【屏蔽】关注");
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has(.tab-follow)');
    },
    block_tab_friend() {
      log.info("【屏蔽】朋友");
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has(.tab-friend)');
    },
    block_tab_user_self() {
      log.info("【屏蔽】我的");
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div > div:has(.tab-user_self)');
    },
    block_tab_activity() {
      log.info(`【屏蔽】activity`);
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has([class^="tab-activity_"])');
    },
    block_tab_live() {
      log.info("【屏蔽】直播");
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has(.tab-live)');
    },
    block_tab_vs() {
      log.info("【屏蔽】放映厅");
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has(.tab-vs)');
    },
    block_tab_series() {
      log.info(`短剧`);
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has(.tab-series)');
    },
    block_tab_microgame() {
      log.info(`【屏蔽】小游戏`);
      return addBlockCSS('[data-e2e="douyin-navigation"] > div > div > div > div:has(.tab-microgame)');
    },
    block_panel_menu_setting() {
      log.info(`【屏蔽】设置`);
      return addBlockCSS(
        '[data-e2e="douyin-navigation"] #panel-menu div:has(>#btn-feelgood) > div:has(path[d="M13.6032 3.57455L13.6012 3.5734C13.1238 3.29458 12.5424 3.17798 12.003 3.17798C11.4626 3.17798 10.8801 3.29506 10.4003 3.57252L10.4002 3.57256L5.91125 6.16801C5.8962 6.17671 5.88145 6.18593 5.86705 6.19566L5.84354 6.21152C5.45545 6.47347 5.12936 6.69357 4.8772 6.89334C4.615 7.10106 4.37899 7.32726 4.20899 7.62136C4.03466 7.92295 3.96491 8.23437 3.93338 8.55508C3.90423 8.8515 3.90425 9.20597 3.90427 9.6083V9.60833L3.90427 9.64131V14.3507L3.90427 14.3836V14.3837C3.90425 14.7881 3.90423 15.144 3.93334 15.4414C3.96481 15.7628 4.03439 16.0749 4.20852 16.377C4.37847 16.6719 4.61457 16.8985 4.877 17.1066C5.12925 17.3066 5.45543 17.5267 5.84343 17.7886L5.86705 17.8046C5.88145 17.8143 5.8962 17.8235 5.91125 17.8322L10.4002 20.4276C10.8801 20.7051 11.4625 20.8222 12.003 20.8222C12.5424 20.8222 13.1239 20.7056 13.6013 20.4267L13.6032 20.4257L18.0887 17.8322C18.1038 17.8235 18.1185 17.8143 18.1329 17.8046L18.1565 17.7887C18.5445 17.5267 18.8706 17.3066 19.1228 17.1069C19.385 16.8991 19.621 16.6729 19.791 16.3789C19.9653 16.0773 20.0351 15.7658 20.0666 15.4451C20.0957 15.1487 20.0957 14.7942 20.0957 14.3919V14.3919L20.0957 14.3589V9.64131L20.0957 9.60833V9.60831C20.0957 9.20598 20.0957 8.8515 20.0666 8.55508C20.0351 8.23437 19.9653 7.92295 19.791 7.62136C19.621 7.32726 19.385 7.10106 19.1228 6.89334C18.8706 6.69357 18.5445 6.47347 18.1564 6.21153L18.1329 6.19566C18.1185 6.18593 18.1038 6.17671 18.0887 6.16801L13.6032 3.57455ZM11.1512 4.87106C11.3488 4.75678 11.656 4.67798 12.003 4.67798C12.3506 4.67798 12.6538 4.75694 12.8454 4.86907L12.8454 4.86908L12.8489 4.87109L17.3153 7.45352C17.7211 7.72744 17.9929 7.91194 18.1913 8.06909C18.3882 8.22508 18.4583 8.31311 18.4923 8.37202C18.522 8.42343 18.5543 8.50378 18.5738 8.70186C18.5949 8.91616 18.5957 9.1962 18.5957 9.64131V14.3589C18.5957 14.804 18.5949 15.0841 18.5738 15.2983C18.5543 15.4964 18.522 15.5768 18.4923 15.6282C18.4583 15.6871 18.3882 15.7751 18.1913 15.9311C17.9929 16.0883 17.7211 16.2728 17.3153 16.5467L12.8489 19.1291L12.8489 19.1291L12.8454 19.1311C12.6538 19.2433 12.3506 19.3222 12.003 19.3222C11.656 19.3222 11.3488 19.2434 11.1512 19.1292L11.1511 19.1291L6.68465 16.5467C6.27885 16.2727 6.00712 16.0883 5.80886 15.9311C5.61219 15.7752 5.54221 15.6871 5.50811 15.628C5.47819 15.5761 5.44575 15.4948 5.42621 15.2952C5.4051 15.0796 5.40427 14.7978 5.40427 14.3507V9.64131C5.40427 9.1962 5.40511 8.91616 5.42618 8.70186C5.44565 8.50378 5.47793 8.42343 5.50764 8.37202C5.54169 8.31311 5.61175 8.22508 5.80866 8.06909C6.00703 7.91194 6.27888 7.72744 6.68464 7.45352L11.1511 4.87109L11.1512 4.87106ZM10.029 12C10.029 10.9114 10.9114 10.0289 12 10.0289C13.0886 10.0289 13.9711 10.9114 13.9711 12C13.9711 13.0886 13.0886 13.971 12 13.971C10.9114 13.971 10.029 13.0886 10.029 12ZM12 8.52893C10.083 8.52893 8.52896 10.083 8.52896 12C8.52896 13.917 10.083 15.471 12 15.471C13.917 15.471 15.4711 13.917 15.4711 12C15.4711 10.083 13.917 8.52893 12 8.52893Z"])'
      );
    },
    block_panel_menu_about() {
      log.info(`【屏蔽】关于`);
      return addBlockCSS(
        '[data-e2e="douyin-navigation"] #panel-menu div:has(>#btn-feelgood) > div:has(path[d="M5.68365 7.62549C5.68365 6.55301 6.55307 5.68359 7.62555 5.68359C8.69803 5.68359 9.56744 6.55301 9.56744 7.62549C9.56744 8.69797 8.69803 9.56738 7.62555 9.56738C6.55307 9.56738 5.68365 8.69797 5.68365 7.62549ZM7.62555 4.18359C5.72464 4.18359 4.18365 5.72458 4.18365 7.62549C4.18365 9.52639 5.72464 11.0674 7.62555 11.0674C9.52645 11.0674 11.0674 9.52639 11.0674 7.62549C11.0674 5.72458 9.52645 4.18359 7.62555 4.18359ZM5.68365 16.3741C5.68365 15.3017 6.55307 14.4322 7.62555 14.4322C8.69803 14.4322 9.56744 15.3017 9.56744 16.3741C9.56744 17.4466 8.69803 18.316 7.62555 18.316C6.55307 18.316 5.68365 17.4466 5.68365 16.3741ZM7.62555 12.9322C5.72464 12.9322 4.18365 14.4732 4.18365 16.3741C4.18365 18.275 5.72464 19.816 7.62555 19.816C9.52646 19.816 11.0674 18.275 11.0674 16.3741C11.0674 14.4732 9.52646 12.9322 7.62555 12.9322ZM16.3741 5.68359C15.3017 5.68359 14.4322 6.55301 14.4322 7.62549C14.4322 8.69797 15.3017 9.56738 16.3741 9.56738C17.4466 9.56738 18.316 8.69797 18.316 7.62549C18.316 6.55301 17.4466 5.68359 16.3741 5.68359ZM12.9322 7.62549C12.9322 5.72458 14.4732 4.18359 16.3741 4.18359C18.275 4.18359 19.816 5.72458 19.816 7.62549C19.816 9.52639 18.275 11.0674 16.3741 11.0674C14.4732 11.0674 12.9322 9.52639 12.9322 7.62549ZM14.4322 16.3741C14.4322 15.3017 15.3017 14.4322 16.3741 14.4322C17.4466 14.4322 18.316 15.3017 18.316 16.3741C18.316 17.4466 17.4466 18.316 16.3741 18.316C15.3017 18.316 14.4322 17.4466 14.4322 16.3741ZM16.3741 12.9322C14.4732 12.9322 12.9322 14.4732 12.9322 16.3741C12.9322 18.275 14.4732 19.816 16.3741 19.816C18.275 19.816 19.816 18.275 19.816 16.3741C19.816 14.4732 18.275 12.9322 16.3741 12.9322Z"])'
      );
    },
    block_panel_menu_q_a() {
      log.info(`【屏蔽】问题/反馈`);
      return addBlockCSS(
        '[data-e2e="douyin-navigation"] #panel-menu div:has(>#btn-feelgood) > div:has(path[d="M11.9999 4.75C7.99575 4.75 4.74976 7.99599 4.74976 12.0001C4.74976 16.0043 7.99575 19.2502 11.9999 19.2502C16.004 19.2502 19.25 16.0043 19.25 12.0001C19.25 10.5774 18.841 9.2525 18.1344 8.13394C16.8488 6.0989 14.5816 4.75 11.9999 4.75ZM3.24976 12.0001C3.24976 7.16756 7.16732 3.25 11.9999 3.25C15.1176 3.25 17.8537 4.88105 19.4025 7.33284C20.2561 8.68408 20.75 10.2856 20.75 12.0001C20.75 16.8327 16.8324 20.7502 11.9999 20.7502C7.16732 20.7502 3.24976 16.8327 3.24976 12.0001ZM8.25 10C8.25 7.92894 9.92894 6.25 12 6.25C14.0711 6.25 15.75 7.92894 15.75 10C15.75 11.8142 14.4617 13.3275 12.75 13.675V14.5H11.25V13C11.25 12.5858 11.5858 12.25 12 12.25C13.2426 12.25 14.25 11.2426 14.25 10C14.25 8.75736 13.2426 7.75 12 7.75C10.7574 7.75 9.75 8.75736 9.75 10H8.25ZM13.25 16.5625C13.25 17.2528 12.6903 17.8125 12 17.8125C11.3097 17.8125 10.75 17.2528 10.75 16.5625C10.75 15.8722 11.3097 15.3125 12 15.3125C12.6903 15.3125 13.25 15.8722 13.25 16.5625Z"])'
      );
    },
    block_panel_menu_survey() {
      log.info(`【屏蔽】用户体验调研`);
      return addBlockCSS('[data-e2e="douyin-navigation"] #panel-menu #btn-feelgood');
    },
  };
  var blockLeftNavigatorOther = {
    init() {
      Panel.execMenuOnce("shieldLeftNavigator-tab-follow-red-dot", () => {
        return this.tabFollowRedHot();
      });
    },
    tabFollowRedHot() {
      log.info(`【屏蔽】左侧导航栏关注右边的小红点`);
      return addBlockCSS(
        '[data-e2e="douyin-navigation"] > div > div > div .tab-follow a > div:has(svg):nth-child(3)',
        '[data-e2e="douyin-navigation"] > div > div > div .tab-follow a > div:nth-child(3):not(:has(>div>*))'
      );
    },
  };
  var BlockSearchFrame = {
    init() {
      Panel.execMenuOnce("shieldSearch", () => {
        return this.shieldSearch();
      });
      Panel.execMenuOnce("blockSearchButton", () => {
        return this.blockSearchButton();
      });
      Panel.execMenuOnce("blockSearchSuggestion", () => {
        return this.blockSearchSuggestion();
      });
      Panel.execMenuOnce("shieldSearchPlaceholder", () => {
        return this.shieldSearchPlaceholder();
      });
      Panel.execMenuOnce("shieldSearchGuessYouWantToSearch", () => {
        return this.shieldSearchGuessYouWantToSearch();
      });
      Panel.execMenuOnce("shieldSearchTiktokHotspot", () => {
        return this.shieldSearchTiktokHotspot();
      });
    },
    shieldSearch() {
      log.info("【屏蔽】搜索框");
      return addBlockCSS(
        '#douyin-header div[data-click="doubleClick"] > div[data-click="doubleClick"] > div:has(input[data-e2e="searchbar-input"])'
      );
    },
    blockSearchButton() {
      log.info(`【屏蔽】搜索按钮`);
      return addBlockCSS('div:empty:has(+button[data-e2e="searchbar-button"])', 'button[data-e2e="searchbar-button"]');
    },
    blockSearchSuggestion() {
      log.info(`【屏蔽】搜索建议`);
      return addBlockCSS('button[data-e2e="searchbar-button"]+div:has([data-text])');
    },
    shieldSearchPlaceholder() {
      log.info("【屏蔽】搜索框的提示");
      const result = [];
      result.push(
        addBlockCSS(
          '#douyin-header div[data-click="doubleClick"] > div[data-click="doubleClick"] > div div:has( + input[data-e2e="searchbar-input"])'
        )
      );
      result.push(
        addStyle(`
			#douyin-header div[data-click="doubleClick"] > div[data-click="doubleClick"] > div input[data-e2e="searchbar-input"]::placeholder{
				color: transparent;
			}`)
      );
      return result;
    },
    shieldSearchGuessYouWantToSearch() {
      log.info("【屏蔽】搜索-猜你想搜");
      return addBlockCSS(
        'button[data-e2e="searchbar-button"] + div div:has( + div[data-e2e="search-guess-container"])',
        'button[data-e2e="searchbar-button"] + div div[data-e2e="search-guess-container"]'
      );
    },
    shieldSearchTiktokHotspot() {
      log.info("【屏蔽】搜索-抖音热点");
      return addBlockCSS(
        'button[data-e2e="searchbar-button"] + div div:has( + div[data-e2e="search-hot-container"])',
        'button[data-e2e="searchbar-button"] + div div[data-e2e="search-hot-container"]'
      );
    },
  };
  var BlockTopNavigator = {
    init() {
      Panel.execMenuOnce(
        "shieldClientTip",
        () => {
          return this.shieldClientTip();
        },
        void 0,
        true
      );
      Panel.execMenuOnce(
        "shieldFillingBricksAndStones",
        () => {
          return this.shieldFillingBricksAndStones();
        },
        void 0,
        true
      );
      Panel.execMenuOnce(
        "shieldClient",
        () => {
          return this.shieldClient();
        },
        void 0,
        true
      );
      Panel.execMenuOnce(
        "shieldQuickAccess",
        () => {
          return this.shieldQuickAccess();
        },
        void 0,
        true
      );
      Panel.execMenuOnce(
        "shieldNotifitation",
        () => {
          return this.shieldNotifitation();
        },
        void 0,
        true
      );
      Panel.execMenuOnce(
        "shieldPrivateMessage",
        () => {
          return this.shieldPrivateMessage();
        },
        void 0,
        true
      );
      Panel.execMenuOnce(
        "shieldSubmission",
        () => {
          return this.shieldSubmission();
        },
        void 0,
        true
      );
      Panel.execMenuOnce(
        "shieldWallpaper",
        () => {
          return this.shieldWallpaper();
        },
        void 0,
        true
      );
      Panel.execMenuOnce("shield-topNav-rightMenu", () => {
        return this.shieldRightMenu();
      });
      Panel.execMenuOnce("shield-topNav-rightMenu-more", () => {
        return this.shieldRightMenuMore();
      });
      Panel.execMenuOnce("shield-topNav-rightMenu-loginAvatar", () => {
        return this.shieldRightMenuLoginAvatar();
      });
      Panel.execMenuOnce("shield-topNav-ai-search", () => {
        return this.shieldAISearch();
      });
    },
    shieldTopNavigator() {
      log.info("【屏蔽】顶部导航栏");
      const result = [];
      result.push(addBlockCSS("#douyin-header"));
      result.push(
        addStyle(`
			/* 修复视频的高度 */
			#douyin-right-container{
				padding-top: 0px !important;
			}
			/* 兼容手机模式 */
			@media screen and (max-width: 550px)  and (orientation: portrait) {
				.is-mobile-pc{
					--header-height: 0px !important;
				}
			}
		`)
      );
      result.push(
        addStyle(`
       /* pc端 or mobile端*/
      @media screen and ((min-width: 800px) or ((max-width: 550px) and (orientation: portrait))) {
        #slidelist{
          --recommend-video-slide-show-opt: 0px;
        }
        #slidelist .page-recommend-container{
          margin: 0px !important;
          height: calc(${window.innerHeight}px - var(--recommend-video-slide-show-opt)) !important;
          height: calc(round(nearest, 100dvh, 1px) - var(--recommend-video-slide-show-opt)) !important;
        }
        /* 当前播放的视频 */
        #slidelist .page-recommend-container:has([data-e2e="feed-active-video"]),
        /* 当前播放的直播 */
        #slidelist .page-recommend-container:has([data-e2e="feed-live"] [data-e2e="live-slider"]){
          margin-bottom: 12px !important;
        }
      }
			`)
      );
      if (DouYinRouter.isSearch())
        result.push(
          addStyle(`
				/* 把搜索顶部的工具栏置顶 */
				#search-content-area > div > div:nth-child(1) > div:nth-child(1){
					top: 0;
				}`)
        );
      return result;
    },
    shieldFillingBricksAndStones() {
      log.info("【屏蔽】充钻石");
      const result = [];
      const iconPath = `d="M12.8013 19.9762C12.3693 20.4436 11.6307 20.4436 11.1986 19.9762L3.11756 11.2346C2.74913 10.8361 2.72958 10.2274 3.07168 9.80599L6.92716 5.05714C7.13438 4.8019 7.44562 4.65369 7.77439 4.65369H16.2256C16.5544 4.65369 16.8656 4.8019 17.0728 5.05714L20.9283 9.80599C21.2704 10.2274 21.2508 10.8361 20.8824 11.2346L12.8013 19.9762ZM4.45944 10.4765L12 18.6334L19.5405 10.4765L16.031 6.15369H7.96901L4.45944 10.4765ZM16.0867 9.09336L16.0954 10.4557C15.3615 10.4557 14.6822 10.2315 14.1281 9.85065V12.5739C14.1281 13.9502 12.964 15.0659 11.5281 15.0659C10.0922 15.0659 8.9281 13.9502 8.9281 12.5739C8.9281 11.1976 10.0922 10.0819 11.5281 10.0819C11.6486 10.0819 11.7672 10.0897 11.8834 10.1049V11.4964C11.7713 11.4625 11.6519 11.4442 11.5281 11.4442C10.8771 11.4442 10.3494 11.95 10.3494 12.5739C10.3494 13.1978 10.8771 13.7036 11.5281 13.7036C12.179 13.7036 12.7067 13.1978 12.7067 12.5739V7.21604H14.1281C14.1281 8.25285 15.005 9.09336 16.0867 9.09336Z"`;
      result.push(
        addBlockCSS(
          `div[id^="douyin-header-menu"] pace-island > div > div:has(path[${iconPath}])`,
          'body .semi-portal .semi-portal-inner li.semi-dropdown-item:has(a[href*="douyin_recharge"])'
        )
      );
      if (DouYinRouter.isSearch())
        result.push(addBlockCSS(`div[id^="douyin-header-menu"] >  div > div > div:has(path[${iconPath}])`));
      else if (DouYinRouter.isLive())
        result.push(
          addBlockCSS(
            '#douyin-header pace-island[id^="island"] > div[class]:not([data-click]):has(div[data-e2e="something-button"]) > :has(path[d="M12.8013 19.9762C12.3693 20.4436 11.6307 20.4436 11.1986 19.9762L3.11756 11.2346C2.74913 10.8361 2.72958 10.2274 3.07168 9.80599L6.92716 5.05714C7.13438 4.8019 7.44562 4.65369 7.77439 4.65369H16.2256C16.5544 4.65369 16.8656 4.8019 17.0728 5.05714L20.9283 9.80599C21.2704 10.2274 21.2508 10.8361 20.8824 11.2346L12.8013 19.9762ZM4.45944 10.4765L12 18.6334L19.5405 10.4765L16.031 6.15369H7.96901L4.45944 10.4765ZM16.0867 9.09336L16.0954 10.4557C15.3615 10.4557 14.6822 10.2315 14.1281 9.85065V12.5739C14.1281 13.9502 12.964 15.0659 11.5281 15.0659C10.0922 15.0659 8.9281 13.9502 8.9281 12.5739C8.9281 11.1976 10.0922 10.0819 11.5281 10.0819C11.6486 10.0819 11.7672 10.0897 11.8834 10.1049V11.4964C11.7713 11.4625 11.6519 11.4442 11.5281 11.4442C10.8771 11.4442 10.3494 11.95 10.3494 12.5739C10.3494 13.1978 10.8771 13.7036 11.5281 13.7036C12.179 13.7036 12.7067 13.1978 12.7067 12.5739V7.21604H14.1281C14.1281 8.25285 15.005 9.09336 16.0867 9.09336Z"])'
          )
        );
      return result;
    },
    shieldClient() {
      log.info("【屏蔽】客户端");
      const result = [];
      result.push(
        addBlockCSS(
          '#douyin-right-container pace-island[id^="island"] > div[class]:has(div[data-e2e="something-button"]) .dy-tip-container',
          'div[id^="douyin-header-menu"] pace-island > div > div[aria-describedby]:has(a[download^="douyin-downloader"])',
          'div[id^="douyin-header-menu"] pace-island > div > div[aria-describedby]:has(a[href*="/douyin-pc-web/"])',
          'div[id^="douyin-header-menu"] pace-island > div > div:has(path[d="M18 18.75H6V17.25H18V18.75Z"])'
        )
      );
      if (DouYinRouter.isSearch())
        result.push(
          addBlockCSS(
            'div:has(> div[data-e2e="something-button"] path[d="M18.404 19.018h-12v-1.5h12v1.5zM11.654 13.457v-8.19h1.5v8.19l3.22-3.22 1.06 1.061-4.5 4.5a.75.75 0 01-1.06 0l-4.5-4.5 1.06-1.06 3.22 3.22z"])',
            'div[id^="douyin-header-menu"] >  div > div > div:has(a[download^="douyin-downloader"])'
          )
        );
      else if (DouYinRouter.isLive())
        result.push(
          addBlockCSS(
            '#douyin-header pace-island[id^="island"] > div[class]:has(div[data-e2e="something-button"]) .dy-tip-container:has(a)',
            '#douyin-header pace-island[id^="island"] > div[class] span:has(a[download][href*="client"])',
            '.semi-portal-inner .semi-dropdown-content .semi-dropdown-item:has(a[download][href*="client"])'
          )
        );
      return result;
    },
    shieldQuickAccess() {
      log.info("【屏蔽】快捷访问");
      const result = [];
      result.push(
        addBlockCSS(
          'header pace-island[id^="island"] > div[class]:has(div[data-e2e="something-button"]) > :has(.quick-access-nav-icon)',
          'div[id^="douyin-header-menu"] pace-island > div > div:has(.quick-access-nav-icon)'
        )
      );
      if (DouYinRouter.isSearch()) {
        result.push(addBlockCSS("div:has(>div>div>.quick-access-nav-icon)"));
        domUtils.waitNode('li.semi-dropdown-item[role="menuitem"]:contains("快捷访问")', 1e4).then(($semi) => {
          domUtils.remove($semi);
        });
      } else if (DouYinRouter.isLive()) {
      }
      return result;
    },
    shieldNotifitation() {
      log.info("【屏蔽】通知");
      const result = [];
      result.push(
        addBlockCSS(
          '#douyin-right-container #douyin-header-menuCt pace-island[id^="island"] > div[class]:has(div[data-e2e="something-button"]) > :has(path[d="M11.9998 4.50037C9.02034 4.50037 6.55167 6.81159 6.35561 9.78463L5.94855 15.9572H18.0507L17.6441 9.78506C17.4482 6.81184 14.9795 4.50037 11.9998 4.50037ZM7.85236 9.88334C7.99643 7.6987 9.81045 6.00037 11.9998 6.00037C14.1893 6.00037 16.0034 7.69888 16.1473 9.88365L16.4486 14.4572H7.55073L7.85236 9.88334Z"])'
        )
      );
      if (DouYinRouter.isSearch())
        result.push(
          addBlockCSS(
            'div[id^="douyin-header-menu"] >  div > div > ul:has(path[d="M11.9998 4.50037C9.02034 4.50037 6.55167 6.81159 6.35561 9.78463L5.94855 15.9572H18.0507L17.6441 9.78506C17.4482 6.81184 14.9795 4.50037 11.9998 4.50037ZM7.85236 9.88334C7.99643 7.6987 9.81045 6.00037 11.9998 6.00037C14.1893 6.00037 16.0034 7.69888 16.1473 9.88365L16.4486 14.4572H7.55073L7.85236 9.88334Z"])'
          )
        );
      else if (DouYinRouter.isLive())
        result.push(
          addBlockCSS(
            'div[id^="douyin-header-menu"] pace-island[id^="island"] > * > :has(path[d="M11.9998 4.50037C9.02034 4.50037 6.55167 6.81159 6.35561 9.78463L5.94855 15.9572H18.0507L17.6441 9.78506C17.4482 6.81184 14.9795 4.50037 11.9998 4.50037ZM7.85236 9.88334C7.99643 7.6987 9.81045 6.00037 11.9998 6.00037C14.1893 6.00037 16.0034 7.69888 16.1473 9.88365L16.4486 14.4572H7.55073L7.85236 9.88334Z"])'
          )
        );
      return result;
    },
    shieldPrivateMessage() {
      log.info("【屏蔽】消息");
      const result = [];
      result.push(
        addBlockCSS(
          '#douyin-right-container pace-island[id^="island"] > div[class]:has(div[data-e2e="something-button"]) > ul:has(div[data-e2e="im-entry"])',
          '.xgplayer >div:has(svg path[d="M11.348 18.245l6.883-11.841A1.6 1.6 0 0 0 16.847 4L3.13 4.007c-1.402 0-2.125 1.675-1.165 2.696L6.59 11.62a.1.1 0 0 1 .023.04l1.816 6.23c.394 1.35 2.213 1.572 2.92.355zM3.13 5.508L16.848 5.5c.03 0 .043.007.05.01a.11.11 0 0 1 .036.04.11.11 0 0 1 .016.051c0 .008 0 .022-.016.05l-6.882 11.84a.14.14 0 0 1-.026.035.048.048 0 0 1-.012.008.117.117 0 0 1-.06.007.117.117 0 0 1-.059-.021.046.046 0 0 1-.01-.011.142.142 0 0 1-.016-.04l-1.644-5.64 4.84-3.803c.184-.145.014-.433-.201-.342l-5.669 2.39-4.137-4.399a.141.141 0 0 1-.026-.034.045.045 0 0 1-.004-.014.116.116 0 0 1 .01-.06.116.116 0 0 1 .037-.05.045.045 0 0 1 .013-.005.141.141 0 0 1 .042-.005z"])',
          '#douyin-header pace-island[id^="island"] > div[class]:has(div[data-e2e="something-button"]) > ul:has(div[data-e2e="im-entry"])'
        )
      );
      if (DouYinRouter.isSearch()) {
        log.info("搜索-【屏蔽】私信");
        result.push(
          addBlockCSS(
            'ul:has( div>div[data-e2e="im-entry"] )',
            'div[id^="douyin-header-menu"] >  div > div > ul:has([data-e2e="im-entry"])'
          )
        );
      }
      return result;
    },
    shieldSubmission() {
      log.info("【屏蔽】投稿");
      const result = [];
      const iconPath = `d="M11.3487 4.90125H11.3164H11.3164C10.2479 4.90124 9.40104 4.90124 8.71799 4.95587C8.01959 5.01173 7.42807 5.12824 6.88626 5.39747C5.95866 5.8584 5.20716 6.60991 4.74622 7.53751C4.477 8.07932 4.36048 8.67084 4.30462 9.36923C4.24999 10.0523 4.24999 10.8991 4.25 11.9677V12V12.0322C4.24999 13.1008 4.24999 13.9477 4.30462 14.6307C4.36048 15.3291 4.477 15.9206 4.74622 16.4624C5.20716 17.39 5.95866 18.1415 6.88626 18.6025C7.42807 18.8717 8.01959 18.9882 8.71799 19.0441C9.40104 19.0987 10.2479 19.0987 11.3164 19.0987H11.3487H12.6513H12.6836C13.7521 19.0987 14.599 19.0987 15.282 19.0441C15.9804 18.9882 16.5719 18.8717 17.1137 18.6025C18.0413 18.1415 18.7928 17.39 19.2538 16.4624C19.523 15.9206 19.6395 15.3291 19.6954 14.6307C19.75 13.9477 19.75 13.1008 19.75 12.0322V12V11.9677C19.75 10.8991 19.75 10.0523 19.6954 9.36923C19.6395 8.67084 19.523 8.07932 19.2538 7.53751C18.7928 6.60991 18.0413 5.8584 17.1137 5.39747C16.5719 5.12824 15.9804 5.01173 15.282 4.95587C14.599 4.90124 13.7521 4.90124 12.6836 4.90125H12.6513H11.3487ZM7.55376 6.74077C7.8529 6.59212 8.22981 6.4997 8.83757 6.45109C9.45382 6.4018 10.2407 6.40125 11.3487 6.40125H12.6513C13.7593 6.40125 14.5462 6.4018 15.1624 6.45109C15.7702 6.4997 16.1471 6.59212 16.4462 6.74077C17.0809 7.05614 17.5951 7.57033 17.9105 8.205C18.0591 8.50414 18.1515 8.88105 18.2002 9.48882C18.2494 10.1051 18.25 10.8919 18.25 12C18.25 13.108 18.2494 13.8949 18.2002 14.5111C18.1515 15.1189 18.0591 15.4958 17.9105 15.7949C17.5951 16.4296 17.0809 16.9438 16.4462 17.2592C16.1471 17.4078 15.7702 17.5002 15.1624 17.5488C14.5462 17.5981 13.7593 17.5987 12.6513 17.5987H11.3487C10.2407 17.5987 9.45382 17.5981 8.83757 17.5488C8.22981 17.5002 7.8529 17.4078 7.55376 17.2592C6.91909 16.9438 6.4049 16.4296 6.08952 15.7949C5.94088 15.4958 5.84846 15.1189 5.79985 14.5111C5.75056 13.8949 5.75 13.108 5.75 12C5.75 10.8919 5.75056 10.1051 5.79985 9.48882C5.84846 8.88105 5.94088 8.50414 6.08952 8.205C6.4049 7.57033 6.91909 7.05614 7.55376 6.74077ZM11.25 15V12.75H9V11.25H11.25V8.99997H12.75V11.25H15V12.75H12.75V15H11.25Z"`;
      result.push(addBlockCSS(`div[id^="douyin-header-menu"] pace-island > div > div:has(path[${iconPath}])`));
      if (DouYinRouter.isSearch())
        result.push(addBlockCSS(`div[id^="douyin-header-menu"] >  div > div > div:has(path[${iconPath}])`));
      else if (DouYinRouter.isLive())
        result.push(
          addBlockCSS(
            '#douyin-header pace-island[id^="island"] > div[class]:has(div[data-e2e="something-button"]) > :has(ul[data-e2e="cooperate-list"])'
          )
        );
      return result;
    },
    shieldClientTip() {
      log.info("【屏蔽】客户端提示");
      const result = [];
      result.push(
        addBlockCSS(
          'ul li div[data-e2e="something-button"] + div div:has(>a[download*="douyin-downloader"])',
          '#douyin-header pace-island[id^="island_"] ul > div:has(>a[class][download])',
          '#douyin-header pace-island[id^="island_"] ul[class] li div[data-e2e="im-entry"]  div>div div div:has(a[download][href])',
          '#douyin-header header div[id^="douyin-header-menu"] pace-island[id^="island_"] .dy-tip-container div:has(+ #wallpaper-modal)',
          ".imChatClientGuideDownloadBar"
        )
      );
      if (DouYinRouter.isSearch())
        result.push(
          addBlockCSS(
            'div[id^="douyin-header-menu"] ul li div[data-e2e="im-entry"] div > div > div:has(>a[download*="douyin-downloader"])',
            'div[id^="douyin-header-menu"] ul > div:has(>a[download*="douyin-downloader"])'
          )
        );
      return result;
    },
    shieldWallpaper() {
      log.info("【屏蔽】壁纸");
      const result = [];
      result.push(
        addBlockCSS(
          'div[id^="douyin-header-menu"] pace-island > div > div:has(span.semi-icon path[d="M9.10335 4.79386C8.86882 4.64984 8.57425 4.64585 8.3359 4.78346C8.09755 4.92108 7.95372 5.17818 7.96117 5.4533L8.05873 9.05336L5.31808 11.3898C5.10864 11.5683 5.01381 11.8473 5.07104 12.1165C5.12826 12.3857 5.32833 12.6019 5.59229 12.6798L9.0463 13.6995L10.4215 17.028C10.5266 17.2824 10.7625 17.4588 11.0362 17.4875C11.3099 17.5163 11.5774 17.3929 11.7331 17.1659L13.3237 14.8471L16.4638 19.3577L17.6949 18.5007L14.6505 14.1276L17.3608 13.9168C17.6352 13.8954 17.8758 13.7255 17.9878 13.4741C18.0997 13.2226 18.065 12.9301 17.8972 12.7119L15.7022 9.85673L16.5462 6.35562C16.6107 6.08806 16.5234 5.80667 16.3189 5.62251C16.1144 5.43835 15.8254 5.38101 15.566 5.47312L12.1723 6.67838L9.10335 4.79386ZM9.56789 9.37117L9.49812 6.79649L11.693 8.14425C11.8862 8.26291 12.1227 8.28777 12.3364 8.21188L14.7635 7.34991L14.16 9.85382C14.1068 10.0743 14.1563 10.3069 14.2945 10.4867L15.8643 12.5286L13.2964 12.7284C13.0704 12.746 12.8644 12.8649 12.7361 13.0519L11.2792 15.1758L10.2957 12.7954C10.2091 12.5858 10.0324 12.4267 9.81491 12.3624L7.34469 11.6332L9.30473 9.96224C9.47729 9.81513 9.57403 9.59784 9.56789 9.37117Z"])'
        )
      );
      if (DouYinRouter.isSearch())
        result.push(
          addBlockCSS(
            'div[id^="douyin-header-menu"] >  div > div > div:has(span.semi-icon path[d="M9.10335 4.79386C8.86882 4.64984 8.57425 4.64585 8.3359 4.78346C8.09755 4.92108 7.95372 5.17818 7.96117 5.4533L8.05873 9.05336L5.31808 11.3898C5.10864 11.5683 5.01381 11.8473 5.07104 12.1165C5.12826 12.3857 5.32833 12.6019 5.59229 12.6798L9.0463 13.6995L10.4215 17.028C10.5266 17.2824 10.7625 17.4588 11.0362 17.4875C11.3099 17.5163 11.5774 17.3929 11.7331 17.1659L13.3237 14.8471L16.4638 19.3577L17.6949 18.5007L14.6505 14.1276L17.3608 13.9168C17.6352 13.8954 17.8758 13.7255 17.9878 13.4741C18.0997 13.2226 18.065 12.9301 17.8972 12.7119L15.7022 9.85673L16.5462 6.35562C16.6107 6.08806 16.5234 5.80667 16.3189 5.62251C16.1144 5.43835 15.8254 5.38101 15.566 5.47312L12.1723 6.67838L9.10335 4.79386ZM9.56789 9.37117L9.49812 6.79649L11.693 8.14425C11.8862 8.26291 12.1227 8.28777 12.3364 8.21188L14.7635 7.34991L14.16 9.85382C14.1068 10.0743 14.1563 10.3069 14.2945 10.4867L15.8643 12.5286L13.2964 12.7284C13.0704 12.746 12.8644 12.8649 12.7361 13.0519L11.2792 15.1758L10.2957 12.7954C10.2091 12.5858 10.0324 12.4267 9.81491 12.3624L7.34469 11.6332L9.30473 9.96224C9.47729 9.81513 9.57403 9.59784 9.56789 9.37117Z"])'
          )
        );
      else if (DouYinRouter.isLive())
        result.push(
          addBlockCSS(
            '#douyin-header header div[id^="douyin-header-menu"] pace-island[id^="island_"] .dy-tip-container:has(span.semi-icon)',
            '#douyin-header pace-island[id^="island"] > div[class] span:has(.semi-icon)'
          )
        );
      return result;
    },
    shieldRightMenu() {
      log.info(`【屏蔽】顶部右侧的菜单栏`);
      return [
        addBlockCSS(`div[id^="douyin-header-menu"]`),
        addStyle(`
      #douyin-header header>[data-click="doubleClick"]{
          margin-right: 0px !important;
      }
      #douyin-header header div:has(+[id^="douyin-header-menu"]){
          margin: auto !important;
          left: 0 !important;
          right: 0 !important;
      }
      `),
      ];
    },
    shieldRightMenuMore() {
      log.info(`【屏蔽】更多`);
      return addBlockCSS(
        `#douyin-header header div[id^="douyin-header-menu"] pace-island > div > div:has(path[d="M17 8.75H7V7.25H17V8.75ZM17 12.75H7V11.25H17V12.75ZM7 16.75H17V15.25H7V16.75Z"])`
      );
    },
    shieldRightMenuLoginAvatar() {
      log.info(`【屏蔽】登录头像`);
      return addBlockCSS(
        `#douyin-header header div[id^="douyin-header-menu"] pace-island > div > div:has(path[d="M6.484 43.177c4.765-5.408 11.743-8.821 19.517-8.821 7.775 0 14.753 3.413 19.517 8.821C40.754 48.587 33.776 52 26.001 52c-7.774 0-14.752-3.413-19.517-8.822zM35.287 21.356a9.286 9.286 0 1 1-18.571 0 9.286 9.286 0 0 1 18.571 0z"])`,
        `#douyin-header header div[id^="douyin-header-menu"] pace-island > div > div:has([data-e2e="live-avatar"])`
      );
    },
    shieldAISearch() {
      log.info(`【屏蔽】AI搜索/抖音`);
      return addBlockCSS(`#douyin-header header div:has(>svg g[clip-path*="aiSearch"])`);
    },
  };
  var DouYinBlockAdaptation = { init() {} };
  var DouYinBlock = {
    init() {
      BlockLeftNavigator.init();
      blockLeftNavigatorOther.init();
      BlockTopNavigator.init();
      BlockSearchFrame.init();
      DouYinBlockAdaptation.init();
      Panel.execMenuOnce("block-continue-watching-phone-watching-live", () => {
        return this.continueWatchingPhoneWatchingLive();
      });
    },
    continueWatchingPhoneWatchingLive() {
      log.info(`【屏蔽】是否续播手机在看的直播？`);
      return addBlockCSS(
        '#douyin-header>div:nth-child(2):has([aria-label*="直播"]):not(header)>div:first-child:not(:empty)'
      );
    },
  };
  var DouYinChannel = { init() {} };
  var block_default$8 =
    '/* 从顶部往下弹出的下载抖音电脑版的drawer提示 */\r\n#douyin-web-download-guide-container\r\n/* 视频信息区域的 及时接收作品更新提醒 下载电脑客户端 */\r\n/* 但是这个CSS又会屏蔽右键菜单 */\r\n/*.basePlayerContainer xg-bar.xg-right-bar + div:not(:has(>svg))*/ ,\r\n/* 下载客户端，使用壁纸 */\r\ndiv:has(+#wallpaper-modal),\r\n/* 下载客户端，实时接收消息通知 */\r\n/* 下载客户端，实时接收好友消息 */\r\ndiv:has(> a[download*="douyin-downloade"]):has(+.popShadowAnimation),\r\ndiv:has(> a[download*="douyin-downloade"]):has(+div>[data-e2e="listDlgTest-container"]),\r\n/* 客户端登录访问更便捷 */\r\ndiv:has(> a[download*="douyin-downloade"]):has(+.userMenuPanelShadowAnimation),\r\n/* 前往电脑客户端，即享下载视频 */\r\n[data-e2e="video-share-container"] div:has(>div>div> a[download*="douyin-downloader"]):first-child,\r\n/* so.douyin.com的广告item */\r\n.card-item:has(.h5-ad-video-card),\r\n.card-item:has([data-is-ad="true"]),\r\n/* 左侧导航栏的下面的下载抖音精选 */\r\n[data-e2e="douyin-navigation"] div:has(>div:first-child>img[src*="douyin-pc-web"]),\r\n/* 左上角顶部的 抖音精选 */\r\n#douyin-navigation > a[href*="/jingxuan"]:empty,\r\n/* 直播页面 左侧导航栏的下面的下载抖音精选 */\r\n[data-e2e="douyin-navigation"] div:has(>div:only-child>img[src*="/webcast/douyin_live/media/"]),\r\n[data-e2e="douyin-navigation"] div:only-child:has(>img[src*="/webcast/douyin_live/media/"]) {\r\n  display: none !important;\r\n}\r\n';
  var DouYinGestureBackHashConfig = { videoCommentDrawer: "videoCommentDrawer" };
  var DouYinGestureBackClearHash = () => {
    const findValue = Object.values(DouYinGestureBackHashConfig).find((hash) => {
      return globalThis.location.hash.endsWith(hash);
    });
    if (findValue) {
      globalThis.location.hash = "";
      log.success(`发现残留的手势返回hash，已清理 ==> ` + findValue);
    }
  };
  var DouYinRedirect = {
    init() {
      Panel.execMenu("douyin-redirect-url-home-to-root", () => {
        this.redirectUrlHomeToRoot();
      });
    },
    redirectUrlHomeToRoot() {
      if (window.location.pathname === "/home") {
        log.info("从首页跳转到根目录");
        window.location.href = window.location.origin + "/?is_from_mobile_home=1&recommend=1";
      }
    },
  };
  var DouYinFollowBlock = {
    init() {
      Panel.execMenuOnce("dy-follow-blockUserLiveFlashingAvatar", () => {
        return this.blockUserLiveFlashingAvatar();
      });
    },
    blockUserLiveFlashingAvatar() {
      log.info(`【屏蔽】用户直播时闪烁的头像`);
      return addStyle(`
    .route-scroll-container [data-e2e="follow-slide-avatar"] *{
        animation: none !important;
    }
    .route-scroll-container [data-e2e="follow-slide-avatar"] span{
        border: transparent;
    }
    .route-scroll-container [data-e2e="follow-slide-avatar"] img[src*="avatar-live"]{
        display: none !important;
    }
    `);
    },
  };
  var DouYinFollow = {
    init() {
      DouYinFollowBlock.init();
    },
  };
  var DouYinHotBlock = {
    init() {
      Panel.execMenuOnce("dy-hot-blockRightHotList", () => {
        return this.blockRightHotList();
      });
    },
    blockRightHotList() {
      log.info(`【屏蔽】右侧抖音热榜`);
      return addBlockCSS('#douyin-right-container [data-e2e="feed-right-list-container"]');
    },
  };
  var DouYinHot = {
    init() {
      DouYinHotBlock.init();
    },
  };
  var ReactUtils = {
    async waitReactPropsToSet($el, reactPropNameOrNameList, checkOption) {
      if (!Array.isArray(reactPropNameOrNameList)) reactPropNameOrNameList = [reactPropNameOrNameList];
      if (!Array.isArray(checkOption)) checkOption = [checkOption];
      function getTarget() {
        let __target__ = null;
        if (typeof $el === "string") __target__ = domUtils.selector($el);
        else if (typeof $el === "function") __target__ = $el();
        else if ($el instanceof HTMLElement) __target__ = $el;
        return __target__;
      }
      if (typeof $el === "string") {
        if (!(await domUtils.waitNode($el, 1e4))) return;
      }
      checkOption.forEach((option) => {
        if (typeof option.msg === "string") log.info(option.msg);
        const checkTarget = function () {
          let $target = getTarget();
          if ($target == null)
            return {
              status: false,
              isTimeout: true,
              inst: null,
              $el: $target,
            };
          const reactInst = utils$1.getReactInstance($target);
          if (reactInst == null)
            return {
              status: false,
              isTimeout: false,
              inst: null,
              $el: $target,
            };
          const findPropNameIndex = Array.from(reactPropNameOrNameList).findIndex((__propName__) => {
            const reactPropInst = reactInst[__propName__];
            if (!reactPropInst) return false;
            return Boolean(option.check(reactPropInst, $target));
          });
          const reactPropInst = reactInst[reactPropNameOrNameList[findPropNameIndex]];
          return {
            status: findPropNameIndex !== -1,
            isTimeout: false,
            inst: reactPropInst,
            $el: $target,
          };
        };
        utils$1
          .waitPropertyByInterval(
            () => {
              return getTarget();
            },
            () => checkTarget().status,
            250,
            1e4
          )
          .then(() => {
            const checkTargetResult = checkTarget();
            if (checkTargetResult.status) {
              const reactInst = checkTargetResult.inst;
              option.set(reactInst, checkTargetResult.$el);
            } else if (typeof option.failWait === "function") option.failWait(checkTargetResult.isTimeout);
          });
      });
    },
  };
  var DouYinElement = {
    videoFullScreen() {
      return 'xg-icon[data-e2e="xgplayer-page-full-screen"] .xgplayer-icon';
    },
    activeVideoFullScreen() {
      return '[data-e2e="feed-active-video"] .xgplayer-fullscreen';
    },
    searchPageActiveVideoFullScreen() {
      return '[data-e2e="feed-active-video"] dy-icon.douyin-player-page-full-screen .douyin-player-icon';
    },
    liveWebsiteFullScreen() {
      return '[id^="living_player_container"] .douyin-player .douyin-player-controls-right div:has(>svg path[d="M9.75 8.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12.5a2 2 0 0 0 2-2v-11a2 2 0 0 0-2-2H9.75zM15 11.25h-3.75a1 1 0 0 0-1 1V16h2v-2.75H15v-2zm5.75 9.5H17v-2h2.75V16h2v3.75a1 1 0 0 1-1 1z"])';
    },
    liveFullScreen() {
      return '[id^="living_player_container"] .douyin-player .douyin-player-controls-right svg:has(>path[d="M9.5 8a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2h-13zm10 11h-1.501v2H20.5a1 1 0 0 0 1-1v-2.5h-2V19zm-7 0v-1.5h-2V20a1 1 0 0 0 1 1h2.499v-2H12.5zm0-6h1.499v-2H11.5a1 1 0 0 0-1 1v2.5h2V13zm7 0h-1.501v-2H20.5a1 1 0 0 1 1 1v2.5h-2V13z"])';
    },
    liveQuitFullScreen() {
      return '[id^="living_player_container"] .douyin-player .douyin-player-controls-right svg:has(>path[d="M7.5 10a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V10zm3 4.5v-2h1.499V11h2v2.5a1 1 0 0 1-1 1H10.5zM20 11h-2v2.498a1 1 0 0 0 1 1h2.5v-2H20V11zm0 8.5h1.5v-2H19a1 1 0 0 0-1 1V21h2v-1.5zM12 21v-1.498h-1.5v-2H13a1 1 0 0 1 1 1V21h-2z"])';
    },
  };
  var DouYinVideoBlock_BottomToolbar_PlayerComponents = {
    init() {
      Panel.execMenuOnce("shieldBottomVideoToolBar", () => {
        return this.blockBottomVideoToolBar();
      });
      Panel.execMenuOnce("shieldBottomVideoToolBar-play", () => {
        return this.blockPlay();
      });
      Panel.execMenuOnce("shieldBottomVideoToolBar-refresh", () => {
        return this.blockRefresh();
      });
      Panel.execMenuOnce("shieldBottomVideoToolBar-time", () => {
        return this.blockTime();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-blockChapterContainer", () => {
        return this.blockChapterContainer();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbarDanmuContainer", () => {
        return this.blockBottomVideoToolbarDanmuContainer();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-autoPlay", () => {
        return this.autoPlay();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-aiNotes", () => {
        return this.aiNotes();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-clearScreen", () => {
        return this.clearScreen();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-playclarity", () => {
        return this.playclarity();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-playback", () => {
        return this.playback();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-watchLater", () => {
        return this.watchLater();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-miniMode", () => {
        return this.miniMode();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-volume", () => {
        return this.volume();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-pageFullScreen", () => {
        return this.pageFullScreen();
      });
      Panel.execMenuOnce("shieldBottomVideoToolbar-fullScreen", () => {
        return this.fullScreen();
      });
    },
    blockBottomVideoToolBar() {
      log.info("【屏蔽】播放器组件");
      return [
        addBlockCSS("xg-controls.xgplayer-controls", ".douyin-player-controls"),
        DouYinVideoPlayer.removeStyleBottom(),
        addStyle(`
        /* 视频信息往下移 */
			  #sliderVideo[data-e2e="feed-active-video"] div:has( > div > #video-info-wrap),
        div:has(> #video-info-wrap),
        /* 右侧的 点赞、评论、收藏、分享下移 */
        .positionBox,
        /* 直播间的信息往下移 */
        [data-e2e="feed-live"] .douyin-player > div:has([aria-label*="直播中"]),
        /* 直播间的最右侧的更多按钮往下移 */
        [data-e2e="feed-live"] .douyin-player > div:has(svg path[d="M13.556 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM19.778 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM24.222 19.556a1.778 1.778 0 1 0 0-3.556 1.778 1.778 0 0 0 0 3.556z"]){
            bottom: 0px !important;
        }
      `),
      ];
    },
    blockPlay() {
      log.info(`【屏蔽】播放`);
      return addBlockCSS(".xgplayer-play", ".douyin-player-controls .douyin-player-play");
    },
    blockRefresh() {
      log.info(`【屏蔽】刷新`);
      return addBlockCSS(".douyin-player-controls .douyin-player-play+slot:has(svg)");
    },
    blockTime() {
      log.info(`【屏蔽】播放时长`);
      return addBlockCSS(
        ".xgplayer-time",
        ".search-result-card .xgplayer[id^='oK_'] xg-controls.xgplayer-controls xg-left-grid.xg-left-grid .xgplayer-play+xg-icon.xgplayer-time",
        ".douyin-player-controls .douyin-player-time"
      );
    },
    blockChapterContainer() {
      log.info(`【屏蔽】章节要点`);
      return addBlockCSS('.chapterContainer[data-e2e="chapter-container"]');
    },
    blockBottomVideoToolbarDanmuContainer() {
      log.info("【屏蔽】底部视频工具栏的弹幕容器");
      return addBlockCSS(
        'xg-controls xg-inner-controls .danmakuContainer[data-e2e="danmaku-container"]',
        ".douyin-player-controls .danmakuContainer"
      );
    },
    aiNotes() {
      log.info(`【屏蔽】AI笔记`);
      return addBlockCSS('.ai-note-container[data-e2e="ai-note-container"]');
    },
    autoPlay() {
      log.info(`【屏蔽】连播`);
      return addBlockCSS(
        ".xgplayer-autoplay-setting",
        '[data-e2e="feed-live"] xg-controls xg-right-grid .pluginContainer',
        ".douyin-player-controls .douyin-player-controls-right slot:last-child:not([data-index])",
        ".douyin-player-autoplay-setting"
      );
    },
    clearScreen() {
      log.info(`【屏蔽】清屏`);
      return addBlockCSS(".xgplayer-immersive-switch-setting", ".douyin-player-immersive-switch-setting");
    },
    playclarity() {
      log.info(`【屏蔽】清晰度`);
      return addBlockCSS(".xgplayer-playclarity-setting", ".douyin-player-playclarity-setting");
    },
    playback() {
      log.info(`【屏蔽】倍速`);
      return addBlockCSS(".xgplayer-playback-setting", ".douyin-player-playback-setting");
    },
    watchLater() {
      log.info(`【屏蔽】稍后再看`);
      return addBlockCSS(".xgplayer-watch-later", ".douyin-player-watch-later");
    },
    miniMode() {
      log.info(`【屏蔽】小窗模式`);
      return addBlockCSS(".xgplayer-pip", ".douyin-player-inpicture");
    },
    volume() {
      log.info(`【屏蔽】音量`);
      return addBlockCSS(".xgplayer-volume", ".douyin-player-controls .douyin-player-volume");
    },
    pageFullScreen() {
      log.info(`【屏蔽】网页全屏`);
      return addBlockCSS(".xgplayer-page-full-screen", ".douyin-player-page-full-screen");
    },
    fullScreen() {
      log.info(`【屏蔽】进入全屏`);
      return addBlockCSS(".xgplayer-fullscreen", ".douyin-player-fullscreen");
    },
  };
  var DouYinVideoBlock_BottomToolbar_videoInfo = {
    init() {
      Panel.execMenuOnce("dy-video-bottom-shieldVideoInfoWrap", () => {
        return this.blockVideoInfoWrap();
      });
      Panel.execMenuOnce("dy-video-blockClickRecommend", () => {
        return this.blockClickRecommend();
      });
      Panel.execMenuOnce("dy-video-blockTitleTopTag", () => {
        return this.blobkTitleTopTag();
      });
      Panel.execMenuOnce("dy-video-bottom-shieldVideoUnderTitleTag", () => {
        return this.blockVideoUnderTitleTag();
      });
      Panel.execMenuOnce("dy-video-blockVideoTag", () => {
        return this.blockVideoTag();
      });
      Panel.execMenuOnce("dy-video-blockAIIdentifyTheScreen", () => {
        return this.blockAIIdentifyTheScreen();
      });
      Panel.execMenuOnce("dy-video-blockClickUpdateReminder", () => {
        return this.blockClickUpdateReminder();
      });
      Panel.execMenuOnce("dy-video-blockAuthorDeclaration", () => {
        return this.blockAuthorDeclaration();
      });
    },
    blockVideoInfoWrap() {
      log.info("【屏蔽】视频信息");
      return [
        addBlockCSS(
          "#video-info-wrap",
          '[data-e2e="feed-live"] [data-e2e="basicPlayer"] > div:has([aria-label*="直播"])',
          '[data-e2e="feed-live"] .douyin-player > div:has(a[href])'
        ),
        this.blockClickRecommend(),
        this.blobkTitleTopTag(),
      ];
    },
    blockClickRecommend() {
      log.info(`【屏蔽】点击推荐或共xx人推荐`);
      return addBlockCSS(".xgplayer-recommend-tag");
    },
    blobkTitleTopTag() {
      log.info(`【屏蔽】视频标题上面的标签`);
      return addBlockCSS(
        "span:has(+#video-info-wrap):has(img)",
        "span:has(+div #video-info-wrap):has(img)",
        ".xgplayer .player-position-box-bottom:not(:has(>:only-child)) > div:nth-child(1):has(img[src*='game_center'])",
        ".basePlayerContainer .player-position-box-bottom:not(:has(>:only-child)) > div:nth-child(1):has(img[src*='game_center'])",
        ".player-position-box-bottom .xgplayer-shop-anchor",
        '.douyin-player>div>div:has(img[src*="/game_center/"]):not(:has(#video-info-wrap))'
      );
    },
    blockVideoUnderTitleTag() {
      log.info(`【屏蔽】视频标题下的标签`);
      return [addBlockCSS("#video-info-wrap .under-title-tag", '.video-info-detail [data-e2e="video-desc"] + div')];
    },
    blockVideoTag() {
      log.info(`【屏蔽】视频标签`);
      return addBlockCSS('[data-e2e="video-desc"] span:has(>a[href*="douyin.com/search"])');
    },
    blockAIIdentifyTheScreen() {
      log.info(`【屏蔽】识别画面`);
      return [
        addBlockCSS(
          '.under-title-tag + div:has(svg g[filter*="icon_ai_svg__filter"])',
          '[data-e2e="video-desc"] + div:has(svg g[filter*="icon_ai_svg__filter"]):not(:has(.under-title-tag))',
          '.video-info-detail > div > div > div:has(path[d="M5.352 3.497A2.66 2.66 0 0 1 8.12 1.003l.073.004a2.65 2.65 0 0 1 1.838.938c.399.474.629 1.086.605 1.744l-.003.064a2.506 2.506 0 0 1-.076.485l-.068.262 1.15-.295.066-.016c1.393-.322 2.825.479 3.2 1.836l.03.108a2.557 2.557 0 0 1-.314 1.911l-.035.057c-.336.52-.857.925-1.5 1.107l-.063.017a2.617 2.617 0 0 1-.493.079l-.274.017.642.988.037.056c.728 1.185.42 2.739-.73 3.524l-.057.038a2.668 2.668 0 0 1-2.043.357l-.066-.015a2.63 2.63 0 0 1-1.533-1.063l-.035-.053-.034-.053a2.635 2.635 0 0 1-.194-.384l-.101-.25-.755.904c-.913 1.094-2.545 1.306-3.677.458l-.054-.041a2.582 2.582 0 0 1-.976-1.801l-.006-.066a2.566 2.566 0 0 1 .947-2.16l.21-.173-1.108-.427C1.363 8.636.653 7.135 1.168 5.8A2.62 2.62 0 0 1 2.67 4.302a2.68 2.68 0 0 1 2.382.218l.23.143.07-1.168zm2.726-1.313a1.437 1.437 0 0 0-1.52 1.281v.005l-.275 4.462a.027.027 0 0 1-.031.024l-.007-.002-.098-.037-1.259-.486c.1-.167.168-.359.186-.578l.003-.054a1.43 1.43 0 0 0-.739-1.321l-.049-.025-.062-.03a1.453 1.453 0 0 0-.883-.09l-.06.014a1.43 1.43 0 0 0-.986.856 1.414 1.414 0 0 0 .767 1.82l.005.002 4.227 1.637c.018.007.022.029.012.04l-.066.08-.86 1.03a1.366 1.366 0 0 0-.462-.336l-.04-.017-.05-.02a1.477 1.477 0 0 0-1.503.284l-.04.037a1.409 1.409 0 0 0 .11 2.098 1.458 1.458 0 0 0 1.993-.156l.002-.002.001-.001 2.889-3.45a.03.03 0 0 1 .023-.01c.008 0 .014.002.018.006l.004.006.055.086.728 1.121c-.167.072-.326.18-.465.329l-.03.031a1.419 1.419 0 0 0-.2 1.587 1.456 1.456 0 0 0 2.058.546 1.409 1.409 0 0 0 .465-1.916v-.003l-.002-.002-2.442-3.77-.003-.006a.025.025 0 0 1 .02-.032l.1-.026 1.31-.337c.02.193.08.387.195.576.305.493.887.772 1.469.678l.067-.013c.333-.069.611-.246.81-.483l.174-.262c.149-.286.2-.622.122-.959l-.01-.043a1.441 1.441 0 0 0-1.706-1.027h-.006L7.64 6.447h-.001c-.008.003-.017 0-.024-.005a.027.027 0 0 1-.01-.022l.008-.12.08-1.31A1.444 1.444 0 0 0 9.42 3.819a1.387 1.387 0 0 0-.178-.924l-.033-.053a1.44 1.44 0 0 0-1.086-.654l-.045-.004z"])'
        ),
      ];
    },
    blockClickUpdateReminder() {
      const lockFn = new utils$1.LockFunction(() => {
        const $reminder = $$(".basePlayerContainer div:has(>div>div):contains('及时接收作品更新提醒')");
        if ($reminder.length) {
          for (const $reminderItem of $reminder) {
            const $videoInfoDetail = $reminderItem.closest(".basePlayerContainer")?.querySelector(".video-info-detail");
            if ($videoInfoDetail) domUtils.css($videoInfoDetail, "padding-bottom", "8px");
          }
          domUtils.remove($reminder);
          log.success(`【屏蔽】及时接收作品更新提醒`);
        }
      });
      utils$1.mutationObserver(document, {
        config: {
          subtree: true,
          childList: true,
        },
        immediate: true,
        callback: () => {
          lockFn.run();
        },
      });
    },
    blockAuthorDeclaration() {
      log.info(`【屏蔽】作者声明`);
      return [addBlockCSS("div:has(>a.safetyBar)")];
    },
  };
  var DouYinVideoBlock_Comment = {
    init() {
      Panel.execMenuOnce("dy-video-shieldUserCommentToolBar", () => {
        return this.shieldUserCommentToolBar();
      });
      Panel.execMenuOnce("dy-video-shieldUserCommentEveryOneAllSearch", () => {
        return this.shieldUserCommentEveryOneAllSearch();
      });
      Panel.execMenuOnce("dy-video-comment-blockDetails", () => {
        return this.blockDetails();
      });
      Panel.execMenuOnce("dy-video-comment-blockTAWork", () => {
        return this.blockTAWork();
      });
      Panel.execMenuOnce("dy-video-comment-blockComment", () => {
        return this.blockComment();
      });
      Panel.execMenuOnce("dy-video-comment-blockCollection", () => {
        return this.blockCollection();
      });
      Panel.execMenuOnce("dy-video-comment-blockAskAI", () => {
        return this.blockAskAI();
      });
      Panel.execMenuOnce("dy-video-comment-blockRelatedRecommend", () => {
        return this.blockRelatedRecommend();
      });
      Panel.execMenuOnce("dy-video-comment-blockHotSpot", () => {
        return this.blockHotSpot();
      });
      Panel.execMoreMenuOnce(
        [
          [
            "dy-video-comment-blockReply",
            () => {
              return this.blockReply();
            },
          ],
          [
            "dy-video-comment-blockShare",
            () => {
              return this.blockShare();
            },
          ],
          [
            "dy-video-comment-blockLike",
            () => {
              return this.blockLike();
            },
          ],
          [
            "dy-video-comment-blockDislike",
            () => {
              return this.blockDislike();
            },
          ],
        ],
        () => {
          return addBlockCSS("#videoSideCard .comment-item-stats-container");
        }
      );
    },
    shieldUserCommentToolBar() {
      log.info("【屏蔽】评论工具栏");
      return [addBlockCSS(".comment-input-container")];
    },
    shieldUserCommentEveryOneAllSearch() {
      log.info("【屏蔽】大家都在搜");
      return [addBlockCSS(".comment-header-with-search")];
    },
    blockDetails() {
      log.info("【屏蔽】详情");
      return addBlockCSS(
        '#videoSideCard [role="tablist"] [aria-controls="semiTabPaneldetail_tab"][aria-selected="false"]'
      );
    },
    blockTAWork() {
      log.info("【屏蔽】TA的作品");
      return addBlockCSS(
        '#videoSideCard [role="tablist"] [aria-controls="semiTabPanelauthor_card"][aria-selected="false"]'
      );
    },
    blockComment() {
      log.info("【屏蔽】评论");
      return addBlockCSS(
        '#videoSideCard [role="tablist"] [aria-controls="semiTabPanelcomment"][aria-selected="false"]'
      );
    },
    blockCollection() {
      log.info("【屏蔽】合集");
      return addBlockCSS(
        '#videoSideCard [role="tablist"] [aria-controls="semiTabPanelplaylet_card"][aria-selected="false"]',
        '#videoSideCard [role="tablist"] [aria-controls="semiTabPanelcompilation_card"][aria-selected="false"]'
      );
    },
    blockAskAI() {
      log.info("【屏蔽】问AI");
      return addBlockCSS(
        '#videoSideCard [role="tablist"] [aria-controls="semiTabPanelai_card"][aria-selected="false"]'
      );
    },
    blockRelatedRecommend() {
      log.info("【屏蔽】相关推荐");
      return addBlockCSS(
        '#videoSideCard [role="tablist"] [aria-controls="semiTabPanelrelated_card"][aria-selected="false"]'
      );
    },
    blockHotSpot() {
      log.info("【屏蔽】热点");
      return addBlockCSS('#videoSideCard [role="tab"][aria-controls="semiTabPanelhot_card"][aria-selected="false"]');
    },
    blockReply() {
      log.info("【屏蔽】回复");
      return addBlockCSS(
        '#videoSideCard .comment-item-stats-container > div:has([d="M6 17.617C6 11.561 11.578 7 18 7s12 4.561 12 10.617c0 3.036-1.51 5.529-3.749 7.728-.187.184-.381.364-.58.54-1.925 2.082-3.911 3.417-5.847 3.973-.77.221-1.702.242-2.454-.381-.68-.564-.837-1.361-.878-1.823a3.848 3.848 0 0 1-.01-.136C10.898 26.91 6 23.264 6 17.617zM18 10c-5.177 0-9 3.602-9 7.617 0 3.867 3.794 6.992 9.152 6.992h1.5v1.717l-.06.206c0-.001-.03.104-.06.259 1.155-.46 2.515-1.394 3.984-2.996l.056-.06.063-.055c.182-.16.353-.318.514-.475C26.075 21.312 27 19.543 27 17.617 27 13.602 23.177 10 18 10z"])'
      );
    },
    blockShare() {
      log.info("【屏蔽】分享");
      return addBlockCSS(
        '#videoSideCard .comment-item-stats-container > div:has([d="M12.066 5.295l-.553.578.553-.578zM10.281 7.3v.8h.8v-.8h-.8zm-.213.002l-.022.8h.035l-.013-.8zM4.823 9.35l.585.545-.585-.545zm-1.821 4.688l.8.024v-.049l-.8.025zm.632.765l-.703-.383.703.383zm6.647-2.056h.8v-.67l-.658-.118-.142.787zm1.754 1.965l.53.6-.53-.6zm4.275-3.776l.53.599-.53-.6zm.03-1.554l.553-.578-.553.578zm-5.259-3.326c0-.224.27-.34.432-.184l1.106-1.156c-1.18-1.13-3.138-.293-3.138 1.34h1.6zm0 1.244V6.057h-1.6v1.244h1.6zm-1 .801l.2-.001V6.5c-.076 0-.152 0-.228.002l.028 1.6zM5.408 9.896c1.605-1.72 3.93-1.813 4.638-1.794l.043-1.6c-.813-.021-3.754.054-5.851 2.303l1.17 1.091zm-1.607 4.118c-.014-.44.096-1.169.373-1.963.275-.79.69-1.572 1.234-2.155l-1.17-1.09c-.738.79-1.25 1.788-1.575 2.718-.322.924-.483 1.853-.461 2.54l1.6-.05zm-.87.407a.463.463 0 0 1 .234-.208.558.558 0 0 1 .485.034c.158.09.187.207.178.177a1.205 1.205 0 0 1-.027-.36l-1.6-.049c-.01.335.02.639.104.9.084.26.247.546.55.72.318.183.66.165.921.056.246-.101.442-.286.56-.504l-1.405-.766zm7.35-1.673l.141-.788h-.002l-.005-.001-.014-.003a3.758 3.758 0 0 0-.232-.034 11.84 11.84 0 0 0-2.684-.053c-1.532.15-3.549.708-4.554 2.552l1.405.766c.61-1.12 1.916-1.59 3.305-1.726a10.234 10.234 0 0 1 2.492.073h.007v.001l.141-.787zm.8 1.174v-1.175h-1.6v1.175h1.6zm.425.192a.255.255 0 0 1-.425-.192h-1.6c0 1.599 1.886 2.449 3.084 1.39l-1.06-1.198zm4.274-3.777l-4.274 3.777 1.059 1.199 4.274-3.777-1.059-1.199zm.007-.376a.255.255 0 0 1-.007.376l1.06 1.199c.813-.72.838-1.98.053-2.731L15.787 9.96zm-4.274-4.088l4.274 4.088 1.106-1.156-4.274-4.088-1.106 1.156z"])'
      );
    },
    blockLike() {
      log.info("【屏蔽】点赞");
      return addBlockCSS(
        '#videoSideCard .comment-item-stats-container > div>p:has([d="M7.646 4.168c-2.238 0-4.035 1.919-4.035 4.152l.002.13a.834.834 0 0 0-.001.073c.006.3.075.66.15.962.074.294.178.622.294.86.467 1.004 1.284 1.979 2.071 2.78a23.69 23.69 0 0 0 2.646 2.323l.015.012.012.01c.174.175.543.54 1.2.54h.019c.186 0 .63 0 1.028-.387l.033-.027c.033-.029.08-.067.14-.117l.003-.003c.436-.359 1.456-1.2 2.462-2.214.644-.646 1.312-1.396 1.822-2.17a7.94 7.94 0 0 0 .2-.318.84.84 0 0 0 .063-.13.956.956 0 0 1 .11-.214.835.835 0 0 0 .074-.144c.029-.073.05-.121.066-.154l.003-.007a.832.832 0 0 0 .147-.29c.125-.444.21-.835.219-1.316a.82.82 0 0 0-.002-.067 5.39 5.39 0 0 0 .002-.16c-.015-2.22-1.807-4.124-4.035-4.124-.845 0-1.667.262-2.316.789a4.029 4.029 0 0 0-2.392-.789zm7.076 4.153V8.424l-.002.07c0 .008 0 .022.002.039a3.065 3.065 0 0 1-.121.721 1.9 1.9 0 0 0-.078.144 3.297 3.297 0 0 0-.089.2c-.083.135-.137.24-.193.38a6.64 6.64 0 0 1-.124.195v.001c-.425.644-1.007 1.305-1.613 1.912l-.002.001a31.607 31.607 0 0 1-2.342 2.106l-.032.026-.12.1-.048-.046c-.05-.05-.119-.105-.152-.131l-.006-.005A22.003 22.003 0 0 1 7.32 11.96l-.003-.003c-.747-.76-1.408-1.577-1.753-2.323a3.149 3.149 0 0 1-.185-.555 3.468 3.468 0 0 1-.1-.553.964.964 0 0 0 0-.104V8.42a3.56 3.56 0 0 1-.001-.099c0-1.373 1.11-2.485 2.368-2.485.662 0 1.288.269 1.848.85a.833.833 0 0 0 1.282-.099c.33-.47.892-.751 1.578-.751 1.258 0 2.368 1.113 2.368 2.485z"])'
      );
    },
    blockDislike() {
      log.info("【屏蔽】不喜欢");
      return addBlockCSS(
        '#videoSideCard .comment-item-stats-container > div>p:has([d="M15.58 8.58c0 .1 0 .21-.01.31v.13l-.01.06c-.04.44-.13.8-.27 1.22-.02.08-.06.15-.12.21h.01c-.04.07-.07.13-.1.19a.37.37 0 0 1-.05.11c-.07.11-.09.14-.13.23-.01.04-.03.07-.05.1-.67 1.09-1.71 2.14-2.56 2.91-.43.39-.83.72-1.12.97-.13.1-.25.19-.33.26l-.03.03-.11.08h-.01l-.01.02h-.01c-.1.11-.33.33-.67.41h-.01c-.09.04-.19.07-.29.08-.58.08-.95-.23-1.11-.37l-.03-.03c-.64-.45-1.27-.93-1.87-1.43-.98-.83-2.16-1.95-2.84-3.13-.14-.24-.26-.5-.36-.77-.11-.29-.2-.59-.25-.89h-.01v-.06l-.02-.14c-.29-2.05.92-4.16 2.92-4.45.15-.02.29-.03.43-.03.88 0 1.7.36 2.41.99.14.13.23.31.23.5l.02 1.29 1.3.96c.14.1.23.26.26.44.03.17-.01.35-.12.5l-.94 1.32.63 1.34c.07.17.08.35.02.51a.69.69 0 0 1-.35.38c-.16.08-.34.09-.51.03a.67.67 0 0 1-.38-.34l-.81-1.7a.702.702 0 0 1-.06-.35c.01-.12.05-.23.12-.33l.79-1.11-1.02-.76a.55.55 0 0 1-.2-.23.641.641 0 0 1-.08-.3l-.02-1.31c-.43-.32-.86-.47-1.28-.47-.08 0-.17 0-.25.02-1.07.15-1.98 1.39-1.77 2.92l.02.1v.02s.01.05.01.08c.03.14.09.36.18.59.09.26.19.46.24.55h.01c.57.98 1.6 1.98 2.55 2.79.54.45 1.09.87 1.66 1.28l.03.02c.07.06.16.12.2.15.03.03.06.05.09.07.03-.01.07-.02.11-.03l.09-.09c.05-.04.13-.11.2-.16l.02-.02.03-.03.32-.26c.36-.29.72-.6 1.07-.91.81-.74 1.72-1.67 2.29-2.58.06-.13.11-.23.19-.36.03-.06.06-.13.09-.19.02-.04.05-.09.09-.14.09-.31.14-.53.17-.78v-.2c.12-1.49-.85-2.63-1.89-2.7h-.12c-.57 0-1.19.26-1.49.68-.05.07-.11.14-.19.18a.55.55 0 0 1-.25.1c-.09.02-.18.02-.27 0a.545.545 0 0 1-.24-.12.54.54 0 0 1-.18-.19.825.825 0 0 1-.1-.26.576.576 0 0 1 .02-.26c.02-.09.06-.17.11-.24.6-.84 1.67-1.25 2.59-1.25.08 0 .15 0 .22.01 1.87.12 3.16 1.92 3.16 3.83z"])'
      );
    },
  };
  var DouYinVideoBlock_Live_PlayerCompomemts = {
    init() {
      Panel.execMenuOnce("dy-video-live-block-playComponents-refresh", () => {
        return this.blockRefresh();
      });
    },
    blockRefresh() {
      log.info(`【屏蔽】刷新`);
      return addBlockCSS(
        '[data-e2e="feed-live"] xg-left-grid .xgplayer-play+.pluginContainer',
        '.douyin-player-controls div:has(>svg path[d="M24.932 16.444c0-4.687-3.89-8.444-8.634-8.444a8.679 8.679 0 0 0-7.207 3.79v-1.558a.99.99 0 0 0-1.98 0v4.038c0 .547.444.99.99.99h4.038a.99.99 0 0 0 0-1.98h-1.646c1.137-1.963 3.304-3.3 5.804-3.3 3.7 0 6.655 2.918 6.655 6.464 0 3.547-2.956 6.465-6.655 6.465-2.963 0-5.459-1.88-6.326-4.453a.99.99 0 0 0-1.876.633c1.138 3.38 4.39 5.8 8.202 5.8 4.746 0 8.635-3.758 8.635-8.445z"])'
      );
    },
  };
  var DouYinVideoBlock_Live = {
    init() {
      Panel.execMenuOnce("dy-video-live-block-tipClickOrKeyboardFEnterLiveRoom", () => {
        return this.tipClickOrKeyboardFEnterLiveRoom();
      });
      Panel.execMenuOnce("dy-video-live-block-yellowCar", () => {
        return this.blockYellowCar();
      });
      Panel.execMenuOnce("dy-video-live-block-highlight", () => {
        return this.blockHighlight();
      });
      DouYinVideoBlock_Live_PlayerCompomemts.init();
    },
    tipClickOrKeyboardFEnterLiveRoom() {
      log.info(`【屏蔽】点击或按F进入直播间`);
      return addBlockCSS(
        '[data-e2e="feed-live"] .douyin-player > a',
        '[data-e2e="feed-live"] [data-e2e="basicPlayer"] > a',
        '.search-result-card [data-e2e="basicPlayer"] > a[href]',
        ".search-result-card .douyin-player > a[href]"
      );
    },
    blockYellowCar() {
      log.info("【屏蔽】小黄车");
      return addBlockCSS(
        '[data-e2e="feed-live"] .douyin-player > div:has([data-e2e="yellowCart-container"])',
        '[data-e2e="feed-live"] [data-e2e="basicPlayer"] > div:has([data-e2e="yellowCart-container"])',
        '.search-result-card .douyin-player > div:has([data-e2e="yellowCart-container"])'
      );
    },
    blockHighlight() {
      log.info(`【屏蔽】本场高光`);
      return addBlockCSS(
        '[data-e2e="feed-live"] div:has(+a[data-e2e="live-slider"]):has(img)',
        '[data-e2e="feed-live"] .highlightPlayer'
      );
    },
  };
  var DouYinVideoBlock_RightMenu = {
    $data: {
      menuSelector:
        '.basePlayerContainer div:not(.danmu) div[style*="top:"][style*="left:"]:not([style*="transform:"])',
      menuSelector_sliderVideo:
        '#sliderVideo .basePlayerContainer div:not(.danmu) div[style*="top:"][style*="left:"]:not([style*="transform:"])',
      menuSelector_slideMode: `#slideMode .basePlayerContainer div:not(.danmu) div[style*="top:"][style*="left:"]:not([style*="transform:"])`,
      menuSelector_onlyVideo: `.video-detail-container .basePlayerContainer div:not(.danmu) div[style*="top:"][style*="left:"]:not([style*="transform:"])`,
    },
    $el: { hideMenuStyle: null },
    init() {
      const ExecMenu = [
        {
          enable: false,
          key: "dy-video-player-block-right-menu-clearScreen",
          callback: () => {
            return this.clearScreen();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-comment",
          callback: () => {
            return this.comment();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-like",
          callback: () => {
            return this.like();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-enterAuthorHomePage",
          callback: () => {
            return this.enterAuthorHomePage();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-recommendToFriends",
          callback: () => {
            return this.recommendToFriends();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-share",
          callback: () => {
            return this.share();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-notInterested",
          callback: () => {
            return this.notInterested();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-feedback",
          callback: () => {
            return this.feedback();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-report",
          callback: () => {
            return this.report();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-enterDetailsPage",
          callback: () => {
            return this.enterDetailsPage();
          },
        },
      ];
      const handleMenuBlock = () => {
        if (ExecMenu.every((it) => it.enable)) {
          if (this.$el.hideMenuStyle == null) {
            const selectorList = [
              this.$data.menuSelector,
              this.$data.menuSelector_sliderVideo,
              this.$data.menuSelector_slideMode,
              this.$data.menuSelector_onlyVideo,
            ];
            this.$el.hideMenuStyle = addBlockCSS(...selectorList);
          } else if (!document.contains(this.$el.hideMenuStyle)) document.head.appendChild(this.$el.hideMenuStyle);
        } else if (this.$el.hideMenuStyle != null) {
          this.$el.hideMenuStyle.remove();
          this.$el.hideMenuStyle = null;
        }
      };
      ExecMenu.forEach((item) => {
        Panel.execMenuOnce(
          item.key,
          () => {
            item.enable = true;
            return item.callback();
          },
          false,
          true
        );
        Panel.addValueChangeListener(item.key, (key, newValue, oldValue) => {
          const findValue = ExecMenu.find((it) => it.key === key);
          if (findValue) findValue.enable = newValue;
          handleMenuBlock();
        });
      });
      handleMenuBlock();
    },
    clearScreen() {
      log.info(`【屏蔽】右键菜单-清屏`);
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-child(1):not([data-danmu-id]):not(:empty)`);
    },
    comment() {
      log.info(`【屏蔽】右键菜单-评论`);
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-child(2):not([data-danmu-id]):not(:empty)`);
    },
    like() {
      log.info(`【屏蔽】右键菜单-赞`);
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-child(3):not([data-danmu-id]):not(:empty)`);
    },
    enterAuthorHomePage() {
      log.info(`【屏蔽】右键菜单-进入作者主页`);
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-child(4):not([data-danmu-id]):not(:empty)`);
    },
    recommendToFriends() {
      log.info(`【屏蔽】右键菜单-推荐给朋友`);
      return addBlockCSS(
        `${this.$data.menuSelector_slideMode} > *:nth-child(5):not([data-danmu-id]):not(:empty)`,
        `${this.$data.menuSelector_sliderVideo} > *:nth-child(5):not([data-danmu-id]):not(:empty)`
      );
    },
    share() {
      log.info(`【屏蔽】右键菜单-分享`);
      if (DouYinRouter.isVideo())
        return addBlockCSS(`${this.$data.menuSelector_onlyVideo} > *:nth-child(5):not([data-danmu-id]):not(:empty)`);
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-child(6):not([data-danmu-id]):not(:empty)`);
    },
    notInterested() {
      log.info(`【屏蔽】右键菜单-不感兴趣`);
      return addBlockCSS(`${this.$data.menuSelector_sliderVideo} > *:nth-child(7):not([data-danmu-id]):not(:empty)`);
    },
    feedback() {
      log.info(`【屏蔽】右键菜单-意见反馈`);
      if (DouYinRouter.isVideo())
        return addBlockCSS(
          `${this.$data.menuSelector_onlyVideo} > *:nth-last-child(2):not([data-danmu-id]):not(:empty)`
        );
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-last-child(3):not([data-danmu-id]):not(:empty)`);
    },
    report() {
      log.info(`【屏蔽】右键菜单-举报`);
      if (DouYinRouter.isVideo())
        return addBlockCSS(
          `${this.$data.menuSelector_onlyVideo} > *:nth-last-child(1):not([data-danmu-id]):not(:empty)`
        );
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-last-child(2):not([data-danmu-id]):not(:empty)`);
    },
    enterDetailsPage() {
      log.info(`【屏蔽】右键菜单-进入详情页`);
      if (DouYinRouter.isVideo()) return;
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-last-child(1):not([data-danmu-id]):not(:empty)`);
    },
  };
  var DouYinVideoBlock_RightMenu_Live = {
    $data: { menuSelector: '[data-e2e="feed-live"] div[style*="top:"][style*="left:"]:not([style*="transform:"])' },
    $el: { hideMenuStyle: null },
    init() {
      const ExecMenu = [
        {
          enable: false,
          key: "dy-video-player-block-right-menu-live-not-interested",
          callback: () => {
            return this.notInterested();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-live-report",
          callback: () => {
            return this.report();
          },
        },
        {
          enable: false,
          key: "dy-video-player-block-right-menu-live-open-blank-room",
          callback: () => {
            return this.openBlankRoom();
          },
        },
      ];
      const handleMenuBlock = () => {
        if (ExecMenu.every((it) => it.enable)) {
          if (this.$el.hideMenuStyle == null) this.$el.hideMenuStyle = addBlockCSS(`${this.$data.menuSelector}`);
          else if (!document.contains(this.$el.hideMenuStyle)) document.head.appendChild(this.$el.hideMenuStyle);
        } else if (this.$el.hideMenuStyle != null) {
          this.$el.hideMenuStyle.remove();
          this.$el.hideMenuStyle = null;
        }
      };
      ExecMenu.forEach((item) => {
        Panel.execMenuOnce(item.key, () => {
          item.enable = true;
          return item.callback();
        });
        Panel.addValueChangeListener(item.key, (key, newValue, oldValue) => {
          const findValue = ExecMenu.find((it) => it.key === key);
          if (findValue) findValue.enable = newValue;
          handleMenuBlock();
        });
      });
      handleMenuBlock();
    },
    notInterested() {
      log.info(`【屏蔽】右键菜单-直播间-不感兴趣`);
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-child(1):not(:empty)`);
    },
    report() {
      log.info(`【屏蔽】右键菜单-直播间-举报`);
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-child(2):not(:empty)`);
    },
    openBlankRoom() {
      log.info(`【屏蔽】右键菜单-直播间-在新标签页打开直播间`);
      return addBlockCSS(`${this.$data.menuSelector} > *:nth-child(3):not(:empty)`);
    },
  };
  var DouYinVideoBlock_RightToolbar = {
    init() {
      Panel.execMenuOnce("shieldPlaySwitchButton", () => {
        return this.shieldPlaySwitchButton();
      });
      Panel.execMenuOnce("blockAIDouYin", () => {
        return this.blockAIDouYin();
      });
      Panel.execMenuOnce("shieldAuthorAvatar", () => {
        return this.blockAuthorAvatar();
      });
      Panel.execMenuOnce("blockUserLiveSmallWindow", () => {
        return this.blockUserLiveSmallWindow();
      });
      Panel.execMenuOnce("dy-video-blockUserLiveFlashingAvatar", () => {
        return this.blockUserLiveFlashingAvatar();
      });
      Panel.execMenuOnce("shieldLikeButton", () => {
        return this.blockLikeButton();
      });
      Panel.execMenuOnce("shieldCommentButton", () => {
        return this.blockCommentButton();
      });
      Panel.execMenuOnce("shieldCollectionButton", () => {
        return this.blockCollectionButton();
      });
      Panel.execMenuOnce("shieldSharenButton", () => {
        return this.blockSharenButton();
      });
      Panel.execMenuOnce("shieldListenDouYinButton", () => {
        return this.blockListenDouYinButton();
      });
      Panel.execMenuOnce("shieldRelatedRecommendationsButton", () => {
        return this.blockRelatedRecommendationsButton();
      });
      Panel.execMenuOnce("shieldMoreButton", () => {
        return this.blockMoreButton();
      });
    },
    blockToolBar() {
      log.info(`【屏蔽】右侧工具栏`);
      return addBlockCSS(".slider-video .positionBox");
    },
    shieldPlaySwitchButton() {
      log.info("【屏蔽】切换播放↑↓");
      return [
        addBlockCSS(
          '.positionBox  .xgplayer-playswitch[data-state="normal"]',
          "div.xgplayer-playswitch",
          ".xgplayer-playswitch",
          '[data-e2e="feed-live"]>div:has(svg path[d="M7.269 16.316a1.393 1.393 0 0 1 0-1.97l5.056-5.055a1.393 1.393 0 0 1 1.97 0l.011.011 5.045 5.045a1.393 1.393 0 1 1-1.97 1.97l-4.071-4.072-4.071 4.071a1.393 1.393 0 0 1-1.97 0z"])'
        ),
        addStyle(`
			div[data-e2e="slideList"]{
				/* 修复屏蔽后的视频宽度占据 */
				padding: 0px !important;
			}
			`),
      ];
    },
    blockAIDouYin() {
      log.info(`【屏蔽】AI抖音`);
      window.localStorage.setItem("aiEntryClose", "1");
      return [
        addBlockCSS(
          '.immersive-player-switch-on-hide-interaction-area > div:has(>svg path[d="M8.175 4.88C8.318 2.458 10.38.548 12.815.665l.12.008a4.428 4.428 0 0 1 3.08 1.586 4.354 4.354 0 0 1 1.014 2.948l-.005.108c-.016.282-.06.556-.129.82l-.113.444 1.927-.499.111-.027c2.335-.543 4.733.81 5.362 3.105l.05.182a4.351 4.351 0 0 1-.524 3.23l-.06.096a4.409 4.409 0 0 1-2.514 1.87l-.105.028h-.001a4.336 4.336 0 0 1-.827.133l-.458.03 1.075 1.67.06.096c1.221 2.003.705 4.63-1.222 5.957l-.095.063a4.44 4.44 0 0 1-3.424.605l-.11-.027a4.41 4.41 0 0 1-2.568-1.795l-.06-.09-.056-.09a4.355 4.355 0 0 1-.326-.65l-.17-.421-1.263 1.528c-1.53 1.85-4.265 2.207-6.162.774l-.09-.07a4.376 4.376 0 0 1-1.636-3.044l-.008-.112a4.361 4.361 0 0 1 .994-3.061 4.64 4.64 0 0 1 .592-.59l.352-.293-1.856-.722c-2.28-.886-3.468-3.423-2.606-5.68v-.001A4.407 4.407 0 0 1 3.68 6.245a4.448 4.448 0 0 1 3.991.37l.386.24.118-1.975zm4.57-2.218a2.413 2.413 0 0 0-2.547 2.165v.01l-.463 7.542a.046.046 0 0 1-.053.041l-.011-.003-.163-.064h-.001l-2.109-.821c.165-.28.28-.606.31-.978l.006-.09A2.422 2.422 0 0 0 6.475 8.23l-.081-.043-.104-.049a2.42 2.42 0 0 0-1.479-.153l-.102.024a2.403 2.403 0 0 0-1.652 1.446 2.396 2.396 0 0 0 1.285 3.076l.01.004 7.082 2.769a.044.044 0 0 1 .02.068l-.112.134v.001l-1.44 1.74a2.312 2.312 0 0 0-.775-.568l-.067-.03-.086-.033c-.856-.319-1.842-.147-2.517.48l-.066.064a2.38 2.38 0 0 0-.692 1.538c-.047.744.252 1.5.876 2.01a2.428 2.428 0 0 0 3.339-.265l.003-.004.003-.004 4.84-5.833a.046.046 0 0 1 .04-.016c.012 0 .022.005.03.012l.007.009.092.146.001.001 1.22 1.893c-.28.122-.547.302-.78.555l-.049.054v.001c-.64.74-.793 1.807-.337 2.682.282.545.737.927 1.257 1.13a2.418 2.418 0 0 0 2.19-.206 2.393 2.393 0 0 0 .78-3.24l-.002-.004-.003-.004-4.09-6.373-.001-.001-.005-.009a.043.043 0 0 1 .032-.055l.17-.044 2.195-.569c.032.325.133.654.328.974a2.445 2.445 0 0 0 2.462 1.146l.112-.022a2.405 2.405 0 0 0 1.358-.818l.29-.442a2.375 2.375 0 0 0 .206-1.621l-.018-.073a2.415 2.415 0 0 0-2.858-1.737l-.009.002-7.369 1.894h-.002a.043.043 0 0 1-.039-.009.043.043 0 0 1-.016-.037l.013-.204v-.002l.132-2.212c.32.07.67.077 1.034-.009.955-.225 1.708-.997 1.859-1.972a2.371 2.371 0 0 0-.296-1.56l-.055-.09a2.41 2.41 0 0 0-1.82-1.106l-.075-.005z"])',
          '.immersive-player-switch-on-hide-interaction-area > div:has(>svg g[filter*="entryIcon_svg__filter"])',
          '.immersive-player-switch-on-hide-interaction-area > div > div:has(>svg g[filter*="entryIcon_svg__filter"])',
          '.immersive-player-switch-on-hide-interaction-area > div > div:has(>div>svg g[filter*="entryIcon_svg__filter"])',
          '.xgplayer div:has(>svg path[d="M22.94 21.309l.58 1.364a45.819 45.819 0 0 0 2.125 4.34l.528.947-.108.056-1.077.543-.102.052-.054-.102-.576-1.087a44.077 44.077 0 0 1-.22-.423 7.704 7.704 0 0 0-3.902.001c-.087.169-.154.3-.219.422l-.576 1.087-.054.102-.102-.052-1.077-.543-.108-.056.059-.106.468-.841a45.902 45.902 0 0 0 2.125-4.34l.58-1.364.038-.086.091.017c.482.086.97.086 1.451 0l.093-.017.037.086zm6.011-.019a3.731 3.731 0 0 0-.173.9c-.022.342-.034.69-.034 1.035v3.067c0 .345.012.694.034 1.035l.022.227c.029.226.08.452.151.673l.05.153h-1.92l.049-.153c.095-.295.153-.597.173-.9.022-.345.033-.694.033-1.035v-3.067c0-.34-.01-.689-.033-1.034a3.753 3.753 0 0 0-.173-.9l-.05-.154h1.921l-.05.153zM17.161 5.395l.123.008a4.527 4.527 0 0 1 3.14 1.602 4.367 4.367 0 0 1 1.033 2.978l-.005.109c-.015.284-.063.56-.13.828l-.117.447 1.964-.504.113-.027c2.38-.549 4.824.818 5.465 3.136l.05.184a4.368 4.368 0 0 1-.534 3.265l-.06.097a4.495 4.495 0 0 1-1.965 1.674c-3.71 1.444-5.893-1.51-6.663-3.187l.134-.034 2.236-.575c.033.329.136.661.333.984a2.5 2.5 0 0 0 2.51 1.157l.113-.021a2.456 2.456 0 0 0 1.384-.825l.297-.448a2.37 2.37 0 0 0 .209-1.637l-.018-.075c-.334-1.268-1.63-2.035-2.914-1.753h-.01l-7.51 1.916h-.022a.056.056 0 0 1-.02-.01.048.048 0 0 1-.017-.037l.014-.205.136-2.238c.327.071.682.079 1.054-.008.973-.227 1.74-1.006 1.894-1.992a2.371 2.371 0 0 0-.303-1.578l-.055-.09a2.46 2.46 0 0 0-1.855-1.118l-.076-.006c-1.323-.076-2.469.897-2.596 2.188v.009l-.47 7.62a.047.047 0 0 1-.053.04l-.013-.002-.166-.065-2.15-.83c.169-.284.285-.612.316-.987l.007-.092a2.443 2.443 0 0 0-1.263-2.256l-.084-.043-.105-.048a2.482 2.482 0 0 0-1.508-.155l-.104.024a2.443 2.443 0 0 0-1.683 1.46c-.487 1.219.104 2.59 1.31 3.109l.008.003 7.22 2.797c.03.012.036.048.02.068l-.114.136-1.467 1.759a2.335 2.335 0 0 0-.79-.573l-.068-.03-.086-.034c-.873-.321-1.878-.147-2.566.484l-.069.065a2.407 2.407 0 0 0 .188 3.584 2.49 2.49 0 0 0 3.404-.268l.006-.006 3.485-4.165v3.166l-.5.607v-.004l-1.29 1.543c-1.559 1.868-4.346 2.229-6.28.782l-.092-.07a4.41 4.41 0 0 1-1.668-3.076l-.009-.113a4.384 4.384 0 0 1 1.619-3.688l.357-.297-1.892-.729c-2.323-.895-3.535-3.457-2.656-5.739a4.475 4.475 0 0 1 2.565-2.555 4.577 4.577 0 0 1 4.068.373l.393.244.12-1.995h-.001c.146-2.447 2.248-4.375 4.728-4.258zm4.679 17.909a45.987 45.987 0 0 1-.964 2.191 9.16 9.16 0 0 1 2.417 0 45.878 45.878 0 0 1-.963-2.191l-.245-.6-.245.6z"])',
          '.immersive-player-switch-on-hide-interaction-area > div:has(> div >svg >defs+ g[clip-path*="__lottie_element_"])'
        ),
      ];
    },
    blockAuthorAvatar() {
      log.info("【屏蔽】作者头像");
      return [
        addBlockCSS(
          'div.dy-tip-container:has([data-e2e="video-avatar"])',
          '.basePlayerContainer div[aria-describedby]:has([data-e2e="video-avatar"])'
        ),
      ];
    },
    blockUserLiveSmallWindow() {
      log.info(`【屏蔽】直播小窗`);
      return [
        addBlockCSS(
          'a[href*="live.douyin.com"] + div[style*="absolute"]:has(#slider-card[data-e2e="feed-live"] a[href*="live.douyin.com"])',
          'a[href*="live.douyin.com"] + div[style*="absolute"]:empty',
          "body > .__pre_create_player__ .LivePlayer_PreCreatePlayer",
          '[data-e2e="feed-active-video"] .LivePlayer_Preview',
          '[data-e2e="feed-active-video"] a[href*="live.douyin.com/"]+[style*="absolute"]'
        ),
        addStyle(`
        [data-e2e="feed-live"] .LivePlayer_Preview{
          display: block !important;
        }
      `),
      ];
    },
    blockUserLiveFlashingAvatar() {
      log.info(`【屏蔽】右侧直播时闪烁的头像`);
      return [
        addBlockCSS(
          '.basePlayerContainer a[href*="live.douyin.com"] div:has(>img[src*="douyin_web/media/avatar-live"]:only-child)'
        ),
        addStyle(`
      .basePlayerContainer a[href*="live.douyin.com"] .semi-avatar-wrapper .semi-avatar-additionalBorder{
        border: transparent !important;
      }
      .basePlayerContainer a[href*="live.douyin.com"] .semi-avatar-wrapper .semi-avatar{
        animation: none !important;
        border: 1px solid rgba(255,255,255,.06) !important;
      }
    `),
      ];
    },
    blockLikeButton() {
      log.info("【屏蔽】点赞");
      return [
        addBlockCSS(
          'div.dy-tip-container:has([data-e2e="video-player-digg"])',
          '.basePlayerContainer div[aria-describedby]:has([data-e2e="video-player-digg"])'
        ),
      ];
    },
    blockCommentButton() {
      log.info("【屏蔽】评论");
      return [
        addBlockCSS(
          'div.dy-tip-container:has([data-e2e="feed-comment-icon"])',
          '.basePlayerContainer div[aria-describedby]:has([data-e2e="feed-comment-icon"])'
        ),
      ];
    },
    blockCollectionButton() {
      log.info("【屏蔽】收藏");
      return [
        addBlockCSS(
          'div.dy-tip-container:has([data-e2e="video-player-collect"])',
          '.basePlayerContainer div[data-e2e="video-player-collect"][data-e2e-state="video-player-no-collect"]'
        ),
      ];
    },
    blockSharenButton() {
      log.info("【屏蔽】分享");
      return [
        addBlockCSS(
          'div.dy-tip-container:has([data-e2e="video-player-share"])',
          '.basePlayerContainer div:has(>div[data-e2e="video-player-share"])'
        ),
      ];
    },
    blockListenDouYinButton() {
      log.info("【屏蔽】听抖音");
      return [
        addBlockCSS(
          '.basePlayerContainer div[aria-describedby]:has(path[d="M9.68718 12.4801C8.612 14.3927 8.1197 16.7374 8.05821 19.0767C8.23942 18.9661 8.4351 18.8725 8.64383 18.7988L9.16952 18.6132C10.7699 18.0482 12.5315 18.8701 13.1042 20.4491L15.3865 26.7417C15.9591 28.3206 15.126 30.0586 13.5257 30.6236L13 30.8092C11.4155 31.3686 9.85676 30.6485 8.86663 29.2939C8.83318 29.2583 8.80192 29.22 8.7732 29.1788C7.33136 27.1149 6.42117 24.618 6.13186 21.9841C5.75876 18.5873 6.12658 14.6403 7.8929 11.4983C9.70099 8.28189 12.9317 6 17.9885 6C23.0436 6 26.2778 8.27305 28.092 11.4819C29.8643 14.6168 30.2393 18.557 29.8725 21.9536C29.5881 24.5883 28.6825 27.0875 27.2445 29.155C27.2194 29.1911 27.1924 29.2251 27.1636 29.2569C26.1749 30.6354 24.6023 31.3737 23.0035 30.8092L22.4778 30.6236C20.8774 30.0586 20.0443 28.3206 20.617 26.7417L22.8993 20.4491C23.472 18.8701 25.2335 18.0482 26.8339 18.6132L27.3596 18.7988C27.5669 18.8719 27.7613 18.9648 27.9415 19.0744C27.8783 16.7301 27.382 14.3817 26.3001 12.468C24.846 9.89593 22.2949 8.02429 17.9885 8.02428C13.684 8.02428 11.1369 9.90129 9.68718 12.4801Z"])'
        ),
      ];
    },
    blockRelatedRecommendationsButton() {
      log.info("【屏蔽】看相关");
      return [
        addBlockCSS(
          'div.dy-tip-container:has(path[d="M14 8a8 8 0 00-8 8v4a8 8 0 008 8h8a8 8 0 008-8v-4a8 8 0 00-8-8h-8zm8.5 10.866a1 1 0 000-1.732l-6-3.464a1 1 0 00-1.5.866v6.928a1 1 0 001.5.866l6-3.464z"])',
          'div.dy-tip-container:has(path[d=" M-4,-10 C-4,-10 4,-10 4,-10 C8.418000221252441,-10 12,-6.418000221252441 12,-2 C12,-2 12,2 12,2 C12,6.418000221252441 8.418000221252441,10 4,10 C4,10 -4,10 -4,10 C-8.418000221252441,10 -12,6.418000221252441 -12,2 C-12,2 -12,-2 -12,-2 C-12,-6.418000221252441 -8.418000221252441,-10 -4,-10z M4.5,0.8659999966621399 C5.166999816894531,0.48100000619888306 5.166999816894531,-0.48100000619888306 4.5,-0.8659999966621399 C4.5,-0.8659999966621399 -1.5,-4.329999923706055 -1.5,-4.329999923706055 C-2.1670000553131104,-4.715000152587891 -3,-4.234000205993652 -3,-3.4639999866485596 C-3,-3.4639999866485596 -3,3.4639999866485596 -3,3.4639999866485596 C-3,4.234000205993652 -2.1670000553131104,4.715000152587891 -1.5,4.329999923706055 C-1.5,4.329999923706055 4.5,0.8659999966621399 4.5,0.8659999966621399z"])',
          '.basePlayerContainer div[aria-describedby]:has(path[d="M14 8a8 8 0 00-8 8v4a8 8 0 008 8h8a8 8 0 008-8v-4a8 8 0 00-8-8h-8zm8.5 10.866a1 1 0 000-1.732l-6-3.464a1 1 0 00-1.5.866v6.928a1 1 0 001.5.866l6-3.464z"])',
          '.basePlayerContainer div[aria-describedby]:has(path[d="M14 8a8 8 0 0 0-8 8v4a8 8 0 0 0 8 8h8a8 8 0 0 0 8-8v-4a8 8 0 0 0-8-8h-8zm8.5 10.866a1 1 0 0 0 0-1.732l-6-3.464a1 1 0 0 0-1.5.866v6.928a1 1 0 0 0 1.5.866l6-3.464z"])',
          '.basePlayerContainer div[aria-describedby]:has(path[d=" M-4,-10 C-4,-10 4,-10 4,-10 C8.418000221252441,-10 12,-6.418000221252441 12,-2 C12,-2 12,2 12,2 C12,6.418000221252441 8.418000221252441,10 4,10 C4,10 -4,10 -4,10 C-8.418000221252441,10 -12,6.418000221252441 -12,2 C-12,2 -12,-2 -12,-2 C-12,-6.418000221252441 -8.418000221252441,-10 -4,-10z M4.5,0.8659999966621399 C5.166999816894531,0.48100000619888306 5.166999816894531,-0.48100000619888306 4.5,-0.8659999966621399 C4.5,-0.8659999966621399 -1.5,-4.329999923706055 -1.5,-4.329999923706055 C-2.1670000553131104,-4.715000152587891 -3,-4.234000205993652 -3,-3.4639999866485596 C-3,-3.4639999866485596 -3,3.4639999866485596 -3,3.4639999866485596 C-3,4.234000205993652 -2.1670000553131104,4.715000152587891 -1.5,4.329999923706055 C-1.5,4.329999923706055 4.5,0.8659999966621399 4.5,0.8659999966621399z"])'
        ),
        addStyle(`
				/* 修复分享的悬浮框距离底部的高度 */
				[data-e2e="video-player-share"]+div[data-e2e="video-share-container"] > div:first-child{
					bottom: 0px !important;
				}
			`),
      ];
    },
    blockMoreButton() {
      log.info("【屏蔽】更多");
      return [
        addBlockCSS(
          'div.dy-tip-container:has([data-e2e="video-play-more"])',
          '.basePlayerContainer div[data-e2e="video-play-more"]',
          '[data-e2e="feed-live"] [data-e2e="basicPlayer"] > div:has(svg path[d="M13.556 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM19.778 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM24.222 19.556a1.778 1.778 0 1 0 0-3.556 1.778 1.778 0 0 0 0 3.556z"])',
          '[data-e2e="feed-live"] .douyin-player div:has(>svg path[d="M13.556 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM19.778 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM24.222 19.556a1.778 1.778 0 1 0 0-3.556 1.778 1.778 0 0 0 0 3.556z"])'
        ),
        addStyle(`
				/* 修复分享的悬浮框距离底部的高度 */
				[data-e2e="video-player-share"]+div[data-e2e="video-share-container"] > div:first-child{
					bottom: 0px !important;
				}
			`),
      ];
    },
  };
  var DouYinVideoBlock = {
    init() {
      Panel.execMenuOnce("shieldRightExpandCommentButton", () => {
        return this.blockRightExpandCommentButton();
      });
      Panel.execMenuOnce(
        "shieldSearchFloatingBar",
        () => {
          return this.blockSearchFloatingBar();
        },
        void 0,
        true
      );
      Panel.execMenuOnce(
        "shieldCloseFullScreenButton",
        () => {
          return this.blockCloseFullScreenButton();
        },
        void 0,
        true
      );
      Panel.execMenuOnce("dy-video-blockShopInfo", () => {
        return this.blockShopInfo();
      });
      Panel.execMenuOnce("dy-video-blockDanmaku", () => {
        return this.blockDanmaku();
      });
      Panel.execMenuOnce("dy-video-blockStartPlayIcon", () => {
        return this.blockStartPlayIcon();
      });
      Panel.execMenuOnce("dy-video-watchAndRemoveFullScreenTip", () => {
        return this.watchAndRemoveFullScreenTip();
      });
      Panel.execMenuOnce("dy-video-blockMessage", () => {
        return this.blockMessage();
      });
      DouYinVideoBlock_BottomToolbar_videoInfo.init();
      DouYinVideoBlock_BottomToolbar_PlayerComponents.init();
      DouYinVideoBlock_RightToolbar.init();
      DouYinVideoBlock_Comment.init();
      DouYinVideoBlock_Live.init();
      DouYinVideoBlock_RightMenu.init();
      DouYinVideoBlock_RightMenu_Live.init();
    },
    blockRightExpandCommentButton() {
      log.info("【屏蔽】右侧的展开评论按钮");
      return [
        addBlockCSS(
          '#sliderVideo[data-e2e="feed-active-video"] > div > div > button[type="button"]',
          '.playerContainer button[type=button] svg > g[filter] > path[d="M21.316 29.73a1.393 1.393 0 01-1.97 0l-5.056-5.055a1.393 1.393 0 010-1.97l.012-.011 5.044-5.045a1.393 1.393 0 011.97 1.97l-4.07 4.071 4.07 4.071a1.393 1.393 0 010 1.97z"]'
        ),
        addStyle(`
			.basePlayerContainer .positionBox{
				padding-right: 20px !important;
			}`),
      ];
    },
    blockSearchFloatingBar() {
      log.info("【屏蔽】搜索悬浮栏");
      const result = [];
      result.push(
        addBlockCSS(
          "#slideMode + div",
          '.playerContainer .slider-video>div>div:has([data-e2e="searchbar-button"]):not([class*="douyin-player"])',
          '.douyin-player > div:has([data-e2e="searchbar-input"])'
        )
      );
      if (DouYinRouter.isSearch() || DouYinRouter.isDiscover())
        result.push(
          addBlockCSS('#douyin-right-container > div > div > div > div:has( div> input[data-e2e="searchbar-input"])')
        );
      else if (DouYinRouter.isUser())
        result.push(
          addBlockCSS('#douyin-right-container > div > div > div > div:has( div> input[data-e2e="searchbar-input"])')
        );
      else if (DouYinRouter.isVideo())
        result.push(
          addBlockCSS(
            '[data-e2e="video-detail"] .video-detail-container > div > div > div:nth-child(2):has( div> input[data-e2e="searchbar-input"])'
          )
        );
      else if (DouYinRouter.isNote())
        result.push(
          addBlockCSS('.note-detail-container > div > div:has( > div > div input[data-e2e="searchbar-input"])')
        );
      else if (DouYinRouter.isJingXuan() || DouYinRouter.isHot())
        result.push(
          addBlockCSS(
            '#douyin-right-container div:has([data-e2e="modal-video-container"]) div:has(>div>input[data-e2e="searchbar-input"])'
          )
        );
      return result;
    },
    blockCloseFullScreenButton() {
      log.info("【屏蔽】网页全屏关闭按钮");
      const result = [];
      result.push(
        addBlockCSS(
          '.playerContainer .slider-video > div > div:not([class*="douyin-player"]):has(path[d="M17.448 17.448a1.886 1.886 0 0 1-2.668 0L9 11.668l-5.78 5.78A1.886 1.886 0 1 1 .552 14.78L6.332 9 .552 3.22A1.886 1.886 0 1 1 3.22.552L9 6.332l5.78-5.78a1.886 1.886 0 1 1 2.668 2.668L11.668 9l5.78 5.78a1.886 1.886 0 0 1 0 2.668z"])',
          'div:has(>svg path[d="M17.448 17.448a1.886 1.886 0 0 1-2.668 0L9 11.668l-5.78 5.78A1.886 1.886 0 1 1 .552 14.78L6.332 9 .552 3.22A1.886 1.886 0 1 1 3.22.552L9 6.332l5.78-5.78a1.886 1.886 0 1 1 2.668 2.668L11.668 9l5.78 5.78a1.886 1.886 0 0 1 0 2.668z"])'
        )
      );
      if (DouYinRouter.isSearch() || DouYinRouter.isDiscover())
        result.push(
          addBlockCSS(
            '#douyin-right-container  div > div:has( > svg > path[d="M17.448 17.448a1.886 1.886 0 0 1-2.668 0L9 11.668l-5.78 5.78A1.886 1.886 0 1 1 .552 14.78L6.332 9 .552 3.22A1.886 1.886 0 1 1 3.22.552L9 6.332l5.78-5.78a1.886 1.886 0 1 1 2.668 2.668L11.668 9l5.78 5.78a1.886 1.886 0 0 1 0 2.668z"])'
          )
        );
      if (DouYinRouter.isUser())
        result.push(
          addBlockCSS(
            '#douyin-right-container  div > div > div:has( > svg > path[d="M17.448 17.448a1.886 1.886 0 0 1-2.668 0L9 11.668l-5.78 5.78A1.886 1.886 0 1 1 .552 14.78L6.332 9 .552 3.22A1.886 1.886 0 1 1 3.22.552L9 6.332l5.78-5.78a1.886 1.886 0 1 1 2.668 2.668L11.668 9l5.78 5.78a1.886 1.886 0 0 1 0 2.668z"])'
          )
        );
      if (DouYinRouter.isVideo())
        result.push(
          addBlockCSS(
            '#douyin-right-container  div > div > div:has( > svg > path[d="M17.448 17.448a1.886 1.886 0 0 1-2.668 0L9 11.668l-5.78 5.78A1.886 1.886 0 1 1 .552 14.78L6.332 9 .552 3.22A1.886 1.886 0 1 1 3.22.552L9 6.332l5.78-5.78a1.886 1.886 0 1 1 2.668 2.668L11.668 9l5.78 5.78a1.886 1.886 0 0 1 0 2.668z"])'
          )
        );
      return result;
    },
    blockShopInfo() {
      log.info(`【屏蔽】购物信息`);
      return addBlockCSS(`.xgplayer-shop-anchor`);
    },
    blockDanmaku() {
      log.info(`【屏蔽】弹幕`);
      return addBlockCSS(".basePlayerContainer .danmu");
    },
    blockStartPlayIcon() {
      log.info(`【屏蔽】中间的播放图标`);
      return addBlockCSS(".xgplayer-start");
    },
    watchAndRemoveFullScreenTip() {
      log.info(`【屏蔽】ESC或Y可退出网页全屏`);
      const lockFn = new utils$1.LockFunction(() => {
        if (DouYinRouter.isLive()) return;
        domUtils.remove('body>div:has(>div:only-child)[style*="z-index"]:not(.semi-portal):contains("可退出网页全屏")');
      });
      const observer = utils$1.mutationObserver(document.body, {
        config: { childList: true },
        immediate: true,
        callback: () => {
          lockFn.run();
        },
      });
      return () => {
        observer.disconnect();
      };
    },
    blockMessage() {
      log.info(`【屏蔽】消息`);
      return addBlockCSS(
        '.xgplayer > div[style*="transform"]:has(>img[src^="data:image"])',
        '.douyin-player>div:has(path[d="M11.348 18.245l6.883-11.841A1.6 1.6 0 0 0 16.847 4L3.13 4.007c-1.402 0-2.125 1.675-1.165 2.696L6.59 11.62a.1.1 0 0 1 .023.04l1.816 6.23c.394 1.35 2.213 1.572 2.92.355zM3.13 5.508L16.848 5.5c.03 0 .043.007.05.01a.11.11 0 0 1 .036.04.11.11 0 0 1 .016.051c0 .008 0 .022-.016.05l-6.882 11.84a.14.14 0 0 1-.026.035.048.048 0 0 1-.012.008.117.117 0 0 1-.06.007.117.117 0 0 1-.059-.021.046.046 0 0 1-.01-.011.142.142 0 0 1-.016-.04l-1.644-5.64 4.84-3.803c.184-.145.014-.433-.201-.342l-5.669 2.39-4.137-4.399a.141.141 0 0 1-.026-.034.045.045 0 0 1-.004-.014.116.116 0 0 1 .01-.06.116.116 0 0 1 .037-.05.045.045 0 0 1 .013-.005.141.141 0 0 1 .042-.005z"])',
        '.xgplayer>div:has(path[d="M11.348 18.245l6.883-11.841A1.6 1.6 0 0 0 16.847 4L3.13 4.007c-1.402 0-2.125 1.675-1.165 2.696L6.59 11.62a.1.1 0 0 1 .023.04l1.816 6.23c.394 1.35 2.213 1.572 2.92.355zM3.13 5.508L16.848 5.5c.03 0 .043.007.05.01a.11.11 0 0 1 .036.04.11.11 0 0 1 .016.051c0 .008 0 .022-.016.05l-6.882 11.84a.14.14 0 0 1-.026.035.048.048 0 0 1-.012.008.117.117 0 0 1-.06.007.117.117 0 0 1-.059-.021.046.046 0 0 1-.01-.011.142.142 0 0 1-.016-.04l-1.644-5.64 4.84-3.803c.184-.145.014-.433-.201-.342l-5.669 2.39-4.137-4.399a.141.141 0 0 1-.026-.034.045.045 0 0 1-.004-.014.116.116 0 0 1 .01-.06.116.116 0 0 1 .037-.05.045.045 0 0 1 .013-.005.141.141 0 0 1 .042-.005z"])'
      );
    },
  };
  var DouYinVideoElementAutoHideInjectAttr = "data-is-inject-mouse-hide";
  var DouYinVideoElementAutoHide = (delayTimeKey, selectors, opacityIsImportant = true) => {
    const opacityShowAttrName = "data-opacity-show";
    const opacityHideAttrName = "data-opacity-hide";
    const result = [];
    const delayTime = Panel.getDynamicValue(delayTimeKey, Panel.getDefaultValue(delayTimeKey));
    const hideCSSText = (__delayTime__ = delayTime.value) => {
      const importantCSSText = opacityIsImportant ? " !important" : "";
      if (__delayTime__ === 0)
        return `
            ${selectors.join(",")}{
                opacity: 0${importantCSSText};
                transition: ${__delayTime__ === 0 ? "none !important;" : "opacity .3s linear !important;"}

                &[${opacityHideAttrName}]{
                    opacity: 0${importantCSSText};
                }
                &[${opacityShowAttrName}],
                &:hover{
                    opacity: 1${importantCSSText};
                }
            }
            `;
      else
        return `
            ${selectors.join(",")}{
                transition: opacity .3s linear !important;

                &[${opacityHideAttrName}]{
                    opacity: 0${importantCSSText};
                }
                &[${opacityShowAttrName}]{
                    opacity: 1${importantCSSText};
                }
                &:hover{
                    opacity: 1${importantCSSText};
                }
            }
            `;
    };
    const $style = addStyle(hideCSSText());
    result.push($style);
    const listenerId = Panel.addValueChangeListener(delayTimeKey, (key, newValue) => {
      domUtils.html($style, hideCSSText(newValue));
    });
    result.push(() => {
      Panel.removeValueChangeListener(listenerId);
    });
    const lockFn = new utils$1.LockFunction(() => {
      selectors.forEach((selector) => {
        const $el = $(`${selector.trim()}:not([${DouYinVideoElementAutoHideInjectAttr}])`);
        if (!$el) return;
        if ($el.querySelector(`[data-is-inject-mouse-hide]`)) return;
        if ($el.closest(`[data-is-inject-mouse-hide]`)) return;
        $el.setAttribute(DouYinVideoElementAutoHideInjectAttr, "");
        let timeId = 0;
        const show = () => {
          clearTimeout(timeId);
          if (delayTime.value === 0) $el.setAttribute(opacityShowAttrName, "");
          else {
            $el.removeAttribute(opacityHideAttrName);
            $el.setAttribute(opacityShowAttrName, "");
          }
        };
        const hide = (isEnableDelayTime = false) => {
          if (isEnableDelayTime) {
            timeId = setTimeout(() => {
              hide(!isEnableDelayTime);
            }, delayTime.value);
            return;
          }
          if (delayTime.value === 0) $el.removeAttribute(opacityShowAttrName);
          else {
            $el.setAttribute(opacityHideAttrName, "");
            $el.removeAttribute(opacityShowAttrName);
          }
        };
        const interObserver = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting) {
              show();
              hide(true);
            }
          },
          {
            root: null,
            rootMargin: "50px",
            threshold: 0.1,
          }
        );
        interObserver.observe($el);
        result.push(() => {
          interObserver.unobserve($el);
          interObserver.disconnect();
        });
      });
    });
    const observer = utils$1.mutationObserver(document.body || document.documentElement, {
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
      observer?.disconnect();
    });
    return result;
  };
  var UIButton = function (
    text,
    description,
    buttonText,
    buttonIcon,
    buttonIsRightIcon,
    buttonIconIsLoading,
    buttonType,
    clickCallBack,
    afterAddToUListCallBack,
    disable
  ) {
    const result = {
      text,
      type: "button",
      attributes: {},
      props: {},
      description,
      buttonIcon,
      buttonIsRightIcon,
      buttonIconIsLoading,
      buttonType,
      buttonText,
      callback(event) {
        if (typeof clickCallBack === "function") clickCallBack(event);
      },
      afterAddToUListCallBack,
    };
    Reflect.set(result.attributes, ATTRIBUTE_INIT, () => {
      result.disable = Boolean(typeof disable === "function" ? disable() : disable);
    });
    return result;
  };
  var ShortCut = class {
    KEY = "short-cut";
    #data = {
      otherShortCutOptions: [],
      localOptions: [],
      currentWaitEnterPressInstanceHandler: null,
    };
    #flag = { isWaitPress: false };
    constructor(KEY) {
      if (typeof KEY === "string") this.KEY = KEY;
      this.initData();
    }
    initConfig(key, option) {
      if (this.hasOption(key)) {
      } else this.setOption(key, option);
    }
    initData(localOptions) {
      this.#data.localOptions.length = 0;
      this.#data.localOptions = localOptions ?? this.getLocalAllOptions();
    }
    isWaitKeyboardPress() {
      return this.#flag.isWaitPress;
    }
    getStorageKey() {
      return this.KEY;
    }
    getLocalAllOptions() {
      return _GM_getValue(this.KEY, []);
    }
    hasOption(key) {
      return !!this.getLocalAllOptions().find((item) => item.key === key);
    }
    hasOptionValue(key) {
      if (this.hasOption(key)) return !(this.getOption(key)?.value == null);
      else return false;
    }
    getOption(key, defaultValue) {
      return this.getLocalAllOptions().find((item) => item.key === key) ?? defaultValue;
    }
    setOption(key, value) {
      const localOptions = this.getLocalAllOptions();
      const findIndex = localOptions.findIndex((item) => item.key === key);
      if (findIndex == -1)
        localOptions.push({
          key,
          value,
        });
      else Reflect.set(localOptions[findIndex], "value", value);
      this.initData(localOptions);
      _GM_setValue(this.KEY, localOptions);
    }
    emptyOption(key) {
      let flag = false;
      const localOptions = this.getLocalAllOptions();
      const findIndex = localOptions.findIndex((item) => item.key === key);
      if (findIndex !== -1) {
        localOptions[findIndex].value = null;
        flag = true;
      }
      this.initData(localOptions);
      _GM_setValue(this.KEY, localOptions);
      return flag;
    }
    deleteOption(key) {
      let flag = false;
      const localOptions = this.getLocalAllOptions();
      const findValueIndex = localOptions.findIndex((item) => item.key === key);
      if (findValueIndex !== -1) {
        localOptions.splice(findValueIndex, 1);
        flag = true;
      }
      this.initData(localOptions);
      _GM_setValue(this.KEY, localOptions);
      return flag;
    }
    translateKeyboardValueToButtonText(keyboardValue) {
      let result = "";
      keyboardValue.ohterCodeList.forEach((ohterCodeKey) => {
        result += utils$1.stringTitleToUpperCase(ohterCodeKey, true) + " + ";
      });
      if (keyboardValue.keyName === " ") result += utils$1.stringTitleToUpperCase("space");
      else result += utils$1.stringTitleToUpperCase(keyboardValue.keyName);
      return result;
    }
    getShowText(key, defaultShowText) {
      if (this.hasOption(key)) {
        const localOption = this.getOption(key);
        if (localOption.value == null) return defaultShowText;
        else return this.translateKeyboardValueToButtonText(localOption.value);
      } else return defaultShowText;
    }
    initGlobalKeyboardListener(shortCutOption, config) {
      if (!this.#data.localOptions.length) {
        log.warn("快捷键配置为空");
        return;
      }
      const setListenKeyboard = ($target, option) => {
        domUtils.onKeyboard(
          $target,
          "keydown",
          async (keyName, keyValue, ohterCodeList, event) => {
            if (this.#flag.isWaitPress) return;
            if (config?.isPrevent) domUtils.preventEvent(event);
            if (config?.onlyStopPropagation) domUtils.preventEvent(event, true);
            const tempOptionStr = JSON.stringify({
              keyName,
              keyValue,
              ohterCodeList,
            });
            const findShortcuts = this.#data.localOptions.filter((item) => {
              const __option = item.value;
              if (JSON.stringify(__option) === tempOptionStr) return true;
              return false;
            });
            if (findShortcuts.length)
              for (const findShortcut of findShortcuts) {
                log.info("调用快捷键", findShortcut);
                if (typeof config?.beforeCallBack === "function") {
                  const beforeResult = await config.beforeCallBack();
                  if (typeof beforeResult === "boolean" && !beforeResult) return;
                  else if (typeof beforeResult === "object" && beforeResult) {
                    if (beforeResult.isPrevent) domUtils.preventEvent(event);
                    if (beforeResult.onlyStopPropagation) domUtils.preventEvent(event, true);
                  }
                }
                const targetOptions = option.filter((item) => {
                  return item.menuKey === findShortcut.key;
                });
                if (targetOptions.length)
                  for (const option of targetOptions) await option.option.callback(findShortcut.key);
              }
          },
          { capture: Boolean(config?.capture) }
        );
      };
      const WindowShortCutOptions = [];
      const ElementShortCutOptions = [];
      if (!Array.isArray(shortCutOption)) shortCutOption = [shortCutOption];
      shortCutOption.forEach((shortCutOptionItem) => {
        Object.keys(shortCutOptionItem).forEach((menuKey) => {
          const option = shortCutOptionItem[menuKey];
          if (option.target == null || (typeof option.target === "string" && option.target === ""))
            option.target = "window";
          if (option.target === "window")
            WindowShortCutOptions.push({
              menuKey,
              option,
            });
          else
            ElementShortCutOptions.push({
              menuKey,
              option,
            });
        });
      });
      setListenKeyboard(window, WindowShortCutOptions);
      domUtils.onReady(() => {
        ElementShortCutOptions.forEach(async (ElementShortCutOption) => {
          const option = ElementShortCutOption.option;
          let target = null;
          if (typeof option.target === "string") target = await domUtils.waitNode(option.target, 1e4);
          else if (typeof option.target === "function") target = await option.target();
          else target = option.target;
          if (target) setListenKeyboard(target, [ElementShortCutOption]);
        });
      });
    }
    async enterShortcutKeys(key) {
      this.#flag.isWaitPress = true;
      return new Promise((resolve) => {
        const keyboardListener = domUtils.onKeyboard(window, "keyup", (keyName, keyValue, ohterCodeList) => {
          const currentOption = {
            keyName,
            keyValue,
            ohterCodeList,
          };
          let result = {};
          try {
            const shortcutJSONString = JSON.stringify(currentOption);
            let allOptions = this.getLocalAllOptions();
            if (Array.isArray(this.#data.otherShortCutOptions))
              allOptions = allOptions.concat(this.#data.otherShortCutOptions);
            const localConflictOptions = allOptions.filter((localValue) => {
              if (localValue.key === key) return false;
              const localShortCutJSONString = JSON.stringify(localValue.value);
              if (localValue.value != null && shortcutJSONString === localShortCutJSONString) return true;
              return false;
            });
            if (localConflictOptions.length) {
              result = {
                status: false,
                key,
                option: currentOption,
                localConflictOptions,
              };
              return result;
            }
            this.setOption(key, currentOption);
            result = {
              status: true,
              key,
              option: currentOption,
              localConflictOptions: [],
            };
          } catch (error) {
            log.error(error);
            result = {
              status: false,
              key,
              option: currentOption,
              localConflictOptions: [],
            };
          } finally {
            if (typeof this.#data.currentWaitEnterPressInstanceHandler === "function")
              this.#data.currentWaitEnterPressInstanceHandler();
            this.#data.currentWaitEnterPressInstanceHandler = null;
            resolve(result);
          }
        });
        this.#data.currentWaitEnterPressInstanceHandler = null;
        this.#data.currentWaitEnterPressInstanceHandler = () => {
          this.#flag.isWaitPress = false;
          keyboardListener.off();
          this.#data.currentWaitEnterPressInstanceHandler = null;
        };
      });
    }
    cancelEnterShortcutKeys() {
      if (typeof this.#data.currentWaitEnterPressInstanceHandler === "function")
        this.#data.currentWaitEnterPressInstanceHandler();
    }
  };
  var UIButtonShortCut = function (
    text,
    description,
    key,
    defaultValue,
    defaultButtonText,
    buttonType = "default",
    shortCut,
    afterEnterShortCutCallBack
  ) {
    const __defaultButtonText = typeof defaultButtonText === "function" ? defaultButtonText() : defaultButtonText;
    if (typeof defaultValue === "object" && defaultValue != null) shortCut.initConfig(key, defaultValue);
    const getButtonText = () => {
      return shortCut.getShowText(key, __defaultButtonText);
    };
    const result = UIButton(text, description, getButtonText, "keyboard", false, false, buttonType, async (event) => {
      if (event instanceof PointerEvent && event.x === 0 && event.y === 0) return;
      const $btn = event.target.closest(".pops-panel-button")?.querySelector("span");
      if (shortCut.isWaitKeyboardPress()) {
        qmsg.default.warning("请先执行当前的录入操作");
        return;
      }
      if (shortCut.hasOptionValue(key)) {
        shortCut.emptyOption(key);
        qmsg.default.success("清空快捷键");
      } else {
        const $loading = qmsg.default.loading("请按下快捷键...", {
          showClose: true,
          onClose() {
            shortCut.cancelEnterShortcutKeys();
          },
        });
        const { status, option, key: isUsedKey } = await shortCut.enterShortcutKeys(key);
        $loading.close();
        if (status) {
          if (typeof afterEnterShortCutCallBack === "function") {
            const flag = await afterEnterShortCutCallBack(option, shortCut);
            if (typeof flag === "boolean" && !flag) {
              shortCut.deleteOption(key);
              return;
            }
          }
          log.success("录入快捷键", option);
          qmsg.default.success("录入成功");
        } else
          qmsg.default.error(`快捷键 ${shortCut.translateKeyboardValueToButtonText(option)} 已被 ${isUsedKey} 占用`);
      }
      domUtils.html($btn, getButtonText());
    });
    result.attributes = {};
    Reflect.set(result.attributes, ATTRIBUTE_INIT, () => {
      return false;
    });
    return result;
  };
  var UIOwn = function (createLIElement, initConfig, searchConfig, attr, props, afterAddToUListCallBack) {
    const result = {
      type: "own",
      attributes: attr || {},
      props: props || {},
      createLIElement,
      afterAddToUListCallBack,
    };
    if (typeof initConfig === "object" && initConfig !== null && Object.keys(initConfig).length > 0)
      Reflect.set(result.attributes, ATTRIBUTE_INIT_MORE_VALUE, initConfig);
    else Reflect.set(result.attributes, ATTRIBUTE_INIT, () => false);
    if (typeof searchConfig === "object" && searchConfig !== null)
      Reflect.set(result.attributes, ATTRIBUTE_PLUGIN_SEARCH_CONFIG, searchConfig);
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
  var UISelectMultiple = function (
    text,
    key,
    defaultValue,
    data,
    selectCallBack,
    description,
    placeholder = "请至少选择一个选项",
    selectConfirmDialogDetails,
    valueChangeCallBack
  ) {
    let selectData = [];
    if (typeof data === "function") selectData = data();
    else selectData = data;
    const result = {
      text,
      type: "select-multiple",
      description,
      placeholder,
      attributes: {},
      props: {},
      getValue() {
        return this.props[PROPS_STORAGE_API].get(key, defaultValue);
      },
      selectConfirmDialogConfig: selectConfirmDialogDetails,
      callback(selectInfo) {
        const storageApiValue = this.props[PROPS_STORAGE_API];
        const value = [];
        selectInfo.forEach((selectedInfo) => {
          value.push(selectedInfo.value);
        });
        log.info(`多选-选择：`, value);
        if (typeof selectCallBack === "function") {
          if (selectCallBack(selectInfo)) return;
        }
        storageApiValue.set(key, value);
        if (typeof valueChangeCallBack === "function") valueChangeCallBack(selectInfo);
      },
      data: selectData,
    };
    Reflect.set(result.attributes, ATTRIBUTE_KEY, key);
    Reflect.set(result.attributes, ATTRIBUTE_DEFAULT_VALUE, defaultValue);
    PanelComponents.initComponentsStorageApi("select-multiple", result, {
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
  var UITextArea = function (
    text,
    key,
    defaultValue,
    description,
    changeCallback,
    placeholder = "",
    disabled,
    valueChangeCallBack
  ) {
    const result = {
      text,
      type: "textarea",
      attributes: {},
      props: {},
      description,
      placeholder,
      disabled,
      getValue() {
        const value = this.props[PROPS_STORAGE_API].get(key, defaultValue);
        if (Array.isArray(value)) return value.join("\n");
        return value;
      },
      callback(event, value) {
        if (typeof changeCallback === "function") {
          if (changeCallback(event, value)) return;
        }
        this.props[PROPS_STORAGE_API].set(key, value);
        if (typeof valueChangeCallBack === "function") valueChangeCallBack(event, value);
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
  var RuleStorage = class {
    option;
    constructor(option) {
      this.option = option;
    }
    getAllRule() {
      return _GM_getValue(this.option.STORAGE_API_KEY, []);
    }
    setAllRule(rules) {
      _GM_setValue(this.option.STORAGE_API_KEY, rules);
    }
    clearAllRule() {
      this.setAllRule([]);
    }
    getRule(uuid) {
      const allRules = this.getAllRule();
      const findIndex = allRules.findIndex((item) => item.uuid === uuid);
      if (findIndex !== -1) return allRules[findIndex];
    }
    setRule(rule) {
      const allRules = this.getAllRule();
      const findIndex = allRules.findIndex((item) => item.uuid === rule.uuid);
      let updateFlag = false;
      if (findIndex !== -1) {
        allRules[findIndex] = rule;
        this.setAllRule(allRules);
        updateFlag = true;
      }
      return updateFlag;
    }
    addRule(rule) {
      const allRules = this.getAllRule();
      const findIndex = allRules.findIndex((item) => item.uuid === rule.uuid);
      let addFlag = false;
      if (findIndex !== -1) {
      } else {
        allRules.push(rule);
        this.setAllRule(allRules);
        addFlag = true;
      }
      return addFlag;
    }
    updateRule(rule) {
      const allRules = this.getAllRule();
      const findIndex = allRules.findIndex((item) => item.uuid === rule.uuid);
      if (findIndex !== -1) allRules[findIndex] = rule;
      else allRules.push(rule);
      this.setAllRule(allRules);
    }
    deleteRule(rule) {
      const allRules = this.getAllRule();
      const ruleUUID = typeof rule === "string" ? rule : rule.uuid;
      const findIndex = allRules.findIndex((item) => item.uuid === ruleUUID);
      if (findIndex !== -1) {
        allRules.splice(findIndex, 1);
        this.setAllRule(allRules);
        return true;
      } else return false;
    }
    importRules(importEndCallBack) {
      const $alert = __pops__.alert({
        title: {
          text: "请选择导入方式",
          position: "center",
        },
        content: {
          text: `
                    <div class="btn-control" data-mode="local">本地导入</div>
                    <div class="btn-control" data-mode="network">网络导入</div>
                    <div class="btn-control" data-mode="clipboard">剪贴板导入</div>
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
        mask: { enable: true },
        drag: true,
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
      }`,
      });
      const $local = $alert.$shadowRoot.querySelector(".btn-control[data-mode='local']");
      const $network = $alert.$shadowRoot.querySelector(".btn-control[data-mode='network']");
      const $clipboard = $alert.$shadowRoot.querySelector(".btn-control[data-mode='clipboard']");
      const updateRuleToStorage = async (data) => {
        let allData = this.getAllRule();
        const addNewData = [];
        const repeatData = [];
        let isRepeat = false;
        for (let index = 0; index < data.length; index++) {
          const dataItem = data[index];
          const findIndex = allData.findIndex((it) => it.uuid === dataItem.uuid);
          if (findIndex !== -1)
            repeatData.push({
              index: findIndex,
              data: dataItem,
            });
          else addNewData.push(dataItem);
        }
        if (repeatData.length) {
          if (
            await new Promise((resolve) => {
              __pops__.alert({
                title: {
                  text: "覆盖规则",
                  position: "center",
                },
                content: {
                  text: `存在相同的uuid的规则 ${repeatData.length}条，是否进行覆盖？`,
                  html: true,
                },
                btn: {
                  close: {
                    callback(details) {
                      details.close();
                      resolve(false);
                    },
                  },
                  ok: {
                    text: "覆盖",
                    callback(details) {
                      details.close();
                      resolve(true);
                    },
                  },
                },
                width: PanelUISize.info.width,
                height: PanelUISize.info.height,
                mask: { enable: true },
                drag: true,
                style: `
            .pops{
              max-height: 90dvh;
            }
            `,
              });
            })
          ) {
            for (const repeatDataItem of repeatData) allData[repeatDataItem.index] = repeatDataItem.data;
            isRepeat = true;
          }
        }
        if (addNewData.length) allData = allData.concat(addNewData);
        this.setAllRule(allData);
        const message = `共 ${data.length} 条规则，新增 ${addNewData.length} 条，覆盖 ${isRepeat ? repeatData.length : 0} 条`;
        qmsg.default.success(message);
        importEndCallBack?.();
      };
      const importFile = (subscribeText) => {
        return new Promise(async (resolve) => {
          const data = utils$1.toJSON(subscribeText);
          if (!Array.isArray(data)) {
            log.error(data);
            qmsg.default.error("导入失败，格式不符合（不是数组）", { consoleLogContent: true });
            resolve(false);
            return;
          }
          if (!data.length) {
            qmsg.default.error("导入失败，解析出的数据为空", { consoleLogContent: true });
            resolve(false);
            return;
          }
          await updateRuleToStorage(data);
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
            text: "网络导入",
            position: "center",
          },
          content: {
            text: "",
            placeholder: "请填写URL",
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
              text: "导入",
              callback: async (details) => {
                const url = details.text;
                if (utils$1.isNull(url)) {
                  qmsg.default.error("请填入完整的url");
                  return;
                }
                const $loading = qmsg.default.loading("正在获取配置...");
                const response = await httpx.get(url, { allowInterceptConfig: false });
                $loading.close();
                if (!response.status) {
                  log.error(response);
                  qmsg.default.error("获取配置失败", { consoleLogContent: true });
                  return;
                }
                if (!(await importFile(response.data.responseText))) return;
                details.close();
              },
            },
            cancel: { enable: false },
          },
          mask: { enable: true },
          drag: true,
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
        const clipboardInfo = await utils$1.getClipboardInfo();
        if (clipboardInfo.error != null) {
          qmsg.default.error(clipboardInfo.error.toString());
          return;
        }
        if (clipboardInfo.content.trim() === "") {
          qmsg.default.warning("获取到的剪贴板内容为空");
          return;
        }
        if (!(await importFile(clipboardInfo.content))) return;
      });
    }
    exportRules(fileName = "rule.json") {
      const allRules = this.getAllRule();
      const blob = new Blob([JSON.stringify(allRules, null, 4)]);
      const blobUrl = globalThis.URL.createObjectURL(blob);
      const $a = document.createElement("a");
      $a.href = blobUrl;
      $a.download = fileName;
      $a.click();
      setTimeout(() => {
        globalThis.URL.revokeObjectURL(blobUrl);
      }, 1500);
    }
  };
  var RuleEditView = class {
    option;
    constructor(option) {
      this.option = option;
    }
    async showView() {
      const $dialog = __pops__.confirm({
        title: {
          text: this.option.title,
          position: "center",
        },
        content: {
          text: `
        <form class="rule-form-container" onsubmit="return false">
            <ul class="rule-form-ulist"></ul>
            <input type="submit" style="display: none;" />
        </form>
        `,
          html: true,
        },
        btn: utils$1.assign(
          {
            ok: {
              callback: async () => {
                await submitSaveOption();
              },
            },
          },
          this.option.btn || {},
          true
        ),
        drag: true,
        mask: { enable: true },
        style: `
      ${__pops__.config.cssText.panelCSS}
      
      .pops{
        max-height: 90dvh;
      }
      .rule-form-container {
          
      }
      .rule-form-container li{
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        padding: 5px 20px;
        gap: 10px;
      }
      .rule-form-ulist-dynamic{
        --button-margin-top: 0px;
        --button-margin-right: 0px;
        --button-margin-bottom: 0px;
        --button-margin-left: 0px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding: 5px 0px 5px 20px;
      }
      .rule-form-ulist-dynamic__inner{
        width: 100%;
      }
      .rule-form-ulist-dynamic__inner-container{
        display: flex;
        align-items: center;
      }
      .dynamic-forms{
        width: 100%;
      }
      .pops-panel-item-left-main-text{
        max-width: 150px;
      }
      .pops-panel-item-right-text{
        padding-left: 30px;
      }
      .pops-panel-item-right-text,
      .pops-panel-item-right-main-text{
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
      .pops-panel-item-left-desc-text{
        line-height: normal;
        margin-top: 6px;
        font-size: 0.8em;
        color: rgb(108, 108, 108);
      }

      ${this.option?.style ?? ""}
      `,
        width:
          typeof this.option.width === "function" ? this.option.width() : window.innerWidth > 500 ? "500px" : "88vw",
        height:
          typeof this.option.height === "function" ? this.option.height() : window.innerHeight > 500 ? "500px" : "80vh",
      });
      const $form = $dialog.$shadowRoot.querySelector(".rule-form-container");
      const $ulist = $dialog.$shadowRoot.querySelector(".rule-form-ulist");
      const view = await this.option.getView(await this.option.data());
      domUtils.append($ulist, view);
      const submitSaveOption = async () => {
        if (!(await this.option.onsubmit($form, await this.option.data())).success) return;
        $dialog.close();
        if (typeof this.option.dialogCloseCallBack === "function") await this.option.dialogCloseCallBack(true);
      };
      return $dialog;
    }
  };
  var RuleView = class {
    option;
    constructor(option) {
      this.option = option;
    }
    async showView(filterCallBack) {
      const $popsConfirm = __pops__.confirm({
        title: {
          text: this.option.title,
          position: "center",
        },
        content: {
          text: `
        <div class="rule-view-search-container">
          <div class="pops-panel-select pops-user-select-none" data-mode="native" style="min-width: 50px;">
            <select class="select-rule-status">
            </select>
          </div>
          <div class="pops-panel-select pops-user-select-none" data-mode="native" style="min-width: 50px;">
            <select class="select-rule-value">
            </select>
          </div>
          <div class="pops-panel-input pops-user-select-none">
            <div class="pops-panel-input_inner">
                <input type="text" placeholder="">
            </div>
          </div>
        </div>
        <div class="rule-view-container"></div>
        `,
          html: true,
        },
        style: `
      ${__pops__.config.cssText.panelCSS}

      .pops{
        max-height: 90dvh;
      }
      .rule-view-search-container{
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 8px;
      }
      .rule-view-search-container .pops-panel-select{
        min-width: fit-content;
        max-width: 60px;
      }
      .rule-view-search-container .pops-panel-select select{
        width: 100%;
        min-width: auto;
      }
      .rule-view-search-container .pops-panel-input{
        width: 100%;
      }


      .rule-item{
          display: flex;
          align-items: center;
          line-height: normal;
          font-size: 16px;
          padding: 4px 8px;
          gap: 8px;
      }
      .rule-name{
          flex: 1;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
      }
      .rule-controls{
          display: flex;
          align-items: center;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
          gap: 8px;
          padding: 0px;
      }
      .rule-controls-enable{
          
      }
      .rule-controls-edit{
          
      }
      .rule-controls-delete{
          
      }
      .rule-controls-edit,
      .rule-controls-delete{
          width: 16px;
          height: 16px;
          cursor: pointer;
      }
      `,
        btn: {
          merge: true,
          reverse: false,
          position: "space-between",
          ok: {
            enable: this.option?.bottomControls?.add?.enable || true,
            type: "primary",
            text: "添加",
            callback: async () => {
              this.showEditView(false, await this.option.getAddData(), $popsConfirm.$shadowRoot);
            },
          },
          close: {
            enable: true,
            callback() {
              $popsConfirm.close();
            },
          },
          cancel: { enable: false },
          other: {
            enable: this.option?.bottomControls?.clear?.enable || true,
            type: "xiaomi-primary",
            text: `清空所有(${(await this.option.data()).length})`,
            callback: () => {
              const $askDialog = __pops__.confirm({
                title: {
                  text: "提示",
                  position: "center",
                },
                content: {
                  text: "确定清空所有的数据？",
                  html: false,
                },
                btn: {
                  ok: {
                    enable: true,
                    callback: async () => {
                      log.success("清空所有");
                      if (typeof this.option?.bottomControls?.clear?.callback === "function")
                        this.option.bottomControls.clear.callback();
                      if ((await this.option.data()).length) {
                        qmsg.default.error("清理失败");
                        return;
                      } else qmsg.default.success("清理成功");
                      await this.updateDeleteAllBtnText($popsConfirm.$shadowRoot);
                      this.clearContent($popsConfirm.$shadowRoot);
                      $askDialog.close();
                    },
                  },
                  cancel: {
                    text: "取消",
                    enable: true,
                  },
                },
                mask: { enable: true },
                width: "300px",
                height: "200px",
              });
            },
          },
        },
        mask: { enable: true },
        width: window.innerWidth > 500 ? "500px" : "88vw",
        height: window.innerHeight > 500 ? "500px" : "80vh",
      });
      const { $searchContainer, $externalSelect, $ruleValueSelect, $searchInput } = this.parseViewElement(
        $popsConfirm.$shadowRoot
      );
      if (this.option.bottomControls?.filter?.enable) {
        let externalSelectInfo = null;
        let ruleValueSelectInfo = null;
        if (Array.isArray(this.option.bottomControls?.filter?.option))
          domUtils.append(
            $externalSelect,
            this.option.bottomControls?.filter?.option.map((option) => {
              const $option = domUtils.createElement("option", { innerText: option.name });
              Reflect.set($option, "data-value", option);
              return $option;
            })
          );
        if (Array.isArray(this.option.bottomControls?.filter?.inputOption))
          domUtils.append(
            $ruleValueSelect,
            this.option.bottomControls?.filter?.inputOption.map((option) => {
              const $option = domUtils.createElement("option", { innerText: option.name });
              Reflect.set($option, "data-value", option);
              return $option;
            })
          );
        domUtils.on($externalSelect, "change", async () => {
          const $isSelectedElement = $externalSelect[$externalSelect.selectedIndex];
          const selectInfo = Reflect.get($isSelectedElement, "data-value");
          if (typeof selectInfo?.selectedCallBack === "function") selectInfo.selectedCallBack(selectInfo);
          externalSelectInfo = selectInfo;
          await execFilter(false);
        });
        domUtils.on($ruleValueSelect, "change", async () => {
          const $isSelectedElement = $ruleValueSelect[$ruleValueSelect.selectedIndex];
          const selectInfo = Reflect.get($isSelectedElement, "data-value");
          if (typeof selectInfo?.selectedCallBack === "function") selectInfo.selectedCallBack(selectInfo);
          ruleValueSelectInfo = selectInfo;
          await execFilter(false);
        });
        domUtils.onInput(
          $searchInput,
          utils$1.debounce(async () => {
            await execFilter(false);
          })
        );
        const updateSelectData = () => {
          const $externalSelected = $externalSelect[$externalSelect.selectedIndex];
          externalSelectInfo = Reflect.get($externalSelected, "data-value");
          const $ruleValueSelected = $ruleValueSelect[$ruleValueSelect.selectedIndex];
          ruleValueSelectInfo = Reflect.get($ruleValueSelected, "data-value");
        };
        const execFilter = async (isUpdateSelectData) => {
          this.clearContent($popsConfirm.$shadowRoot);
          if (isUpdateSelectData) updateSelectData();
          const allData = await this.option.data();
          const filteredData = [];
          const searchText = domUtils.val($searchInput);
          for (let index = 0; index < allData.length; index++) {
            const item = allData[index];
            if (typeof filterCallBack === "function") {
              const flag = await filterCallBack(item);
              if (typeof flag === "boolean" && !flag) continue;
            }
            if (externalSelectInfo) {
              const externalFilterResult = await externalSelectInfo?.filterCallBack?.(item);
              if (typeof externalFilterResult === "boolean" && !externalFilterResult) continue;
            }
            if (ruleValueSelectInfo) {
              let flag = true;
              if (searchText === "") flag = true;
              else flag = false;
              if (!flag) flag = await ruleValueSelectInfo?.filterCallBack?.(item, searchText);
              if (!flag) continue;
            }
            filteredData.push(item);
          }
          await this.appendRuleItemElement($popsConfirm.$shadowRoot, filteredData);
        };
        if (typeof filterCallBack === "object" && filterCallBack != null) {
          let externalIndex;
          if (typeof filterCallBack.external === "number") externalIndex = filterCallBack.external;
          else
            externalIndex = Array.from($externalSelect.options).findIndex((option) => {
              return Reflect.get(option, "data-value").value === filterCallBack.external;
            });
          if (externalIndex !== -1) $externalSelect.selectedIndex = externalIndex;
          let ruleIndex;
          if (typeof filterCallBack.rule === "number") ruleIndex = filterCallBack.rule;
          else
            ruleIndex = Array.from($ruleValueSelect.options).findIndex((option) => {
              return Reflect.get(option, "data-value").value === filterCallBack.rule;
            });
          if (ruleIndex !== -1) $ruleValueSelect.selectedIndex = ruleIndex;
        }
        await execFilter(true);
      } else domUtils.hide($searchContainer, false);
    }
    showEditView(isEdit, editData, $parentShadowRoot, $editRuleItemElement, updateDataCallBack, submitCallBack) {
      let dialogCloseCallBack = async (isSubmit) => {
        if (isSubmit) {
          if (typeof submitCallBack === "function") submitCallBack(await this.option.getData(editData));
        } else {
          if (!isEdit) await this.option.deleteData(editData);
          if (typeof updateDataCallBack === "function") updateDataCallBack(await this.option.getData(editData));
        }
      };
      new RuleEditView({
        title: isEdit ? "编辑" : "添加",
        data: () => {
          return editData;
        },
        dialogCloseCallBack,
        getView: async (data) => {
          return await this.option.itemControls.edit.getView(data, isEdit);
        },
        btn: {
          ok: {
            enable: true,
            text: isEdit ? "修改" : "添加",
          },
          cancel: {
            callback: async (detail) => {
              detail.close();
              await dialogCloseCallBack(false);
            },
          },
          close: {
            callback: async (detail) => {
              detail.close();
              await dialogCloseCallBack(false);
            },
          },
        },
        onsubmit: async ($form, data) => {
          let result = await this.option.itemControls.edit.onsubmit($form, isEdit, data);
          if (result.success) {
            if (isEdit) {
              qmsg.default.success("修改成功");
              if ($parentShadowRoot)
                await this.updateRuleItemElement(result.data, $editRuleItemElement, $parentShadowRoot);
            } else if ($parentShadowRoot) await this.appendRuleItemElement($parentShadowRoot, result.data);
          } else if (isEdit) log.error("修改失败");
          return result;
        },
        style: this.option.itemControls.edit.style,
        width: this.option.itemControls.edit.width,
        height: this.option.itemControls.edit.height,
      }).showView();
    }
    parseViewElement($shadowRoot) {
      const $container = $shadowRoot.querySelector(".rule-view-container");
      const $deleteBtn = $shadowRoot.querySelector(".pops-confirm-btn button.pops-confirm-btn-other");
      const $searchContainer = $shadowRoot.querySelector(".rule-view-search-container");
      return {
        $container,
        $deleteBtn,
        $searchContainer,
        $externalSelect: $searchContainer.querySelector(".pops-panel-select .select-rule-status"),
        $ruleValueSelect: $searchContainer.querySelector(".pops-panel-select .select-rule-value"),
        $searchInput: $searchContainer.querySelector(".pops-panel-input input"),
      };
    }
    parseRuleItemElement($ruleElement) {
      const $enable = $ruleElement.querySelector(".rule-controls-enable");
      return {
        $enable,
        $enableSwitch: $enable.querySelector(".pops-panel-switch"),
        $enableSwitchInput: $enable.querySelector(".pops-panel-switch__input"),
        $enableSwitchCore: $enable.querySelector(".pops-panel-switch__core"),
        $edit: $ruleElement.querySelector(".rule-controls-edit"),
        $delete: $ruleElement.querySelector(".rule-controls-delete"),
        data: Reflect.get($ruleElement, "data-rule"),
      };
    }
    async createRuleItemElement(data, $shadowRoot) {
      const name = await this.option.getDataItemName(data);
      const $ruleItem = domUtils.createElement("div", {
        className: "rule-item",
        innerHTML: `
			<div class="rule-name">${name}</div>
			<div class="rule-controls">
				<div class="rule-controls-enable">
					<div class="pops-panel-switch">
						<input class="pops-panel-switch__input" type="checkbox">
						<span class="pops-panel-switch__core">
							<div class="pops-panel-switch__action">
							</div>
						</span>
					</div>
				</div>
				<div class="rule-controls-edit">
					${__pops__.config.iconSVG.edit}
				</div>
				<div class="rule-controls-delete">
					${__pops__.config.iconSVG.delete}
				</div>
			</div>
			`,
      });
      Reflect.set($ruleItem, "data-rule", data);
      const switchCheckedClassName = "pops-panel-switch-is-checked";
      const { $enable, $enableSwitch, $enableSwitchCore, $enableSwitchInput, $delete, $edit } =
        this.parseRuleItemElement($ruleItem);
      if (this.option.itemControls.enable.enable) {
        domUtils.on($enableSwitchCore, "click", async () => {
          let isChecked = false;
          if ($enableSwitch.classList.contains(switchCheckedClassName)) {
            $enableSwitch.classList.remove(switchCheckedClassName);
            isChecked = false;
          } else {
            $enableSwitch.classList.add(switchCheckedClassName);
            isChecked = true;
          }
          $enableSwitchInput.checked = isChecked;
          await this.option.itemControls.enable.callback(data, isChecked);
        });
        if (await this.option.itemControls.enable.getEnable(data)) $enableSwitch.classList.add(switchCheckedClassName);
      } else $enable.remove();
      if (this.option.itemControls.edit.enable)
        domUtils.on($edit, "click", (event) => {
          domUtils.preventEvent(event);
          this.showEditView(true, data, $shadowRoot, $ruleItem, (newData) => {
            data = null;
            data = newData;
          });
        });
      else $edit.remove();
      if (this.option.itemControls.delete.enable)
        domUtils.on($delete, "click", (event) => {
          domUtils.preventEvent(event);
          const $askDialog = __pops__.confirm({
            title: {
              text: "提示",
              position: "center",
            },
            content: {
              text: "确定删除该条数据？",
              html: false,
            },
            btn: {
              ok: {
                enable: true,
                callback: async () => {
                  log.success("删除数据");
                  if (await this.option.itemControls.delete.deleteCallBack(data)) {
                    qmsg.default.success("成功删除该数据");
                    $ruleItem.remove();
                    await this.updateDeleteAllBtnText($shadowRoot);
                    $askDialog.close();
                  } else qmsg.default.error("删除该数据失败");
                },
              },
              cancel: {
                text: "取消",
                enable: true,
              },
            },
            mask: { enable: true },
            width: "300px",
            height: "200px",
          });
        });
      else $delete.remove();
      return $ruleItem;
    }
    async appendRuleItemElement($shadowRoot, data) {
      const { $container } = this.parseViewElement($shadowRoot);
      const $ruleItem = [];
      const iteratorData = Array.isArray(data) ? data : [data];
      for (let index = 0; index < iteratorData.length; index++) {
        const item = iteratorData[index];
        const $item = await this.createRuleItemElement(item, $shadowRoot);
        $ruleItem.push($item);
      }
      domUtils.append($container, $ruleItem);
      await this.updateDeleteAllBtnText($shadowRoot);
      return $ruleItem;
    }
    async updateRuleContaienrElement($shadowRoot) {
      this.clearContent($shadowRoot);
      const data = await this.option.data();
      await this.appendRuleItemElement($shadowRoot, data);
      await this.updateDeleteAllBtnText($shadowRoot);
    }
    async updateRuleItemElement(data, $oldRuleItem, $shadowRoot) {
      const $newRuleItem = await this.createRuleItemElement(data, $shadowRoot);
      $oldRuleItem.after($newRuleItem);
      $oldRuleItem.remove();
    }
    clearContent($shadowRoot) {
      const { $container } = this.parseViewElement($shadowRoot);
      domUtils.html($container, "");
    }
    setDeleteBtnText($shadowRoot, text, isHTML = false) {
      const { $deleteBtn } = this.parseViewElement($shadowRoot);
      if (isHTML) domUtils.html($deleteBtn, text);
      else domUtils.text($deleteBtn, text);
    }
    async updateDeleteAllBtnText($shadowRoot) {
      let data = await this.option.data();
      this.setDeleteBtnText($shadowRoot, `清空所有(${data.length})`);
    }
  };
  var DouYinVideoFilterBase = class {
    $data = {
      dislike_request_queue: [],
      handlerFunctionMap: new Map(),
    };
    getTemplateData() {
      return {
        isFollow: false,
        isLive: false,
        isAds: false,
        isSeriesInfo: false,
        isMixInfo: false,
        isPicture: false,
        isProduct: false,
        awemeId: void 0,
        nickname: void 0,
        createTime: void 0,
        uid: void 0,
        desc: void 0,
        width: 0,
        height: 0,
        textExtra: [],
        videoTag: [],
        videoTagId: [],
        suggestWord: [],
        musicAlbum: void 0,
        musicAuthor: void 0,
        musicDuration: void 0,
        musicTitle: void 0,
        musicUrl: void 0,
        musicBackUrlList: [],
        authorAccountCertInfo: "",
        authorCustomVerify: "",
        authorEnterpriseVerifyReason: "",
        riskInfoContent: void 0,
        seriesInfoName: void 0,
        seriesInfoContentTypes: [],
        mixInfoName: void 0,
        mixInfoDesc: void 0,
        collectCount: 0,
        commentCount: 0,
        diggCount: 0,
        shareCount: 0,
        duration: void 0,
        liveStreamRoomId: void 0,
        liveStreamRoomTitle: void 0,
        liveStreamNickName: void 0,
        liveStreamRoomUserCount: void 0,
        liveStreamRoomDynamicSpliceLabel: void 0,
        productId: void 0,
        productTitle: void 0,
        videoBitRateList: [],
        pictureList: [],
      };
    }
    parseAwemeInfoDictData(awemeInfo, from, showLog = false) {
      const data = this.getTemplateData();
      if (from === "network") {
        const awemeInfoWithNetWork = awemeInfo;
        const authorInfo = awemeInfoWithNetWork?.author;
        const statistics = awemeInfoWithNetWork?.statistics;
        const video = awemeInfoWithNetWork?.video;
        data.nickname = String(authorInfo?.nickname ?? "");
        data.uid = String(authorInfo?.uid ?? "");
        data.desc = String(awemeInfoWithNetWork.desc ?? "");
        data.originDesc = data.desc.replace(/ #(.+) /g, "").replace(/#(.+)/g, "");
        data.width = typeof video?.width === "number" ? video?.width : 0;
        data.height = typeof video?.height === "number" ? video?.height : 0;
        data.musicAlbum = awemeInfoWithNetWork?.music?.album;
        data.musicAuthor = awemeInfoWithNetWork?.music?.author;
        data.musicDuration = awemeInfoWithNetWork?.music?.duration ?? 0;
        data.musicTitle = awemeInfoWithNetWork?.music?.title;
        data.collectCount = statistics?.collect_count ?? 0;
        data.commentCount = statistics?.comment_count ?? 0;
        data.diggCount = statistics?.digg_count ?? 0;
        data.shareCount = statistics?.share_count ?? 0;
        data.duration = video?.duration;
        data.awemeId = awemeInfoWithNetWork.aweme_id;
        data.authorCustomVerify = authorInfo?.custom_verify || "";
        data.authorEnterpriseVerifyReason = authorInfo?.enterprise_verify_reason || "";
        data.isPicture = awemeInfoWithNetWork.aweme_type === 68;
        data.isFollow = Boolean(authorInfo?.follow_status);
        if (typeof awemeInfoWithNetWork.create_time === "number") {
          data.createTime = awemeInfoWithNetWork.create_time;
          if (data.createTime > 0 && data.createTime < 0xe8d4a51000) data.createTime = data.createTime * 1e3;
        }
        data.isAds = [
          () => {
            if (awemeInfoWithNetWork.is_ads) {
              if (showLog) log.success("广告: is_ads is true");
              return true;
            }
          },
          () => {
            if (
              typeof awemeInfoWithNetWork?.raw_ad_data === "string" &&
              utils$1.isNotNull(awemeInfoWithNetWork.raw_ad_data)
            ) {
              if (showLog) log.success("广告: raw_ad_data is not null");
              return true;
            }
          },
          () => {
            if (typeof awemeInfoWithNetWork?.web_raw_data === "string") {
              const web_raw_data = utils$1.toJSON(awemeInfoWithNetWork?.web_raw_data);
              if (typeof web_raw_data?.brand_ad === "string") {
                const is_ad = utils$1.toJSON(web_raw_data.brand_ad)?.is_ad;
                if (is_ad) {
                  if (showLog) log.success("广告: web_raw_data.brand_ad.is_ad is " + is_ad);
                  return true;
                }
              }
            }
          },
        ].some((it) => it());
        if (typeof awemeInfoWithNetWork?.cell_room === "object" && awemeInfoWithNetWork?.cell_room != null) {
          data.isLive = true;
          if (showLog) log.success("直播间: cell_room is not null");
          let rawdata;
          if (typeof awemeInfoWithNetWork.cell_room.rawdata === "string")
            rawdata = utils$1.toJSON(awemeInfoWithNetWork.cell_room.rawdata);
          if (typeof rawdata == "object" && rawdata != null) {
            data.liveStreamRoomId = rawdata?.owner?.web_rid;
            data.liveStreamRoomTitle = rawdata?.title;
            data.liveStreamNickName = rawdata?.owner?.nickname;
            data.liveStreamRoomUserCount = rawdata?.user_count;
            data.liveStreamRoomDynamicSpliceLabel = rawdata?.dynamic_label?.splice_label?.text;
            if (typeof data.liveStreamRoomId !== "string") data.liveStreamRoomId = void 0;
            if (typeof data.liveStreamRoomTitle !== "string") data.liveStreamRoomTitle = void 0;
            if (typeof data.liveStreamNickName !== "string") data.liveStreamNickName = void 0;
            if (typeof data.liveStreamRoomUserCount !== "number") data.liveStreamRoomUserCount = void 0;
            if (typeof data.liveStreamRoomDynamicSpliceLabel !== "string")
              data.liveStreamRoomDynamicSpliceLabel = void 0;
          }
        }
        if (Array.isArray(awemeInfoWithNetWork?.text_extra))
          awemeInfoWithNetWork.text_extra.forEach((item) => {
            const tagName = item?.hashtag_name;
            if (typeof tagName === "string" && tagName.trim() != "") data.textExtra.push(tagName);
          });
        if (Array.isArray(awemeInfoWithNetWork.video_tag))
          awemeInfoWithNetWork.video_tag.forEach((item) => {
            const tagName = item?.tag_name;
            const tagId = item?.tag_id;
            if (typeof tagName === "string" && tagName.trim() != "") data.videoTag.push(tagName);
            if (typeof tagId === "number" || typeof tagId === "string") {
              const tagTdStr = tagId.toString();
              if (tagTdStr.trim() != "" && tagTdStr != "0") data.videoTagId.push(tagTdStr);
            }
          });
        const risk_infos = awemeInfoWithNetWork?.risk_infos;
        if (
          (typeof risk_infos?.content === "string" && risk_infos?.content.trim() === "") ||
          typeof risk_infos?.content !== "string"
        )
          data.riskInfoContent = void 0;
        else data.riskInfoContent = risk_infos?.content;
        const series_info = awemeInfoWithNetWork?.series_info;
        if (typeof series_info === "object" && series_info != null) {
          if (typeof series_info?.series_name === "string") data.seriesInfoName = series_info?.series_name;
          const series_content_types = series_info?.series_content_types;
          if (Array.isArray(series_content_types))
            series_content_types.forEach((it) => {
              const __seriesInfoName = it.name;
              data.seriesInfoContentTypes.push(__seriesInfoName);
            });
          if (data.seriesInfoName != null && series_content_types != null) data.isSeriesInfo = true;
        }
        const mixInfo = awemeInfoWithNetWork?.mix_info;
        if (typeof mixInfo === "object" && utils$1.isNotNull(mixInfo)) {
          data.mixInfoName = mixInfo?.mix_name;
          data.mixInfoDesc = mixInfo?.desc;
        }
        const parseVideoBitRateList = (bitRateList, cover) => {
          let data = [];
          if (!Array.isArray(bitRateList)) return data;
          bitRateList.forEach((item) => {
            let url = "";
            const backUrl = [];
            const url_list = item?.play_addr?.url_list;
            if (
              Array.isArray(url_list) &&
              url_list.length > 0 &&
              typeof url_list[0] === "string" &&
              utils$1.isNotNull(url_list[0])
            )
              url = url_list[0];
            if (
              Array.isArray(url_list) &&
              url_list.length > 0 &&
              typeof url_list[0] === "string" &&
              utils$1.isNotNull(url_list[0])
            )
              backUrl.push(
                ...url_list
                  .map((it) => {
                    if (typeof it !== "string") return;
                    if (it === url) return;
                    return it;
                  })
                  .filter((it) => it != null)
              );
            else backUrl.length = 0;
            const videoBitRateListItem = {
              cover,
              bitRate: item.bit_rate,
              dataSize: item?.play_addr?.data_size ?? 0,
              format: item.format,
              isH265: item.is_h265,
              fps: item.FPS,
              gearName: item.gear_name,
              qualityType: item.quality_type,
              width: item?.play_addr?.width,
              height: item?.play_addr?.height,
              url,
              backUrl,
            };
            data.push(videoBitRateListItem);
          });
          for (let index = 0; index < data.length; index++) {
            const item = data[index];
            for (let index2 = 0; index2 < data.length; index2++) {
              const item2 = data[index2];
              if (item === item2) continue;
              if (item.width === item2.width && item.height === item2.height && item.fps === item2.fps) {
                if (item.dataSize > item2.dataSize) {
                  data.splice(index2, 1);
                  index2--;
                  if (index > index2) index--;
                }
              }
            }
          }
          data = data.map((item) => {
            if (item.url.startsWith("http:")) item.url = item.url.replace("http:", "");
            return item;
          });
          utils$1.sortListByProperty(data, (it) => it.width);
          return data;
        };
        if (data.isPicture) {
          data.duration = void 0;
          const images = awemeInfoWithNetWork?.images;
          if (Array.isArray(images))
            data.pictureList = images.map((it) => {
              let url;
              if (Array.isArray(it.url_list) && it.url_list.length) url = it.url_list[0];
              else if (Array.isArray(it.download_url_list) && it.download_url_list.length)
                url = it.download_url_list[0];
              const coverUrlList = it?.video?.cover?.url_list;
              let cover = url;
              if (
                coverUrlList != null &&
                Array.isArray(coverUrlList) &&
                typeof coverUrlList[0] === "string" &&
                utils$1.isNotNull(coverUrlList[0])
              )
                cover = coverUrlList[0];
              const videoBitRateListData = it?.video?.bit_rate;
              const videoBitRateList = parseVideoBitRateList(videoBitRateListData, cover);
              return {
                width: it.width,
                height: it.height,
                url,
                videoBitRateList,
              };
            });
        }
        const suggestWords = awemeInfoWithNetWork?.["suggest_words"]?.suggest_words;
        if (Array.isArray(suggestWords))
          suggestWords.forEach((item) => {
            let words = item?.words;
            if (Array.isArray(words))
              words.forEach((wordItem) => {
                let word = wordItem?.word;
                if (typeof word === "string" && word.trim() !== "") data.suggestWord.push(word);
              });
          });
        data.suggestWord = [...new Set(data.suggestWord)];
        const authorAccountCertInfoInsStr = authorInfo?.account_cert_info;
        if (typeof authorAccountCertInfoInsStr === "string") {
          const authorAccountCertInfoJSON = utils$1.toJSON(authorAccountCertInfoInsStr);
          if (typeof authorAccountCertInfoJSON.label_text === "string")
            data.authorAccountCertInfo = authorAccountCertInfoJSON.label_text;
        }
        const entertainmentProductInfo = awemeInfoWithNetWork?.entertainment_product_info;
        if (typeof entertainmentProductInfo === "object" && entertainmentProductInfo != null) {
          if (typeof entertainmentProductInfo.product_id === "number")
            data.productId = entertainmentProductInfo.product_id.toString();
          else if (typeof entertainmentProductInfo.product_id_str === "string")
            data.productId = entertainmentProductInfo.product_id_str;
          if (typeof entertainmentProductInfo.title === "string") data.productTitle = entertainmentProductInfo.title;
          if (
            typeof entertainmentProductInfo?.buy_schema === "string" ||
            typeof entertainmentProductInfo?.buy_panel_schema === "string"
          )
            data.isProduct = true;
        }
        let cover = "";
        const coverUrlList = awemeInfoWithNetWork?.video?.cover?.url_list;
        if (typeof cover !== "string" || utils$1.isNull(cover)) {
          if (Array.isArray(coverUrlList) && typeof coverUrlList[0] === "string" && utils$1.isNotNull(coverUrlList[0]))
            cover = coverUrlList[0];
        }
        const videoBitRateListData = awemeInfoWithNetWork?.video?.bit_rate;
        if (Array.isArray(videoBitRateListData))
          data.videoBitRateList = parseVideoBitRateList(videoBitRateListData, cover);
        const musicPlayData = awemeInfoWithNetWork?.music?.play_url;
        data.musicUrl = musicPlayData?.uri;
        if (Array.isArray(musicPlayData?.url_list))
          musicPlayData.url_list.forEach((it) => {
            if (it === data.musicUrl) return;
            data.musicBackUrlList.push(it);
          });
      } else if (from === "dom") {
        const awemeInfoWithDOM = awemeInfo;
        const authorInfo = awemeInfoWithDOM.authorInfo;
        const video = awemeInfoWithDOM?.video;
        data.nickname = String(authorInfo?.nickname ?? "");
        data.uid = String(authorInfo?.uid ?? "");
        data.desc = String(awemeInfoWithDOM.desc ?? "");
        data.originDesc = data.desc.replace(/ #(.+) /g, "").replace(/#(.+)/g, "");
        data.width = typeof video?.width === "number" ? video?.width : 0;
        data.height = typeof video?.height === "number" ? video?.height : 0;
        data.musicAlbum = awemeInfoWithDOM?.music?.album;
        data.musicAuthor = awemeInfoWithDOM?.music?.author;
        data.musicDuration = awemeInfoWithDOM?.music?.duration ?? 0;
        data.musicTitle = awemeInfoWithDOM?.music?.title;
        data.collectCount = awemeInfoWithDOM.stats.collectCount;
        data.commentCount = awemeInfoWithDOM.stats.commentCount;
        data.diggCount = awemeInfoWithDOM.stats.diggCount;
        data.shareCount = awemeInfoWithDOM.stats.shareCount;
        data.duration = video.duration;
        data.awemeId = awemeInfoWithDOM.awemeId;
        data.authorCustomVerify = authorInfo?.customVerify || "";
        data.authorEnterpriseVerifyReason = authorInfo?.enterpriseVerifyReason || "";
        data.isPicture = awemeInfoWithDOM.awemeType === 68;
        data.isFollow = Boolean(authorInfo?.followStatus);
        if (typeof awemeInfoWithDOM.createTime === "number") {
          data.createTime = awemeInfoWithDOM.createTime;
          if (data.createTime > 0 && data.createTime < 0xe8d4a51000) data.createTime = data.createTime * 1e3;
        }
        data.isAds = [
          () => {
            if (awemeInfoWithDOM.isAds) {
              if (showLog) log.success("广告: isAds is true");
              return true;
            }
          },
          () => {
            if (typeof awemeInfoWithDOM?.rawAdData === "string" && utils$1.isNotNull(awemeInfoWithDOM.rawAdData)) {
              if (showLog) log.success("广告: rawAdData is not null");
              return true;
            }
          },
          () => {
            if (awemeInfoWithDOM?.webRawData) {
              if (awemeInfoWithDOM.webRawData?.brandAd?.is_ad) {
                if (showLog) log.success("广告: webRawData.brandAd.is_ad is 1");
                return true;
              }
              if (awemeInfoWithDOM?.webRawData?.insertInfo?.is_ad) {
                if (showLog) log.success("广告: webRawData.insertInfo.is_ad is true");
                return true;
              }
            }
          },
        ].some((it) => it());
        if (typeof awemeInfoWithDOM?.cellRoom === "object" && awemeInfoWithDOM?.cellRoom != null) {
          data.isLive = true;
          if (showLog) log.success("直播间: cellRoom is not null");
          let rawdata = awemeInfoWithDOM.cellRoom?.rawdata;
          if (typeof rawdata == "object" && rawdata != null) {
            data.liveStreamRoomId = rawdata?.owner?.web_rid;
            data.liveStreamRoomTitle = rawdata?.title;
            data.liveStreamNickName = rawdata?.owner?.nickname;
            data.liveStreamRoomUserCount = rawdata?.user_count;
            data.liveStreamRoomDynamicSpliceLabel = rawdata?.dynamic_label?.splice_label?.text;
            if (typeof data.liveStreamRoomId !== "string") data.liveStreamRoomId = void 0;
            if (typeof data.liveStreamRoomTitle !== "string") data.liveStreamRoomTitle = void 0;
            if (typeof data.liveStreamNickName !== "string") data.liveStreamNickName = void 0;
            if (typeof data.liveStreamRoomUserCount !== "number") data.liveStreamRoomUserCount = void 0;
            if (typeof data.liveStreamRoomDynamicSpliceLabel !== "string")
              data.liveStreamRoomDynamicSpliceLabel = void 0;
          }
        }
        if (Array.isArray(awemeInfoWithDOM.textExtra))
          awemeInfoWithDOM.textExtra.forEach((item) => {
            const tagName = item?.hashtagName;
            if (typeof tagName === "string" && tagName.trim() != "") data.textExtra.push(tagName);
          });
        if (Array.isArray(awemeInfoWithDOM.videoTag))
          awemeInfoWithDOM.videoTag.forEach((item) => {
            const tagName = item?.tagName;
            const tagId = item?.tagId;
            if (typeof tagName === "string" && tagName.trim() != "") data.videoTag.push(tagName);
            if (typeof tagId === "number" || typeof tagId === "string") {
              const tagTdStr = tagId.toString();
              if (tagTdStr.trim() != "" && tagTdStr != "0") data.videoTagId.push(tagTdStr);
            }
          });
        const riskInfos = awemeInfoWithDOM?.riskInfos;
        if (
          (typeof riskInfos?.content === "string" && riskInfos?.content.trim() === "") ||
          typeof riskInfos?.content !== "string"
        )
          data.riskInfoContent = void 0;
        else data.riskInfoContent = riskInfos?.content;
        let seriesInfo = awemeInfoWithDOM?.seriesInfo;
        if (typeof seriesInfo === "object" && seriesInfo != null) {
          if (typeof seriesInfo?.seriesName === "string") data.seriesInfoName = seriesInfo?.seriesName;
          const seriesContentTypes = seriesInfo?.seriesContentTypes;
          if (Array.isArray(seriesContentTypes))
            seriesContentTypes.forEach((it) => {
              const __seriesInfoName = it.name;
              data.seriesInfoContentTypes.push(__seriesInfoName);
            });
          if (data.seriesInfoName != null && seriesContentTypes != null) data.isSeriesInfo = true;
        }
        let mixInfo = awemeInfoWithDOM?.mixInfo;
        if (typeof mixInfo === "object" && utils$1.isNotNull(mixInfo)) {
          data.mixInfoName = mixInfo?.mixName;
          data.mixInfoDesc = mixInfo?.desc;
        }
        const parseVideoBitRateList = (bitRateList, cover) => {
          let data = [];
          if (!Array.isArray(bitRateList)) return data;
          bitRateList.forEach((item) => {
            const url = item.playApi;
            const backUrl = [];
            const url_list = item?.playAddr;
            if (
              Array.isArray(item) &&
              url_list.length > 0 &&
              typeof url_list[0] === "string" &&
              utils$1.isNotNull(url_list[0])
            )
              backUrl.push(
                ...url_list
                  .map((it) => {
                    if (typeof it.src !== "string") return;
                    if (it.src === url) return;
                    return it.src;
                  })
                  .filter((it) => it != null)
              );
            else backUrl.length = 0;
            const videoBitRateListItem = {
              cover,
              bitRate: item.bitRate,
              dataSize: item.dataSize ?? 0,
              format: item.format,
              isH265: item.isH265,
              fps: item.fps,
              gearName: item.gearName,
              qualityType: item.qualityType,
              width: item.width,
              height: item.height,
              url,
              backUrl,
            };
            data.push(videoBitRateListItem);
          });
          for (let index = 0; index < data.length; index++) {
            const item = data[index];
            for (let index2 = 0; index2 < data.length; index2++) {
              const item2 = data[index2];
              if (item === item2) continue;
              if (item.width === item2.width && item.height === item2.height && item.fps === item2.fps) {
                if (item.dataSize > item2.dataSize) {
                  data.splice(index2, 1);
                  index2--;
                  if (index > index2) index--;
                }
              }
            }
          }
          data = data.map((item) => {
            if (item.url.startsWith("http:")) item.url = item.url.replace("http:", "");
            return item;
          });
          utils$1.sortListByProperty(data, (it) => it.width);
          return data;
        };
        if (data.isPicture) {
          data.duration = void 0;
          const images = awemeInfoWithDOM?.images;
          if (Array.isArray(images))
            data.pictureList = images.map((it) => {
              let url;
              if (Array.isArray(it.urlList) && it.urlList.length) url = it.urlList[0];
              else if (Array.isArray(it.downloadUrlList) && it.downloadUrlList.length) url = it.downloadUrlList[0];
              const coverUrlList = it?.video?.coverUrlList;
              let cover = url;
              if (
                coverUrlList != null &&
                Array.isArray(coverUrlList) &&
                typeof coverUrlList[0] === "string" &&
                utils$1.isNotNull(coverUrlList[0])
              )
                cover = coverUrlList[0];
              const videoBitRateListData = it?.video?.bitRateList;
              const videoBitRateList = parseVideoBitRateList(videoBitRateListData, cover);
              return {
                width: it.width,
                height: it.height,
                url,
                videoBitRateList,
              };
            });
        }
        let suggestWords = awemeInfoWithDOM?.suggestWords;
        if (Array.isArray(suggestWords))
          suggestWords.forEach((item) => {
            let words = item?.words;
            if (Array.isArray(words))
              words.forEach((wordItem) => {
                let word = wordItem?.word;
                if (typeof word === "string" && word.trim() !== "") data.suggestWord.push(word);
              });
          });
        data.suggestWord = [...new Set(data.suggestWord)];
        if (typeof authorInfo?.accountCertInfo?.labelText === "string")
          data.authorAccountCertInfo = authorInfo?.accountCertInfo?.labelText;
        const entertainmentProductInfo = awemeInfoWithDOM?.entertainmentProductInfo;
        if (typeof entertainmentProductInfo === "object" && entertainmentProductInfo != null) {
          if (typeof entertainmentProductInfo.product_id === "number")
            data.productId = entertainmentProductInfo.product_id.toString();
          else if (typeof entertainmentProductInfo.product_id_str === "string")
            data.productId = entertainmentProductInfo.product_id_str;
          if (typeof entertainmentProductInfo.title === "string") data.productTitle = entertainmentProductInfo.title;
          if (
            typeof entertainmentProductInfo?.buy_schema === "string" ||
            typeof entertainmentProductInfo?.buy_panel_schema === "string"
          )
            data.isProduct = true;
        }
        let cover = "";
        const coverUrlList = awemeInfoWithDOM?.video?.coverUrlList;
        if (typeof cover !== "string" || utils$1.isNull(cover)) {
          if (Array.isArray(coverUrlList) && typeof coverUrlList[0] === "string" && utils$1.isNotNull(coverUrlList[0]))
            cover = coverUrlList[0];
        }
        const videoBitRateListData = awemeInfoWithDOM?.video?.bitRateList;
        if (Array.isArray(videoBitRateListData))
          data.videoBitRateList = parseVideoBitRateList(videoBitRateListData, cover);
        const musicPlayData = awemeInfoWithDOM?.music?.playUrl;
        data.musicUrl = musicPlayData?.uri;
        if (Array.isArray(musicPlayData?.urlList))
          musicPlayData.urlList.forEach((it) => {
            if (it === data.musicUrl) return;
            data.musicBackUrlList.push(it);
          });
      } else throw new Error("from参数错误");
      return data;
    }
    async checkFilterWithRule(config, ruleDynamicOption) {
      if (config.videoInfoValue == null) return false;
      if (config.ruleValue == null) return false;
      if (Boolean(ruleDynamicOption.isFunctionHandler) && typeof config.ruleValue === "string") {
        const data = {
          ruleKey: config.ruleKey,
          transformAwemeInfo: config.transformAwemeInfo,
          awemeInfo: config.awemeInfo,
        };
        let handlerFunction;
        if (this.$data.handlerFunctionMap.has(ruleDynamicOption.ruleValue))
          handlerFunction = this.$data.handlerFunctionMap.get(ruleDynamicOption.ruleValue);
        else {
          handlerFunction = utils$1.createFunction("data", ruleDynamicOption.ruleValue, true).bind({
            utils: utils$1,
            DOMUtils: _whitesev_domutils.default,
            httpx,
            Qmsg: qmsg.default,
            pops: __pops__,
            log,
            window,
            unsafeWindow: _unsafeWindow,
          });
          this.$data.handlerFunctionMap.set(ruleDynamicOption.ruleValue, handlerFunction);
        }
        const handlerResult = await handlerFunction(data);
        if (typeof handlerResult !== "boolean") {
          log.error(config, ruleDynamicOption);
          throw new TypeError("视频过滤器规则: 函数返回值类型必须为boolean类型");
        }
        return handlerResult;
      }
      if (typeof config.videoInfoValue === "string") {
        if (config.videoInfoValue.match(config.ruleValue)) return true;
      } else if (typeof config.videoInfoValue === "object") {
        if (Array.isArray(config.videoInfoValue)) {
          if (
            config.videoInfoValue.find((awemeInfoDictValue) => {
              if (typeof awemeInfoDictValue === "string" && config.ruleValue != null)
                return Boolean(awemeInfoDictValue.match(config.ruleValue));
              else return false;
            })
          )
            return true;
        }
      } else if (typeof config.videoInfoValue === "number") {
        if (typeof config.ruleValue === "string") {
          const ruleValue = config.ruleValue.trim();
          const compareNumberMatch = ruleValue.match(/(\d+)/);
          if (!compareNumberMatch) {
            log.warn("过滤器-解析比较大小的数字失败: ", config);
            return false;
          }
          const compareNumber = Number(compareNumberMatch[1]);
          if (ruleValue.startsWith(">")) {
            if (ruleValue.startsWith(">=")) {
              if (config.videoInfoValue >= compareNumber) return true;
            } else if (config.videoInfoValue > compareNumber) return true;
          } else if (ruleValue.startsWith("<")) {
            if (ruleValue.startsWith("<=")) {
              if (config.videoInfoValue <= compareNumber) return true;
            } else if (config.videoInfoValue < compareNumber) return true;
          } else if (ruleValue.startsWith("=")) {
            if (config.videoInfoValue === compareNumber) return true;
          } else {
            log.warn("视频过滤器-未经允许的比较符号: ", config);
            return false;
          }
        }
      } else if (typeof config.videoInfoValue === "boolean") {
        if (typeof config.ruleValue === "string") {
          const trimRuleValue = config.ruleValue.trim();
          return config.videoInfoValue.toString() === trimRuleValue;
        }
      }
      return false;
    }
    async checkAwemeInfoIsFilter(rules, awemeInfo, from, isQueryAllMatchedFilterRules) {
      const transformAwemeInfo = this.parseAwemeInfoDictData(awemeInfo, from, false);
      let flag = false;
      let matchedFilterOption = null;
      const matchedFilterOptionList = [];
      const notMatchedFilterRule = [];
      outerLoop: for (let index = 0; index < rules.length; index++) {
        const filterRule = rules[index];
        const ruleNameList = Array.isArray(filterRule.data.ruleName)
          ? filterRule.data.ruleName
          : [filterRule.data.ruleName];
        for (let ruleNameIndex = 0; ruleNameIndex < ruleNameList.length; ruleNameIndex++) {
          const ruleName = ruleNameList[ruleNameIndex];
          if (!Reflect.has(transformAwemeInfo, ruleName)) continue;
          const tagKey = ruleName;
          const config = {
            videoInfoKey: tagKey,
            videoInfoValue: transformAwemeInfo[tagKey],
            ruleKey: filterRule.data.ruleName,
            ruleValue: filterRule.data.ruleValue,
            awemeInfo,
            transformAwemeInfo,
            rule: filterRule,
          };
          flag = await this.checkFilterWithRule(config, filterRule.data);
          if (flag) {
            if (Array.isArray(filterRule.dynamicData) && filterRule.dynamicData.length) {
              const dynamicConfigList = [];
              for (let dynamicIndex = 0; dynamicIndex < filterRule.dynamicData.length; dynamicIndex++) {
                const dynamicOption = filterRule.dynamicData[dynamicIndex];
                const dynamicTagKey = dynamicOption.ruleName;
                const dynamicConfig = {
                  videoInfoKey: dynamicTagKey,
                  videoInfoValue: transformAwemeInfo[dynamicTagKey],
                  ruleKey: dynamicOption.ruleName,
                  ruleValue: dynamicOption.ruleValue,
                  awemeInfo,
                  transformAwemeInfo,
                  rule: filterRule,
                };
                dynamicConfigList.push(dynamicConfig);
                const dynamicCheckFlag = await this.checkFilterWithRule(dynamicConfig, dynamicOption);
                flag = flag && dynamicCheckFlag;
                if (!flag) break;
              }
              if (flag)
                log.success(`视频过滤器-多组 ==> ${filterRule.name}`, {
                  transformAwemeInfo,
                  config,
                  awemeInfo,
                  filterRule,
                  dynamicConfigList,
                });
            } else
              log.success(`视频过滤器 ==> ${filterRule.name}`, {
                transformAwemeInfo,
                config,
                awemeInfo,
                filterRule,
              });
          }
          if (flag) {
            if (isQueryAllMatchedFilterRules) matchedFilterOptionList.push(filterRule);
            else {
              matchedFilterOption = filterRule;
              break outerLoop;
            }
          } else if (isQueryAllMatchedFilterRules) notMatchedFilterRule.push(filterRule);
        }
      }
      return {
        isFilter: flag,
        matchedFilterRule: isQueryAllMatchedFilterRules ? matchedFilterOptionList : matchedFilterOption,
        notMatchedFilterRule: isQueryAllMatchedFilterRules ? notMatchedFilterRule : null,
        transformAwemeInfo,
        awemeInfo,
      };
    }
    async sendDislikeVideo(rule, awemeInfo) {}
    removeAweme(...args) {
      if (args.length === 1) {
        const $video = args[0];
        if ($video != null && $video instanceof HTMLElement) _whitesev_domutils.default.remove($video);
      } else if (args.length === 2) {
        const videoList = args[0];
        const deleteIndex = args[1];
        if (typeof deleteIndex === "number") {
          const item = videoList[deleteIndex];
          if (item != null && item instanceof Element) _whitesev_domutils.default.remove(item);
          videoList.splice(deleteIndex, 1);
        }
      }
    }
  };
  var DouYinVideoFilter = {
    $key: { ENABLE_KEY: "shieldVideo-exec-network-enable" },
    $data: {
      enable: void 0,
      onlyShowFilteredVideo: void 0,
      isFilterAwemeInfoListWithOnlyShowFilteredVideo: new _whitesev_utils.default.Dictionary(),
      networkAwemeInfoMap: new _whitesev_utils.default.Dictionary(),
      addParseButton: void 0,
      __videoFilterRuleStorage: null,
      get videoFilterRuleStorage() {
        if (this.__videoFilterRuleStorage == null)
          this.__videoFilterRuleStorage = new RuleStorage({ STORAGE_API_KEY: "dy-video-filter-rule" });
        return this.__videoFilterRuleStorage;
      },
      videoFilterRules: [],
    },
    init() {
      if (DouYinRouter.isLive()) {
        Panel.deleteExecMenuOnce(this.$key.ENABLE_KEY);
        if (this.$data.enable != null) this.$data.enable.destory();
        return;
      }
      if (this.$data.addParseButton == null)
        this.$data.addParseButton = Panel.getDynamicValue("shieldVideo-add-parseVideoInfoButton");
      if (this.$data.enable == null) this.$data.enable = Panel.getDynamicValue(this.$key.ENABLE_KEY);
      if (this.$data.onlyShowFilteredVideo == null)
        this.$data.onlyShowFilteredVideo = Panel.getDynamicValue("shieldVideo-only-show-filtered-video");
      this.execFilter();
      domUtils.onReady(() => {
        Panel.execMenuOnce("shieldVideo-add-parseVideoInfoButton", () => {
          return this.addParseButton();
        });
      });
    },
    getFilterRules(scopeName, useEnableRule = true) {
      if (!this.$data.enable) return [];
      const videoFilterRules = this.$data.videoFilterRuleStorage.getAllRule();
      if (!videoFilterRules.length) return [];
      videoFilterRules.sort((a, b) => {
        if (a.data.isFunctionHandler && !b.data.isFunctionHandler) return 1;
        if (!a.data.isFunctionHandler && b.data.isFunctionHandler) return -1;
        return 0;
      });
      if (typeof scopeName === "string") {
        const scopeNameList = Array.isArray(scopeName) ? scopeName : [scopeName];
        return videoFilterRules.filter((it) => {
          if (typeof useEnableRule === "boolean" && useEnableRule) {
            if (!it.enable) return false;
          }
          return (
            it.data.scope.includes("all") || scopeNameList.findIndex((item) => it.data.scope.includes(item)) !== -1
          );
        });
      } else
        return videoFilterRules.filter((it) => {
          if (typeof useEnableRule === "boolean" && useEnableRule) {
            if (!it.enable) return false;
          }
          return true;
        });
    },
    execFilter() {
      Panel.execMenuOnce(this.$key.ENABLE_KEY, async () => {
        log.info(`执行视频过滤器`);
        const filterBase = new DouYinVideoFilterBase();
        const checkFilterCallBack = (awemeFilterInfoResult) => {
          if (this.$data.onlyShowFilteredVideo.value) {
            awemeFilterInfoResult.isFilter = !awemeFilterInfoResult.isFilter;
            if (
              typeof awemeFilterInfoResult.transformAwemeInfo.awemeId === "string" &&
              awemeFilterInfoResult.matchedFilterRule
            ) {
              const filterOptionList =
                this.$data.isFilterAwemeInfoListWithOnlyShowFilteredVideo.get(
                  awemeFilterInfoResult.transformAwemeInfo.awemeId
                ) || [];
              filterOptionList.push(awemeFilterInfoResult.matchedFilterRule);
              this.$data.isFilterAwemeInfoListWithOnlyShowFilteredVideo.set(
                awemeFilterInfoResult.transformAwemeInfo.awemeId,
                filterOptionList
              );
            }
          }
          if (typeof awemeFilterInfoResult.transformAwemeInfo.awemeId === "string") {
            this.$data.networkAwemeInfoMap.set(awemeFilterInfoResult.transformAwemeInfo.awemeId, {
              awemeInfo: awemeFilterInfoResult.awemeInfo,
              transformAwemeInfo: awemeFilterInfoResult.transformAwemeInfo,
              index: performance.now(),
            });
            const MAX_LENGTH = window.innerWidth > 768 ? 500 : 250;
            if (this.$data.addParseButton.value && this.$data.networkAwemeInfoMap.length > MAX_LENGTH)
              this.$data.networkAwemeInfoMap
                .values()
                .sort((a, b) => a.index - b.index)
                .splice(0, 1);
          }
        };
        const xhr_hook_callback_1 = (scopeName, request) => {
          request.response = async (response) => {
            const filterRules = this.getFilterRules(scopeName);
            if (!filterRules.length) return;
            const data = utils$1.toJSON(response.responseText);
            const aweme_list = data.aweme_list;
            if (Array.isArray(aweme_list)) {
              const filterInfo = {
                filter: 0,
                count: aweme_list.length,
              };
              for (let index = 0; index < aweme_list.length; index++) {
                const awemeInfo = aweme_list[index] || {};
                const filterResult = await filterBase.checkAwemeInfoIsFilter(filterRules, awemeInfo, "network");
                checkFilterCallBack(filterResult);
                if (filterResult.isFilter) {
                  filterInfo.filter++;
                  filterBase.sendDislikeVideo(filterResult.matchedFilterRule, awemeInfo);
                  filterBase.removeAweme(aweme_list, index--);
                }
              }
              if (filterInfo.filter)
                log.info(
                  `xhr_hook_callback_1 ${scopeName}: 本次请求共计${filterInfo.count}个视频，成功过滤${filterInfo.filter}个`
                );
              response.responseText = JSON.stringify(data);
            }
          };
        };
        const xhr_hook_callback_2 = (scopeName, request) => {
          request.response = async (response) => {
            const filterRules = this.getFilterRules(scopeName);
            if (!filterRules.length) return;
            const data = utils$1.toJSON(response.responseText);
            const aweme_list = data.data;
            if (Array.isArray(aweme_list)) {
              const filterInfo = {
                filter: 0,
                count: aweme_list.length,
              };
              for (let index = 0; index < aweme_list.length; index++) {
                const awemeItem = aweme_list[index];
                const awemeInfo = awemeItem["aweme"] || {};
                if (typeof awemeItem?.["cell_room"] === "object" && awemeItem?.["cell_room"] != null)
                  awemeInfo["cell_room"] = awemeItem?.["cell_room"];
                const filterResult = await filterBase.checkAwemeInfoIsFilter(filterRules, awemeInfo, "network");
                checkFilterCallBack(filterResult);
                if (filterResult.isFilter) {
                  filterInfo.filter++;
                  filterBase.sendDislikeVideo(filterResult.matchedFilterRule, awemeInfo);
                  filterBase.removeAweme(aweme_list, index--);
                }
              }
              if (filterInfo.filter)
                log.info(
                  `xhr_hook_callback_2 ${scopeName}: 本次请求共计${filterInfo.count}个视频，成功过滤${filterInfo.filter}个`
                );
              response.responseText = JSON.stringify(data);
            }
          };
        };
        const xhr_hook_callback_3 = (scopeName, request) => {
          request.response = async (response) => {
            const filterRules = this.getFilterRules(scopeName);
            if (!filterRules.length) return;
            const data = utils$1.toJSON(response.responseText);
            const cards = data["cards"];
            if (Array.isArray(cards)) {
              const filterInfo = {
                filter: 0,
                count: cards.length,
              };
              for (let index = 0; index < cards.length; index++) {
                const awemeItem = cards[index];
                const awemeInfo = utils$1.toJSON(awemeItem?.["aweme"] || "{}");
                const filterResult = await filterBase.checkAwemeInfoIsFilter(filterRules, awemeInfo, "network");
                checkFilterCallBack(filterResult);
                if (filterResult.isFilter) {
                  filterInfo.filter++;
                  filterBase.sendDislikeVideo(filterResult.matchedFilterRule, awemeInfo);
                  filterBase.removeAweme(cards, index--);
                }
              }
              if (filterInfo.filter)
                log.info(
                  `xhr_hook_callback_3 ${scopeName}: 本次请求共计${filterInfo.count}个视频，成功过滤${filterInfo.filter}个`
                );
              response.responseText = JSON.stringify(data);
            }
          };
        };
        const xhr_hook_callback_4 = (scopeName, request) => {
          request.response = async (response) => {
            const filterRules = this.getFilterRules(scopeName);
            if (!filterRules.length) return;
            const data = utils$1.toJSON(response.responseText);
            const aweme_list = data["data"];
            if (Array.isArray(aweme_list)) {
              const filterInfo = {
                filter: 0,
                count: aweme_list.length,
              };
              for (let index = 0; index < aweme_list.length; index++) {
                const awemeItem = aweme_list[index];
                const awemeInfo = awemeItem["aweme_info"] || {};
                const awemeMixInfo = awemeItem?.["aweme_mix_info"];
                if (awemeInfo == null && typeof awemeMixInfo && awemeMixInfo != null) {
                  const awemeMixInfoItems = awemeMixInfo?.["mix_items"];
                  if (Array.isArray(awemeMixInfoItems)) {
                    for (let mixIndex = 0; mixIndex < awemeMixInfoItems.length; mixIndex++) {
                      const mixItem = awemeMixInfoItems[mixIndex];
                      const filterResult = await filterBase.checkAwemeInfoIsFilter(filterRules, mixItem, "network");
                      checkFilterCallBack(filterResult);
                      if (filterResult.isFilter) {
                        filterInfo.filter++;
                        filterBase.sendDislikeVideo(filterResult.matchedFilterRule, mixItem);
                        filterBase.removeAweme(awemeMixInfoItems, mixIndex--);
                      }
                    }
                    if (awemeMixInfoItems.length === 0) filterBase.removeAweme(aweme_list, index--);
                  }
                } else {
                  const filterResult = await filterBase.checkAwemeInfoIsFilter(filterRules, awemeInfo, "network");
                  checkFilterCallBack(filterResult);
                  if (filterResult.isFilter) {
                    filterInfo.filter++;
                    filterBase.sendDislikeVideo(filterResult.matchedFilterRule, awemeInfo);
                    filterBase.removeAweme(aweme_list, index--);
                  }
                }
              }
              if (filterInfo.filter)
                log.info(
                  `xhr_hook_callback_4 ${scopeName}: 本次请求共计${filterInfo.count}个视频，成功过滤${filterInfo.filter}个`
                );
              response.responseText = JSON.stringify(data);
            }
          };
        };
        const xhr_hook_callback_5 = (scopeName, request) => {
          request.response = async (response) => {
            const filterRules = this.getFilterRules(scopeName);
            if (!filterRules.length) return;
            const data = utils$1.toJSON(response.responseText);
            const awemeInfo = data["aweme_detail"];
            if (typeof awemeInfo === "object" && awemeInfo != null) {
              const filterResult = await filterBase.checkAwemeInfoIsFilter(filterRules, awemeInfo, "network");
              checkFilterCallBack(filterResult);
              if (filterResult.isFilter) filterBase.sendDislikeVideo(filterResult.matchedFilterRule, awemeInfo);
              response.responseText = JSON.stringify(data);
            }
          };
        };
        DouYinNetWorkHook.ajaxHooker.hook((request) => {
          const url = CommonUtil.fixUrl(request.url);
          const urlInst = new URL(url);
          if (urlInst.pathname.startsWith("/aweme/v1/web/tab/feed")) xhr_hook_callback_1("xhr-tab", request);
          else if (urlInst.pathname.startsWith("/aweme/v1/web/aweme/post/"))
            xhr_hook_callback_1("xhr-userHome", request);
          else if (urlInst.pathname.startsWith("/aweme/v1/web/mix/aweme/")) xhr_hook_callback_1("xhr-mix", request);
          else if (urlInst.pathname.startsWith("/aweme/v1/web/aweme/related/"))
            xhr_hook_callback_1("xhr-related", request);
          else if (urlInst.pathname.startsWith("/aweme/v1/web/follow/feed")) xhr_hook_callback_2("xhr-follow", request);
          else if (urlInst.pathname.startsWith("/aweme/v1/web/familiar/feed"))
            xhr_hook_callback_2("xhr-familiar", request);
          else if (urlInst.pathname.startsWith("/aweme/v1/web/module/feed")) xhr_hook_callback_3("xhr-module", request);
          else if (urlInst.pathname.startsWith("/aweme/v2/web/module/feed")) xhr_hook_callback_1("xhr-module", request);
          else if (
            urlInst.pathname.startsWith("/aweme/v1/web/general/search/single/") ||
            urlInst.pathname.startsWith("/aweme/v1/web/search/item/")
          )
            xhr_hook_callback_4("xhr-search", request);
          else if (urlInst.pathname.startsWith("/aweme/v1/web/aweme/detail/"))
            xhr_hook_callback_5("xhr-video", request);
        });
      });
    },
    addParseButton() {
      const filterBase = new DouYinVideoFilterBase();
      const onClick = async ($container) => {
        const reactFiber = utils$1.getReactInstance($container)?.reactFiber;
        const awemeInfo =
          reactFiber?.return?.memoizedProps?.awemeInfo ||
          reactFiber?.return?.return?.memoizedProps?.awemeInfo ||
          reactFiber?.return?.memoizedProps?.originData;
        if (awemeInfo == null) {
          qmsg.default.error("未获取到awemeInfo信息");
          return;
        }
        if (typeof awemeInfo !== "object") {
          qmsg.default.error("获取到的awemeInfo信息不是对象");
          return;
        }
        let transformAwemeInfo;
        let isFromNetWork = false;
        log.info("DOM上的的awemeInfo: ", awemeInfo);
        const transformAwemeInfoWithDOM = filterBase.parseAwemeInfoDictData(awemeInfo, "dom", false);
        log.info("DOM上解析出的transformAwemeInfo: ", transformAwemeInfoWithDOM);
        if (
          typeof transformAwemeInfoWithDOM.awemeId === "string" &&
          DouYinVideoFilter.$data.networkAwemeInfoMap.has(transformAwemeInfoWithDOM.awemeId)
        ) {
          isFromNetWork = true;
          const awemeInfoMapData = DouYinVideoFilter.$data.networkAwemeInfoMap.get(transformAwemeInfoWithDOM.awemeId);
          transformAwemeInfo = awemeInfoMapData.transformAwemeInfo;
          log.info(`网络请求的awemeInfo: `, awemeInfoMapData.awemeInfo);
          log.info(`网络请求解析出的transformAwemeInfo: `, awemeInfoMapData.transformAwemeInfo);
        } else transformAwemeInfo = transformAwemeInfoWithDOM;
        let targetFilterOption = [];
        let isHasMatchedRules = false;
        if (
          this.$data.onlyShowFilteredVideo.value &&
          this.$data.isFilterAwemeInfoListWithOnlyShowFilteredVideo.has(transformAwemeInfo.awemeId)
        ) {
          isHasMatchedRules = true;
          const matchedFilterOption = this.$data.isFilterAwemeInfoListWithOnlyShowFilteredVideo.get(
            transformAwemeInfo.awemeId
          );
          targetFilterOption = targetFilterOption.concat(matchedFilterOption);
        } else {
          const filterRules = this.getFilterRules();
          const filterResult = await filterBase.checkAwemeInfoIsFilter(filterRules, awemeInfo, "dom", true);
          if (filterResult.matchedFilterRule.length) {
            isHasMatchedRules = true;
            targetFilterOption = targetFilterOption.concat(filterResult.matchedFilterRule);
          } else {
            isHasMatchedRules = false;
            targetFilterOption = targetFilterOption.concat(filterResult.notMatchedFilterRule);
          }
        }
        __pops__.confirm({
          title: {
            text: `视频awemeInfo（${isFromNetWork ? "NetWork" : "DOM"}）`,
            position: "center",
          },
          content: {
            text: JSON.stringify(transformAwemeInfo, null, 4).trim(),
            html: false,
          },
          drag: true,
          btn: {
            merge: targetFilterOption.length ? true : false,
            position: targetFilterOption.length ? "space-between" : "flex-end",
            ok: {
              enable: true,
              text: "添加过滤规则",
              callback: () => {
                this.getRuleViewInstance().showEditView(false, this.getTemplateData());
              },
            },
            cancel: {
              enable: true,
              text: "规则管理器",
              callback: () => {
                this.showView();
              },
            },
            other: {
              enable: Boolean(targetFilterOption.length),
              text: `${isHasMatchedRules ? "" : "非"}命中的规则(${targetFilterOption.length})`,
              type: isHasMatchedRules ? "xiaomi-primary" : "violet",
              callback: () => {
                this.getRuleViewInstance().showView((data) => {
                  const find = targetFilterOption.find((it) => {
                    return data.uuid === it.uuid;
                  });
                  return Boolean(find);
                });
              },
            },
          },
          mask: {
            enable: true,
            clickEvent: { toClose: true },
          },
          width: PanelUISize.setting.width,
          height: PanelUISize.setting.height,
          style: `
				.pops-confirm-content p{
					white-space: break-spaces;
				}
			`,
        });
      };
      const createButton = (isDyPlayer) => {
        const $btn = domUtils.createElement(isDyPlayer ? "dy-icon" : "xg-icon", {
          className: "gm-video-filter-parse-btn",
          innerHTML: `
        <div class="xgplayer-icon ${isDyPlayer ? "douyin-player-icon" : ""}">
          <span role="img" class="semi-icon semi-icon-default">
            <svg
              viewBox="0 0 32 32"
              width="1em"
              height="1em"
              style="font-size: 32px"
              xmlns="http://www.w3.org/2000/svg"
              focusable="false"
              fill="none">
              <g>
                <path
                  stroke="null"
                  fill="currentColor"
                  d="m9.78829,8.17117l1.77477,0l0,1.73974l-1.77477,0l0,4.34935a1.77477,1.73974 0 0 1 -1.77477,1.73974a1.77477,1.73974 0 0 1 1.77477,1.73974l0,4.34935l1.77477,0l0,1.73974l-1.77477,0c-0.9495,-0.23486 -1.77477,-0.78288 -1.77477,-1.73974l0,-3.47948a1.77477,1.73974 0 0 0 -1.77477,-1.73974l-0.88739,0l0,-1.73974l0.88739,0a1.77477,1.73974 0 0 0 1.77477,-1.73974l0,-3.47948a1.77477,1.73974 0 0 1 1.77477,-1.73974m12.42342,0a1.77477,1.73974 0 0 1 1.77477,1.73974l0,3.47948a1.77477,1.73974 0 0 0 1.77477,1.73974l0.88739,0l0,1.73974l-0.88739,0a1.77477,1.73974 0 0 0 -1.77477,1.73974l0,3.47948a1.77477,1.73974 0 0 1 -1.77477,1.73974l-1.77477,0l0,-1.73974l1.77477,0l0,-4.34935a1.77477,1.73974 0 0 1 1.77477,-1.73974a1.77477,1.73974 0 0 1 -1.77477,-1.73974l0,-4.34935l-1.77477,0l0,-1.73974l1.77477,0m-6.21171,10.43844a0.88739,0.86987 0 0 1 0.88739,0.86987a0.88739,0.86987 0 0 1 -0.88739,0.86987a0.88739,0.86987 0 0 1 -0.88739,-0.86987a0.88739,0.86987 0 0 1 0.88739,-0.86987m-3.54955,0a0.88739,0.86987 0 0 1 0.88739,0.86987a0.88739,0.86987 0 0 1 -0.88739,0.86987a0.88739,0.86987 0 0 1 -0.88739,-0.86987a0.88739,0.86987 0 0 1 0.88739,-0.86987m7.0991,0a0.88739,0.86987 0 0 1 0.88739,0.86987a0.88739,0.86987 0 0 1 -0.88739,0.86987a0.88739,0.86987 0 0 1 -0.88739,-0.86987a0.88739,0.86987 0 0 1 0.88739,-0.86987z"
                  clip-rule="evenodd"
                  fill-rule="evenodd" />
              </g>
            </svg>
          </span>
        </div>
        <div class="xg-tips">解析信息</div>
				`,
        });
        if (isDyPlayer) {
          $btn.querySelector(".xg-tips").remove();
          const $icon = $btn.querySelector(".xgplayer-icon");
          $btn.style.display = "flex";
          $btn.style.alignItems = "center";
          $icon.style.height = "auto";
          $icon.style.lineHeight = "unset";
        }
        return $btn;
      };
      const lockFn = new utils$1.LockFunction(() => {
        if (DouYinRouter.isLive()) return;
        let enableVideoDonloadBtn = Panel.getValue("dy-video-downloader-addDownloadButton");
        $$(
          `.basePlayerContainer xg-right-grid:not(:has(>${enableVideoDonloadBtn ? ":nth-child(2)" : ":first-child"}[class*='gm-video-filter-parse-btn']))`
        ).forEach(($xgRightGrid) => {
          let $btn = $xgRightGrid.querySelector(".gm-video-filter-parse-btn");
          if (!$btn) {
            $btn = createButton(false);
            domUtils.on($btn, "click", async (event) => {
              domUtils.preventEvent(event);
              const $basePlayerContainer = $xgRightGrid.closest(".basePlayerContainer");
              if (!$basePlayerContainer) {
                qmsg.default.error("获取.basePlayerContainer失败");
                return;
              }
              await onClick($basePlayerContainer);
            });
          }
          if (enableVideoDonloadBtn) {
            const $downloadBtn = $xgRightGrid.querySelector(".gm-video-download-btn");
            domUtils.after($downloadBtn, $btn);
          } else domUtils.prepend($xgRightGrid, $btn);
        });
        $$(
          `.basePlayerContainer .douyin-player-controls-right:not(:has(>${enableVideoDonloadBtn ? ":nth-child(2)" : ":first-child"}[class*='gm-video-filter-parse-btn']))`
        ).forEach(($xgRightGrid) => {
          let $btn = $xgRightGrid.querySelector(".gm-video-filter-parse-btn");
          if (!$btn) {
            $btn = createButton(true);
            domUtils.on($btn, "click", async (event) => {
              domUtils.preventEvent(event);
              const $basePlayerContainer = $xgRightGrid.closest(".basePlayerContainer");
              if (!$basePlayerContainer) {
                qmsg.default.error("获取.basePlayerContainer失败");
                return;
              }
              await onClick($basePlayerContainer);
            });
          }
          if (enableVideoDonloadBtn) {
            const $downloadBtn = $xgRightGrid.querySelector(".gm-video-download-btn");
            domUtils.after($downloadBtn, $btn);
          } else domUtils.prepend($xgRightGrid, $btn);
        });
        [
          ...Array.from($$('[data-e2e="feed-live"] xg-right-grid:not(:has(.gm-video-filter-parse-btn))')),
          ...Array.from(
            $$('[data-e2e="feed-live"] .douyin-player-controls-right:not(:has(.gm-video-filter-parse-btn))')
          ),
        ].forEach(($xgRightGrid) => {
          if (!utils$1.isVisible($xgRightGrid, false)) return;
          const $gmFilterParseBtn = createButton(false);
          domUtils.on($gmFilterParseBtn, "click", async (event) => {
            domUtils.preventEvent(event);
            const $liveContainer = $xgRightGrid.closest('[data-e2e="feed-live"]');
            if (!$liveContainer) {
              qmsg.default.error(`未找到[data-e2e="feed-live"]`);
              return;
            }
            await onClick($liveContainer);
          });
          domUtils.prepend($xgRightGrid, $gmFilterParseBtn);
        });
      });
      const observer = utils$1.mutationObserver(document, {
        config: {
          subtree: true,
          childList: true,
        },
        immediate: true,
        callback: () => {
          lockFn.idleRun();
        },
      });
      return [
        addStyle(`
      xg-icon .xg-tips,
      [data-e2e="living-container"] .gm-video-filter-parse-btn{
        display: none;
      }
			.basePlayerContainer .gm-video-filter-parse-btn{
				margin-left: 4px;
			}
			.basePlayerContainer .gm-video-filter-parse-btn .semi-icon{
				display: flex;
				justify-content: center;
				align-items: center;
			}
			.basePlayerContainer .gm-video-filter-parse-btn .semi-icon svg{
				
			}
      /* 修复搜索结果单列页面 解析按钮的高度错位 */
      .searchControl33px .xg-right-grid xg-icon.gm-video-filter-parse-btn span svg{
				transform: translateY(-6px) !important;
			}`),
        () => {
          domUtils.remove(".gm-video-filter-parse-btn");
          observer?.disconnect();
        },
      ];
    },
    getRuleViewInstance() {
      const panelHandlerComponents = __pops__.fn.PanelHandlerComponents();
      const generateStorageApi = (data) => {
        return {
          get(key, defaultValue) {
            return data[key] ?? defaultValue;
          },
          set(key, value) {
            data[key] = value;
          },
        };
      };
      const ruleViewOption = {
        title: "视频过滤器",
        data: () => {
          return this.$data.videoFilterRuleStorage.getAllRule();
        },
        getAddData: () => {
          return this.getTemplateData();
        },
        getDataItemName: (data) => {
          return data.name;
        },
        updateData: (data) => {
          return this.$data.videoFilterRuleStorage.setRule(data);
        },
        deleteData: (data) => {
          return this.$data.videoFilterRuleStorage.deleteRule(data);
        },
        getData: (data) => {
          return (
            DouYinVideoFilter.$data.videoFilterRuleStorage.getAllRule().find((item) => item.uuid === data.uuid) ?? data
          );
        },
        itemControls: {
          enable: {
            enable: true,
            getEnable(data) {
              return data.enable;
            },
            callback: (data, enable) => {
              data.enable = enable;
              ruleViewOption.updateData(data);
            },
          },
          edit: {
            enable: true,
            getView: (data, isEdit) => {
              const $fragment = document.createDocumentFragment();
              if (!isEdit) data = this.getTemplateData();
              const enable_template = UISwitch("启用", "enable", true);
              Reflect.set(enable_template.props, PROPS_STORAGE_API, generateStorageApi(data));
              const { $el: $enable } = panelHandlerComponents.createSectionContainerItem_switch(enable_template);
              const name_template = UIInput("规则名称", "name", "", "", void 0, "必填");
              Reflect.set(name_template.props, PROPS_STORAGE_API, generateStorageApi(data));
              const { $el: $name } = panelHandlerComponents.createSectionContainerItem_input(name_template);
              const scope_template = UISelectMultiple(
                "作用域",
                "scope",
                [],
                [
                  {
                    text: "所有",
                    value: "all",
                  },
                  {
                    text: "精选",
                    value: "xhr-module",
                  },
                  {
                    text: "推荐",
                    value: "xhr-tab",
                  },
                  {
                    text: "关注",
                    value: "xhr-follow",
                  },
                  {
                    text: "朋友",
                    value: "xhr-familiar",
                  },
                  {
                    text: "搜索",
                    value: "xhr-search",
                  },
                  {
                    text: "用户主页",
                    value: "xhr-userHome",
                  },
                  {
                    text: "混合信息",
                    value: "xhr-mix",
                  },
                  {
                    text: "相关推荐",
                    value: "xhr-related",
                  },
                ].map((it) => {
                  const result = {
                    ...it,
                    value: it.value,
                  };
                  if (result.value !== "all") {
                  }
                  return result;
                }),
                void 0,
                "选择需要在xxx上生效的作用域"
              );
              Reflect.set(scope_template.props, PROPS_STORAGE_API, generateStorageApi(data.data));
              const { $el: $scope } = panelHandlerComponents.createSectionContainerItem_select_multiple(scope_template);
              const filterBase = new DouYinVideoFilterBase();
              const douYinVideoHandlerInfoKey = Object.keys(filterBase.getTemplateData());
              const createDynamicItemNode = (storageData) => {
                const ruleName_template = UISelectMultiple(
                  "属性名",
                  "ruleName",
                  Array.isArray(storageData["ruleName"]) ? storageData["ruleName"] : [storageData["ruleName"]],
                  douYinVideoHandlerInfoKey.map((item) => {
                    return {
                      text: item,
                      value: item,
                    };
                  }),
                  void 0,
                  "选择需要的属性名 "
                );
                Reflect.set(ruleName_template.props, PROPS_STORAGE_API, generateStorageApi(storageData));
                const { $el: $ruleName } =
                  panelHandlerComponents.createSectionContainerItem_select_multiple(ruleName_template);
                const isFunctionHandler_template_valueChange = (_, enableValue) => {
                  if (enableValue) {
                    domUtils.html($ruleValueLeftMainText, `自定义函数`);
                    domUtils.html($ruleValueLeftDescText, `返回值必须为boolean值`);
                  } else {
                    domUtils.html($ruleValueLeftMainText, ruleValue_template.text);
                    domUtils.html($ruleValueLeftDescText, ruleValue_template.description ?? "");
                  }
                };
                const isFunctionHandler_template = UISwitch(
                  "是否使用自定义函数处理",
                  "isFunctionHandler",
                  false,
                  void 0,
                  "执行自定义函数来判断是否进行过滤",
                  void 0,
                  false,
                  isFunctionHandler_template_valueChange
                );
                Reflect.set(isFunctionHandler_template.props, PROPS_STORAGE_API, generateStorageApi(storageData));
                const { $el: $ownFunctionHandler } =
                  panelHandlerComponents.createSectionContainerItem_switch(isFunctionHandler_template);
                const ruleValue_template = UITextArea(
                  "属性值",
                  "ruleValue",
                  "",
                  "如果是字符串，可正则，注意转义",
                  void 0
                );
                Reflect.set(ruleValue_template.props, PROPS_STORAGE_API, generateStorageApi(storageData));
                const { $el: $ruleValue } =
                  panelHandlerComponents.createSectionContainerItem_textarea(ruleValue_template);
                const $ruleValueLeftMainText = $ruleValue.querySelector(".pops-panel-item-left-main-text");
                const $ruleValueLeftDescText = $ruleValue.querySelector(".pops-panel-item-left-desc-text");
                const remarks_template = UITextArea("备注", "remarks", "", "", void 0);
                Reflect.set(remarks_template.props, PROPS_STORAGE_API, generateStorageApi(storageData));
                const { $el: $remarks } = panelHandlerComponents.createSectionContainerItem_textarea(remarks_template);
                if (storageData.isFunctionHandler)
                  isFunctionHandler_template_valueChange(null, isFunctionHandler_template.getValue());
                return [$ruleName, $ownFunctionHandler, $ruleValue, $remarks];
              };
              const $dynamicContainer = domUtils.createElement("div", {
                className: "rule-form-ulist-dynamic",
                innerHTML: `
							<div class="rule-form-ulist-dynamic__inner"></div>
							<div class="pops-panel-button pops-panel-button-no-icon">
								<button class="pops-panel-button_inner" type="button" data-type="default">
									<i class="pops-bottom-icon" is-loading="false"></i>
									<span class="pops-panel-button-text">添加额外属性</span>
								</button>
							</div>
							`,
              });
              const $dynamicInner = $dynamicContainer.querySelector(".rule-form-ulist-dynamic__inner");
              const $addDynamicButton = $dynamicContainer.querySelector(".pops-panel-button");
              const addDynamicElementItem = (
                dynamicData = {
                  ruleName: [],
                  isFunctionHandler: false,
                  ruleValue: "",
                  remarks: "",
                }
              ) => {
                const $dynamicUListContainer = domUtils.createElement("div", {
                  className: "rule-form-ulist-dynamic__inner-container",
                  innerHTML: `
									<div class="dynamic-control-delete">
										<div class="pops-panel-button pops-panel-button-no-icon">
											<button class="pops-panel-button_inner" type="button" data-type="danger">
												<i class="pops-bottom-icon" is-loading="false"></i>
												<span class="pops-panel-button-text">×</span>
											</button>
										</div>
									</div>
									<ul class="dynamic-forms"></ul>
								`,
                });
                const $dynamicDelete = $dynamicUListContainer.querySelector(".dynamic-control-delete");
                domUtils.on($dynamicDelete, "click", (event) => {
                  domUtils.preventEvent(event);
                  domUtils.remove($dynamicUListContainer);
                  if (Array.isArray(data.dynamicData)) {
                    const findIndex = data.dynamicData.findIndex((it) => it == dynamicData);
                    if (findIndex !== -1) data.dynamicData.splice(findIndex, 1);
                  }
                });
                const $dynamicUList = $dynamicUListContainer.querySelector(".dynamic-forms");
                const dynamicItemNodes = createDynamicItemNode(dynamicData);
                $dynamicUList.append(...dynamicItemNodes);
                $dynamicInner.appendChild($dynamicUListContainer);
              };
              domUtils.on($addDynamicButton, "click", (event) => {
                domUtils.preventEvent(event);
                addDynamicElementItem();
              });
              if (Array.isArray(data.dynamicData))
                for (let index = 0; index < data.dynamicData.length; index++) {
                  const moreDataItem = data.dynamicData[index];
                  addDynamicElementItem(moreDataItem);
                }
              $fragment.append($enable, $name, $scope, ...createDynamicItemNode(data.data), $dynamicContainer);
              return $fragment;
            },
            onsubmit: async ($form, isEdit, editData) => {
              const $ulist_li = $form.querySelectorAll(".rule-form-ulist > li");
              const data = this.getTemplateData();
              if (isEdit) data.uuid = editData.uuid;
              $ulist_li.forEach(($li) => {
                const viewConfig = Reflect.get($li, panelHandlerComponents.$data.nodeStoreConfigKey);
                if (!viewConfig) return;
                const attrs = Reflect.get(viewConfig, "attributes");
                if (!attrs) return;
                const storageApi = Reflect.get($li, PROPS_STORAGE_API);
                const key = Reflect.get(attrs, ATTRIBUTE_KEY);
                const defaultValue = Reflect.get(attrs, ATTRIBUTE_DEFAULT_VALUE);
                const value = storageApi.get(key, defaultValue);
                if (Reflect.has(data, key)) Reflect.set(data, key, value);
                else if (Reflect.has(data.data, key)) Reflect.set(data.data, key, value);
                else log.error(`${key}不在数据中`);
              });
              $form.querySelectorAll(".rule-form-ulist-dynamic__inner-container").forEach(($inner) => {
                const dynamicData = {};
                $inner.querySelectorAll(".dynamic-forms > li").forEach(($li) => {
                  const viewConfig = Reflect.get($li, panelHandlerComponents.$data.nodeStoreConfigKey);
                  if (!viewConfig) return;
                  const attrs = Reflect.get(viewConfig, "attributes");
                  if (!attrs) return;
                  const storageApi = Reflect.get($li, PROPS_STORAGE_API);
                  const key = Reflect.get(attrs, ATTRIBUTE_KEY);
                  const defaultValue = Reflect.get(attrs, ATTRIBUTE_DEFAULT_VALUE);
                  const value = storageApi.get(key, defaultValue);
                  Reflect.set(dynamicData, key, value);
                });
                data.dynamicData.push(dynamicData);
              });
              if (data.name.trim() === "") {
                qmsg.default.error("规则名称不能为空");
                return {
                  success: false,
                  data,
                };
              }
              if (data.data.scope.length === 0) {
                qmsg.default.error("请选择作用域");
                return {
                  success: false,
                  data,
                };
              }
              if (data.data.ruleName.length === 0) {
                qmsg.default.error("请选择属性名");
                return {
                  success: false,
                  data,
                };
              }
              if (data.data.ruleValue.trim() === "") {
                qmsg.default.error((data.data.isFunctionHandler ? "自定义函数" : "属性值") + "不能为空");
                return {
                  success: false,
                  data,
                };
              }
              let successFlag = false;
              if (isEdit) successFlag = Boolean(await ruleViewOption.updateData(data));
              else successFlag = this.$data.videoFilterRuleStorage.addRule(data);
              return {
                success: successFlag,
                data,
              };
            },
            style: `
          .pops-panel-textarea textarea{
              height: 150px;
          }
					.pops-panel-item-left-desc-text{
						line-height: normal;
						margin-top: 6px;
						font-size: 0.8em;
						color: rgb(108, 108, 108);
					}
					.rule-form-ulist-dynamic{
						--button-margin-top: 0px;
						--button-margin-right: 0px;
						--button-margin-bottom: 0px;
						--button-margin-left: 0px;
						display: flex;
						flex-direction: column;
						align-items: flex-start;
						padding: 5px 20px;
					}
					.rule-form-ulist-dynamic__inner{
						width: 100%;
					}
					.rule-form-ulist-dynamic__inner-container{
						display: flex;
						align-items: center;
					}
					.dynamic-forms{
						width: 100%;
					}
					.pops-panel-textarea textarea{
						height: 60px;
						min-height: 60px;
						width: 250px;
						max-width: 400px;
						min-width: 250px;
						resize: auto;
						transition: unset;
					}
          li[data-key="isFunctionHandler"]:has(.pops-panel-switch-is-checked) + li[data-key="ruleValue"] .pops-panel-textarea {
            flex: 1;
            justify-items: end;
          }
          li[data-key="isFunctionHandler"]:has(.pops-panel-switch-is-checked) + li[data-key="ruleValue"] textarea {
            height: 200px;
            width: calc(100% - 100px);
            max-width: unset;
          }
          `,
            width: () => {
              return window.innerWidth > 700 ? "700px" : "88vw";
            },
          },
          delete: {
            enable: true,
            deleteCallBack: async (data) => {
              return await ruleViewOption.deleteData(data);
            },
          },
        },
        bottomControls: {
          filter: {
            enable: true,
            option: [
              {
                name: "全部",
                value: "",
                selectedCallBack(config) {
                  Panel.setValue("dy-video-ui-rule-filter-option-external-index", config.value);
                },
                filterCallBack() {
                  return true;
                },
              },
              {
                name: "已启用",
                value: "external-enabled",
                selectedCallBack(config) {
                  Panel.setValue("dy-video-ui-rule-filter-option-external-index", config.value);
                },
                filterCallBack(data) {
                  return data.enable;
                },
              },
              {
                name: "未启用",
                value: "external-notEnabled",
                selectedCallBack(config) {
                  Panel.setValue("dy-video-ui-rule-filter-option-external-index", config.value);
                },
                filterCallBack(data) {
                  return !data.enable;
                },
              },
            ],
            inputOption: [
              {
                name: "规则名称",
                value: "rule-name",
                selectedCallBack(config) {
                  Panel.setValue("dy-video-ui-rule-filter-option-rule-index", config.value);
                },
                filterCallBack(data, searchText) {
                  return Boolean(data.name.match(searchText));
                },
              },
              {
                name: "属性值",
                value: "rule-ruleValue",
                selectedCallBack(config) {
                  Panel.setValue("dy-video-ui-rule-filter-option-rule-index", config.value);
                },
                filterCallBack(data, searchText) {
                  return Boolean(data.data.ruleValue.match(searchText));
                },
              },
              {
                name: "备注",
                value: "rule-remarks",
                selectedCallBack(config) {
                  Panel.setValue("dy-video-ui-rule-filter-option-rule-index", config.value);
                },
                filterCallBack(data, searchText) {
                  return Boolean(data.data.remarks.match(searchText));
                },
              },
            ],
          },
          clear: {
            enable: true,
            callback: () => {
              this.$data.videoFilterRuleStorage.clearAllRule();
            },
          },
        },
      };
      return new RuleView(ruleViewOption);
    },
    showView() {
      this.getRuleViewInstance().showView({
        external: Panel.getValue("dy-video-ui-rule-filter-option-external-index"),
        rule: Panel.getValue("dy-video-ui-rule-filter-option-rule-index"),
      });
    },
    getTemplateData() {
      return {
        uuid: utils$1.generateUUID(),
        enable: true,
        name: "",
        data: {
          scope: [],
          ruleName: "nickname",
          isFunctionHandler: false,
          ruleValue: "",
          remarks: "",
        },
        dynamicData: [],
      };
    },
  };
  var GestureBack = class {
    isQuiting = false;
    isEntering = false;
    pushCount = 0;
    config;
    constructor(config) {
      this.config = config;
      this.enterGestureBackMode = this.enterGestureBackMode.bind(this);
      this.quitGestureBackMode = this.quitGestureBackMode.bind(this);
      this.popStateEvent = this.popStateEvent.bind(this);
      if (this.config.hash.trim() == "") throw new Error("hash不能为空");
      if (typeof this.config.backDelayTime !== "number" || isNaN(this.config.backDelayTime))
        this.config.backDelayTime = 150;
      if (this.config.win == null) this.config.win = self;
    }
    popStateEvent(event) {
      domUtils.preventEvent(event);
      if (this.isEntering) return;
      if (this.isQuiting) return;
      this.quitGestureBackMode(void 0, true);
    }
    fixHash(hash) {
      if (!hash.startsWith("#")) {
        if (!hash.startsWith("/")) hash = "/" + hash;
        hash = "#" + hash;
      } else if (!hash.startsWith("#/")) hash = hash.replace(/^#/, "#/");
      return hash;
    }
    async enterGestureBackMode(hash) {
      try {
        this.isEntering = true;
        const isAddPushRecord = hash != null;
        log.success(isAddPushRecord ? "追加手势记录 " + hash : "进入手势模式");
        let pushUrl = hash ?? this.config.hash;
        pushUrl = this.fixHash(pushUrl);
        if (this.config.useUrl)
          pushUrl =
            this.config.win.location.origin +
            this.config.win.location.pathname +
            this.config.win.location.search +
            pushUrl;
        this.config.win.history.pushState({}, "", pushUrl);
        if (isAddPushRecord) {
          await _whitesev_utils.default.sleep(this.config.backDelayTime || 150);
          return;
        }
        domUtils.off(this.config.win, "popstate", this.popStateEvent, { capture: true });
        log.success("监听popstate事件");
        domUtils.on(this.config.win, "popstate", this.popStateEvent, { capture: true });
        if (typeof this.config.onEnter == "function") this.config.onEnter();
      } catch (error) {
        console.error(error);
      } finally {
        this.isEntering = false;
      }
    }
    async quitGestureBackMode(hash = this.config.hash, isFromPopStateEvent = false) {
      try {
        this.isQuiting = true;
        if (typeof this.config.beforeHistoryBackCallBack === "function") {
          const result = await this.config.beforeHistoryBackCallBack({
            hash,
            isFromPopStateEvent,
          });
          if (typeof result == "object" && result) {
            if (result.isPreventDefault) {
              log.info("取消手势退出");
              return;
            }
          }
        }
        log.success("开始检测并退出手势模式");
        let maxDate = Date.now() + 5e3;
        hash = this.fixHash(hash);
        while (1) {
          if (Date.now() > maxDate) {
            log.error("未知情况，history.back()失败，无法退出手势模式");
            break;
          }
          if (this.config.win.location.hash == hash) {
            this.back();
            log.info("history.back()");
            await _whitesev_utils.default.sleep(this.config.backDelayTime);
          } else break;
        }
        const configFixHash = this.fixHash(this.config.hash);
        if (hash != configFixHash) return;
        log.success("移除popstate事件");
        domUtils.off(this.config.win, "popstate", this.popStateEvent, { capture: true });
        if (typeof this.config.afterHistoryBackCallBack === "function")
          await this.config.afterHistoryBackCallBack({
            hash,
            isFromPopStateEvent,
          });
        if (typeof this.config.onEnter == "function") this.config.onQuite();
        log.success("成功完整退出手势模式");
      } catch (e) {
        console.error(e);
      } finally {
        this.isQuiting = false;
      }
    }
    back() {
      if (this.config.win.location.hash == "") return false;
      this.config.win.history.back();
      return true;
    }
  };
  var mobile_default$1 =
    '/* 竖屏且高度小于550px */\r\n@media screen and (max-width: 550px) and (orientation: portrait) {\r\n  /* 右侧工具栏放大 */\r\n  .basePlayerContainer .positionBox {\r\n    bottom: 80px !important;\r\n    padding-right: 5px !important;\r\n    scale: unset !important;\r\n    transform: scale3d(1.12, 1.12, 1.12) !important;\r\n  }\r\n  /* 右侧工具栏的svg再放大 */\r\n  .basePlayerContainer .positionBox svg {\r\n    transform: scale3d(1.12, 1.12, 1.12);\r\n  }\r\n  /* 重置关注按钮的scale */\r\n  .basePlayerContainer .positionBox .dy-tip-container div[data-e2e="feed-follow-icon"] svg {\r\n    scale: unset !important;\r\n  }\r\n\r\n  /* 调整顶部搜索框的宽度 */\r\n  #douyin-header\r\n    div[data-click="doubleClick"]\r\n    > div[data-click="doubleClick"]\r\n    > div:has(input[data-e2e="searchbar-input"]) {\r\n    width: 150px;\r\n    padding-right: 0;\r\n    max-width: unset;\r\n    flex: 1;\r\n  }\r\n  /* 搜索框获取焦点时隐藏右侧的菜单 */\r\n  #douyin-header\r\n    div[data-click="doubleClick"]\r\n    > div[data-click="doubleClick"]:has(input[data-e2e="searchbar-input"]:focus)\r\n    [id^="douyin-header-menu"] {\r\n    display: none !important;\r\n  }\r\n  /* 搜索框获取焦点时自动放大宽度 */\r\n  #douyin-header\r\n    div[data-click="doubleClick"]\r\n    > div[data-click="doubleClick"]\r\n    > div:has(input[data-e2e="searchbar-input"]:focus) {\r\n    width: 100vw;\r\n    width: 100dvw;\r\n  }\r\n  /* 搜索页面 搜索详情的宽度、视频结果列表的宽度 */\r\n  #search-content-area > div,\r\n  #search-content-area > div div:has(+ #search-result-container),\r\n  #search-content-area > div #search-result-container {\r\n    width: 100%;\r\n    width: -webkit-fill-available;\r\n    width: -moz-available;\r\n  }\r\n  /* 搜索页面 视频右侧的工具栏缩小 */\r\n  #search-content-area .basePlayerContainer .positionBox {\r\n    bottom: 28px !important;\r\n    transform: scale3d(0.6, 0.6, 0.6) !important;\r\n  }\r\n  /* 搜索页面 搜索出的用户信息换行 */\r\n  #search-content-area #search-result-container ul[data-e2e="scroll-list"] li .search-result-card > div > div {\r\n    flex-wrap: wrap;\r\n  }\r\n  /* 搜索页面 搜索结果筛选选项 综合、视频、用户、直播的超出宽度换行 */\r\n  #search-content-area div:has(> div > div > span[data-key="general"]) {\r\n    overflow: auto;\r\n    gap: 10px;\r\n  }\r\n  /* 搜索页面 搜索结果筛选选项 */\r\n  #search-content-area div:has(> span[data-key="general"]) {\r\n    gap: 10px;\r\n  }\r\n  /* 搜索页面 搜索结果筛选选项弹窗修复 */\r\n  #search-content-area div:has(> div > span[data-key="general"]) {\r\n    position: unset !important;\r\n  }\r\n  /* 搜索页面 搜索结果筛选选项 */\r\n  #search-content-area div:has(> span[data-key="general"]) > * {\r\n    white-space: nowrap !important;\r\n    width: auto !important;\r\n    width: fit-content !important;\r\n    margin-left: 0px !important;\r\n    margin-right: 0px !important;\r\n  }\r\n  /* 去除设置min-width超出浏览器宽度的问题 */\r\n  body {\r\n    min-width: 100% !important;\r\n  }\r\n  /* 去除设置width导致顶部工具栏超出浏览器宽度的问题 */\r\n  #douyin-right-container #douyin-header {\r\n    width: 100%;\r\n  }\r\n  /* 去除设置 */\r\n  #douyin-right-container #douyin-header > div[data-click="doubleClick"] {\r\n    min-width: 100%;\r\n  }\r\n\r\n  /* /video/xxx页面 */\r\n  /* 点赞、评论、分享偏移 */\r\n  div[data-e2e="video-detail"] .leftContainer .basePlayerContainer .positionBox {\r\n    padding-right: 30px !important;\r\n  }\r\n  /* 底部工具栏右侧的按钮 */\r\n  div[data-e2e="video-detail"] .leftContainer .xgplayer.xgplayer-pc .xg-right-grid {\r\n    margin-right: 35px !important;\r\n  }\r\n  /* 评论区全屏 */\r\n  div[data-e2e="video-detail"] .leftContainer > div:has(.comment-mainContent[data-e2e="comment-list"]),\r\n  div[data-e2e="video-detail"] .leftContainer > div > div:has(.comment-mainContent[data-e2e="comment-list"]) {\r\n    width: calc(100dvw - 20px) !important;\r\n  }\r\n\r\n  /* 设置视频区域的高度 */\r\n  #slidelist {\r\n    width: 100%;\r\n    height: calc(100dvh - var(--header-height)) !important;\r\n  }\r\n  /* 修正网页全屏下的视频高度 */\r\n  #slidelist[class*="isCssFullScreen"] {\r\n    height: round(nearest, 100dvh, 1px) !important;\r\n  }\r\n  /* 去除视频区域右侧偏移 */\r\n  .is-mobile-pc div[data-e2e="slideList"] {\r\n    padding-right: 0px !important;\r\n  }\r\n  /* 推荐视频的高度适配 */\r\n  #slidelist .page-recommend-container {\r\n    margin-top: 8px !important;\r\n    margin-bottom: 4px !important;\r\n  }\r\n  /* 网页全屏下的推荐视频的高度适配 */\r\n  #slidelist[class*="isCssFullScreen"] .page-recommend-container {\r\n    margin: 0px !important;\r\n  }\r\n  /* 底部工具栏右侧的按钮不换行显示 */\r\n  #slidelist .page-recommend-container xg-right-grid.xg-right-grid {\r\n    flex-wrap: nowrap;\r\n    white-space: nowrap;\r\n    overflow: auto;\r\n    align-items: start;\r\n    justify-content: start;\r\n    margin: 0px;\r\n  }\r\n}\r\n\r\n/* 横屏且高度小于550px */\r\n@media screen and (max-height: 550px) and (orientation: landscape) {\r\n  /* 右侧工具栏缩小 */\r\n  .basePlayerContainer .positionBox {\r\n    transform: scale(0.95) !important;\r\n    bottom: 42px !important;\r\n    padding-right: 10px !important;\r\n  }\r\n  /* 右侧工具栏的svg再缩小 */\r\n  .basePlayerContainer .positionBox svg {\r\n    transform: scale3d(0.95, 0.95, 0.95);\r\n  }\r\n  /* 修复全屏下不显示视频底部的控制栏 */\r\n  .isCssFullScreen [data-e2e="slideList"] {\r\n    min-height: auto !important;\r\n  }\r\n}\r\n';
  var portraitCommentSplit_default =
    '@media screen and (orientation: portrait) {\r\n  #sliderVideo[data-e2e="feed-active-video"],\r\n  #slideMode[data-e2e="feed-active-video"] {\r\n    --comment-height: 60%;\r\n  }\r\n  /* 当前观看的视频 */\r\n  [data-e2e="feed-active-video"]:has([data-comment-show]) .playerContainer {\r\n    height: calc(100% - var(--comment-height)) !important;\r\n  }\r\n}\r\n/* 如果是小屏，则屏蔽以下组件 */\r\n@media screen and (orientation: portrait) and (max-height: 1024px) {\r\n  /* 评论区打开状态 */\r\n  [data-e2e="feed-active-video"]:has([data-comment-show]) {\r\n    /* 右侧工具栏 */\r\n    & .playerContainer .positionBox,\r\n    /* 底部信息区域 */\r\n    & .playerContainer .player-position-box-bottom {\r\n      display: none !important;\r\n    }\r\n  }\r\n}\r\n';
  var DouYinVideoMobileMode = {
    init() {
      Panel.execMenuOnce(["mobileMode", "changeCommentToBottom"], (config) => {
        return this.changeCommentToBottom();
      });
      Panel.execMenuOnce(["mobileMode", "dy-video-gestureBackCloseComment"], () => {
        return this.gestureBackCloseComment();
      });
      Panel.execMenuOnce(["mobileMode", "repairProgressBar"], () => {
        const result = [];
        Panel.onceExec("repairProgressBar", () => {
          result.push(...this.repairVideoProgressBar());
        });
        return result;
      });
      domUtils.onReady(() => {
        Panel.execMenuOnce("mobileMode", () => {
          return this.mobileMode();
        });
      });
    },
    mobileMode() {
      log.info("启用手机模式");
      const result = [];
      DouYin.initialScale();
      result.push(addBlockCSS("img#douyin-temp-sidebar"), addStyle(mobile_default$1));
      Panel.onceExec("repairProgressBar", () => {
        result.push(...this.repairVideoProgressBar());
      });
      if (DouYinRouter.isVideo())
        result.push(
          addStyle(`
            #douyin-right-container .parent-route-container [data-e2e="video-detail"]{
              min-width: unset !important;
              padding: 0 10px;
    
              & .basePlayerContainer{
                 min-width: unset !important;
              }
              & [data-e2e="detail-video-info"] > div{
                flex-flow: wrap;
              }
            }
          `)
        );
      return result;
    },
    changeCommentToBottom() {
      log.info("自适应评论区");
      const results = [
        addStyle(`
      /* 竖屏样式 */
      @media screen and (orientation: portrait) {
         #sliderVideo[data-e2e="feed-active-video"],
         #slideMode[data-e2e="feed-active-video"]{
          --comment-height: 75%;
         }
        #sliderVideo[data-e2e="feed-video"] #videoSideBar #relatedVideoCard,
        #sliderVideo[data-e2e="feed-video"] #videoSideCard #relatedVideoCard{
          display: none !important;
        }
        /* 左侧的视频宽度撑满 */
        #sliderVideo[data-e2e] .playerContainer,
        #slideMode[data-e2e] .playerContainer{
          width: 100% !important;
        }
        /* 右侧的评论区宽度撑满，position使用absolute */
        #sliderVideo[data-e2e="feed-active-video"] #videoSideBar:has(#relatedVideoCard),
        #slideMode[data-e2e="feed-active-video"] #videoSideBar:has(#relatedVideoCard),
        #sliderVideo[data-e2e="feed-active-video"] #videoSideCard:has(#relatedVideoCard),
        #slideMode[data-e2e="feed-active-video"] #videoSideCard:has(#relatedVideoCard){
          width: 100%;
          height: var(--comment-height);
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.9);
          transition: height .15s linear !important;
          position: absolute;
        }
      }
		`),
        addStyle(portraitCommentSplit_default),
      ];
      const lockFn = new utils$1.LockFunction(async () => {
        if (DouYinUtils.isVerticalScreen()) return;
        const $comment = $('[data-e2e="feed-active-video"] #videoSideCard');
        if (!$comment) return;
        const width = domUtils.width($comment, true);
        const opacity = domUtils.css($comment, "opacity");
        if (width && opacity != "0") $comment.setAttribute("data-comment-show", "");
        else $comment.removeAttribute("data-comment-show");
      }, 100);
      const observer = utils$1.mutationObserver(document, {
        config: {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ["class"],
        },
        immediate: true,
        callback: (mutations) => {
          lockFn.run(mutations);
        },
      });
      const visibilityChangeListener = domUtils.on(document, "visibilitychange", () => {
        if (!document.hidden) lockFn.run();
      });
      const pageChangeListener = domUtils.on(
        window,
        ["resize", "pageshow"],
        () => {
          lockFn.run();
        },
        { passive: true }
      );
      results.push(() => {
        observer.disconnect();
        visibilityChangeListener.off();
        pageChangeListener.off();
      });
      return results;
    },
    gestureBackCloseComment() {
      log.info(`手势返回关闭评论区`);
      const gestureback = new GestureBack({
        hash: DouYinGestureBackHashConfig.videoCommentDrawer,
        useUrl: true,
        beforeHistoryBackCallBack(isUrlChange) {
          if (isUrlChange) closeComment();
        },
      });
      const $closeSelector = `#relatedVideoCard .semi-tabs + div svg:has(path[d="M22.133 23.776a1.342 1.342 0 1 0 1.898-1.898l-4.112-4.113 4.112-4.112a1.342 1.342 0 0 0-1.898-1.898l-4.112 4.112-4.113-4.112a1.342 1.342 0 1 0-1.898 1.898l4.113 4.112-4.113 4.113a1.342 1.342 0 0 0 1.898 1.898l4.113-4.113 4.112 4.113z"])`;
      function closeComment() {
        const $close = $($closeSelector);
        if ($close) {
          const rect = utils$1.getReactInstance($close);
          if (rect) {
            const fn = rect.reactProps?.onClick;
            if (typeof fn === "function") fn();
            else qmsg.default.error("调用关闭评论区按钮的onClick函数失败");
          } else qmsg.default.error("获取关闭评论区按钮react信息失败");
        } else qmsg.default.error("未找到关闭评论区的按钮");
      }
      const result1 = domUtils.on(
        document,
        "click",
        `.xgplayer div[data-e2e="feed-comment-icon"]`,
        () => {
          log.info(`手势 => 打开评论区`);
          domUtils.waitNode($closeSelector, 1e4).then(($el) => {
            if (!$el) return;
            log.info(`手势 => 评论区出现`);
            gestureback.enterGestureBackMode();
          });
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
      const result2 = domUtils.on(
        document,
        "click",
        $closeSelector,
        () => {
          log.info(`手势 => 关闭评论区`);
          gestureback.quitGestureBackMode();
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
      return [result1.off, result2.off];
    },
    repairVideoProgressBar() {
      log.info("修复进度条按钮");
      const result = [
        addStyle(`
          /* 禁止触发touch事件，因为会影响到按钮点击不到 */
          @media screen and (max-width: 600px) and (orientation: portrait),
            screen and (max-height: 600px) and (orientation: landscape) {
            xg-outer,
            xg-inners {
              pointer-events: none;
            }
          }
          `),
      ];
      const mobileMode = Panel.getDynamicValue("mobileMode");
      const repairProgressBar = Panel.getDynamicValue("repairProgressBar");
      result.push(mobileMode.destory, repairProgressBar.destory);
      const checkEnable = () => {
        return mobileMode.value || repairProgressBar.value;
      };
      const isMobile = () => {
        if (DouYinUtils.isVerticalScreen()) return window.innerWidth <= 600;
        else return window.innerHeight <= 600;
      };
      domUtils.onReady(() => {
        domUtils.on(
          document.body,
          "touchstart",
          "xg-progress",
          (event, $click) => {
            if (!checkEnable()) return;
            if (!isMobile()) return;
            const $xg_outer = $click.querySelector("xg-outer");
            if ($xg_outer) $xg_outer.style.height = "6px";
          },
          {
            capture: true,
            overrideTarget: false,
          }
        );
        domUtils.on(
          document.body,
          "touchend",
          "xg-progress",
          (event, $click) => {
            if (!checkEnable()) return;
            if (!isMobile()) return;
            const $xg_outer = $click.querySelector("xg-outer");
            if ($xg_outer) $xg_outer.style.height = "";
          },
          {
            capture: true,
            overrideTarget: false,
          }
        );
      });
      return result;
    },
  };
  var DouYinVideoPlayerBlockMouseHoverTip = {
    init() {
      DouYinVideoPlayerBlockMouseHoverTip_RightToolBar.init();
      DouYinVideoPlayerBlockMouseHoverTip_BottomToolBar.init();
    },
  };
  var DouYinVideoPlayerBlockMouseHoverTip_RightToolBar = {
    init() {
      Panel.execMenuOnce("dy-video-mouseHoverTip-rightToolBar-enterUserHome", () => {
        return this.blockEnterUserHomeMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-rightToolBar-follow", () => {
        return this.blockFollowMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-rightToolBar-addLike", () => {
        return this.blockAddLikeMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-rightToolBar-comment", () => {
        return this.blockCommentMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-rightToolBar-collect", () => {
        return this.blockCollectMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-rightToolBar-share", () => {
        return this.blockShareMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-rightToolBar-seeCorrelation", () => {
        return this.blockSeeCorrelationMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-rightToolBar-more", () => {
        return this.blockMoreMouseHoverTip();
      });
    },
    blockEnterUserHomeMouseHoverTip() {
      log.info(`禁用进入作者主页按钮的悬浮提示`);
      return addBlockCSS(` div > div:has( >a[data-e2e="video-avatar"]) + .semi-portal`);
    },
    blockFollowMouseHoverTip() {
      log.info(`禁用关注按钮的悬浮提示`);
      return addBlockCSS(`div[data-e2e="feed-follow-icon"]  .semi-portal`);
    },
    blockAddLikeMouseHoverTip() {
      log.info(`禁用点赞按钮的悬浮提示`);
      return addBlockCSS(`div[data-e2e="video-player-digg"] + .semi-portal`);
    },
    blockCommentMouseHoverTip() {
      log.info(`禁用评论按钮的悬浮提示`);
      return addBlockCSS(`div[data-e2e="feed-comment-icon"] + .semi-portal`);
    },
    blockCollectMouseHoverTip() {
      log.info(`禁用收藏按钮的悬浮提示`);
      return addBlockCSS(`div[data-e2e="video-player-collect"] + .semi-always-dark`);
    },
    blockShareMouseHoverTip() {
      log.info(`禁用分享按钮的悬浮提示`);
      return addBlockCSS(`div[data-e2e="video-share-container"]`);
    },
    blockSeeCorrelationMouseHoverTip() {
      log.info(`禁用看相关推荐按钮的悬浮提示`);
      return addBlockCSS(`div:has(+[data-e2e="video-play-more"]) .semi-portal`);
    },
    blockMoreMouseHoverTip() {
      log.info(`禁用更多按钮的悬浮提示`);
      return addBlockCSS(`[data-e2e="video-play-more"] > div:has([data-e2e="more-music-detail"])`);
    },
  };
  var DouYinVideoPlayerBlockMouseHoverTip_BottomToolBar = {
    init() {
      Panel.execMenuOnce("dy-video-mouseHoverTip-bottomToolBar-automaticBroadcast", () => {
        return this.blockAutomaticBroadcast();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-bottomToolBar-clearScreen", () => {
        return this.blockClearScreenMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-bottomToolBar-watchLater", () => {
        return this.blockWatchLaterMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-bottomToolBar-pageFullScreen", () => {
        return this.blockPageFullScreenMouseHoverTip();
      });
      Panel.execMenuOnce("dy-video-mouseHoverTip-bottomToolBar-fullScreen", () => {
        return this.blockFullScreenMouseHoverTip();
      });
    },
    blockAutomaticBroadcast() {
      log.info(`禁用自动连播按钮的悬浮提示`);
      return addBlockCSS(`div[data-e2e="video-player-auto-play"] + .xgTips`);
    },
    blockClearScreenMouseHoverTip() {
      log.info(`禁用清屏按钮的悬浮提示`);
      return addBlockCSS(`.xgplayer-immersive-switch-setting .xgTips`);
    },
    blockWatchLaterMouseHoverTip() {
      log.info(`禁用稍后再看按钮的悬浮提示`);
      return addBlockCSS(`.xgplayer-watch-later .xgTips`, `.xgplayer-watch-later-item + .xgTips`);
    },
    blockPageFullScreenMouseHoverTip() {
      log.info(`禁用网页全屏按钮的悬浮提示`);
      return addBlockCSS(`.xgplayer-page-full-screen .xgTips`);
    },
    blockFullScreenMouseHoverTip() {
      log.info(`禁用全屏按钮的悬浮提示`);
      return addBlockCSS(`.xgplayer-fullscreen .xg-tips`);
    },
  };
  var DouYinVideoPlayerShortCut = {
    shortCut: new ShortCut("video-short-cut"),
    $data: { rateMap: ["0.75", "1", "1.25", "1.5", "1.75", "2", "3"] },
    init() {
      this.shortCut.initGlobalKeyboardListener(this.shorCutMapOption(), {
        capture: true,
        beforeCallBack() {
          if (DouYinRouter.isLive()) return false;
          return { onlyStopPropagation: true };
        },
      });
    },
    shorCutMapOption() {
      return {
        "dy-video-rate-low": {
          callback() {
            log.info("触发快捷键 ==> 调用倍速：小");
            const currentRate = _unsafeWindow.sessionStorage.getItem("player_playbackratio") ?? "1";
            const findIndex = DouYinVideoPlayerShortCut.$data.rateMap.findIndex((rate) => {
              return rate === currentRate;
            });
            if (findIndex === 0) {
              log.warn("触发快捷键 ==> 已是最小倍速: " + currentRate);
              return;
            }
            const prevRate = DouYinVideoPlayerShortCut.$data.rateMap[findIndex - 1];
            log.info("触发快捷键 ==> 设置倍速: " + prevRate);
            DouYinVideoPlayer.chooseVideoRate(prevRate);
          },
        },
        "dy-video-rate-up": {
          callback() {
            log.info("触发快捷键 ==> 调用倍速：大");
            const currentRate = _unsafeWindow.sessionStorage.getItem("player_playbackratio") ?? "1";
            const findIndex = DouYinVideoPlayerShortCut.$data.rateMap.findIndex((rate) => {
              return rate === currentRate;
            });
            if (findIndex === DouYinVideoPlayerShortCut.$data.rateMap.length - 1) {
              log.warn("触发快捷键 ==> 已是最大倍速: " + currentRate);
              return;
            }
            const nextRate = DouYinVideoPlayerShortCut.$data.rateMap[findIndex + 1];
            log.info("触发快捷键 ==> 设置倍速: " + nextRate);
            DouYinVideoPlayer.chooseVideoRate(nextRate);
          },
        },
        "dy-video-shortcut-immersionMode": {
          callback() {
            let value = Panel.getValue("fullScreen");
            if (typeof value === "boolean") value = !value;
            else value = true;
            log.info("触发快捷键 ==> 沉浸模式：" + value);
            Panel.setValue("fullScreen", value);
          },
        },
        "dy-video-shortcut-immersionMode-bottomInfoWrap-rightToolBar": {
          callback() {
            let value = Panel.getValue("fullScreen");
            const defaultValue = "bottomInfoWrap-rightToolBar";
            if (value === defaultValue) value = false;
            else value = defaultValue;
            log.info("触发快捷键 ==> 沉浸模式：" + value);
            Panel.setValue("fullScreen", value);
          },
        },
        "dy-video-shortcut-changeVideoMuted": {
          callback() {
            log.info(`触发快捷键 ==> 切换静音状态`);
            $$("video[src]").forEach(($video) => {
              if (DouYinUtils.isVideoEmptySrc($video)) return;
              const muted = !$video.muted;
              log.success(`切换video标签的静音状态为 ${muted}`);
              $video.muted = muted;
            });
          },
        },
        "dy-video-shortcut-parseVideo": {
          callback() {
            log.info(`触发快捷键 ==> 视频解析`);
            const videosInViewVideoList = DouYinElementUtil.getInViewVideo();
            const $shareList = $$('[data-e2e="video-player-share"]');
            const playerShareInViewList = DouYinElementUtil.getInViewNode($shareList);
            if (!videosInViewVideoList.length && !playerShareInViewList.length) {
              log.error("未找到在可视区域内的视频/图文");
              return;
            }
            const $video = videosInViewVideoList?.[0]?.$el || playerShareInViewList?.[0]?.$el;
            DouYinVideoPlayer.supportVideoDownloader($video);
          },
        },
        "dy-video-shortcut-playbackRate": {
          callback() {
            log.info("触发快捷键 ==> 倍速播放");
            const enable = !Panel.getValue("dy-video-playbackrate");
            const rate = Panel.getValue("dy-video-playbackrate-select-value");
            if (enable) {
              if (utils$1.isNull(rate)) {
                qmsg.default.error("请先选择固定倍速");
                return;
              }
              qmsg.default.success("开启倍速：" + rate);
            } else qmsg.default.info("关闭倍速");
            Panel.setValue("dy-video-playbackrate", enable);
          },
        },
        "dy-video-shortcut-nextChapter": {
          callback() {
            log.info("触发快捷键 ==> 下一章");
            const $video = DouYinElementUtil.getInViewVideo()[0]?.$el;
            if (!$video) {
              qmsg.default.error("未找到在可视区域内的视频");
              return;
            }
            const $container = $video.closest(".xgplayer");
            if (!$container) {
              qmsg.default.error("未找到视频容器");
              return;
            }
            const $nextChapter = domUtils?.selector(
              '[data-e2e="chapter-container"] span:contains("下一章")',
              $container
            );
            if (!$nextChapter) {
              qmsg.default.error("未找到【下一章】");
              return;
            }
            $nextChapter.click();
          },
        },
      };
    },
  };
  var DouYinVideoPlayer = {
    $flag: { isWaitEnterFullScreen: false },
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
          const mainValue = Panel.getValue(mainKey);
          const childValue = Panel.getValue(childKey);
          if (DouYinRouter.isSearch()) {
            if (mainValue) {
              if (childValue == 1) return true;
              else if (childValue == 0) return false;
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
      Panel.exec(
        "chooseVideoDefinition",
        ({ value }) => this.chooseQuality(value),
        ([key]) => Number(Panel.getValue(key)) !== -999
      );
      Panel.execMenuOnce("dy-video-object-fit", (option) => {
        return this.objectFit(option.value);
      });
      Panel.execMenuOnce(["dy-video-playbackrate", "dy-video-playbackrate-select-value"], (option) => {
        const rate = option.value[1];
        if (utils$1.isNull(rate)) return;
        return this.playbackrate(rate);
      });
      Panel.execMenuOnce("dy-video-allowSelectTitleText", () => {
        return this.allowSelectTitleText();
      });
      Panel.execMenuOnce("dy-video-playerCollectShowScroll", () => {
        return this.playerCollectShowScroll();
      });
      domUtils.onReady(() => {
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
    fullScreen(mode) {
      log.info("沉浸模式：" + mode);
      const result = [];
      if (typeof mode === "boolean" && mode) {
        result.push(addBlockCSS("xg-controls.xgplayer-controls"));
        result.push(...DouYinVideoBlock.blockSearchFloatingBar());
        result.push(DouYinVideoBlock_RightToolbar.blockToolBar());
        result.push(DouYinVideoBlock_BottomToolbar_videoInfo.blockVideoInfoWrap());
        result.push(DouYinVideoBlock_BottomToolbar_PlayerComponents.blockBottomVideoToolBar());
        result.push(DouYinVideoBlock.blockMessage());
        result.push(
          addStyle(`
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
      } else if (mode === "mouseEnterShow")
        result.push(
          addStyle(`
        ${[
          "#video-info-wrap",
          ".basePlayerContainer .player-position-box-bottom",
          '[data-e2e="feed-live"] .douyin-player > div:has([aria-label*="直播"])',
          `xg-controls.xgplayer-controls`,
          `[data-e2e="feed-live"] .douyin-player-controls`,
          ".positionBox",
          '[data-e2e="feed-live"] .douyin-player > div:has(svg path[d="M13.556 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM19.778 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM24.222 19.556a1.778 1.778 0 1 0 0-3.556 1.778 1.778 0 0 0 0 3.556z"])',
        ].join(",")}{
          opacity: 0 !important;
        }
        ${[
          ".playerContainer:not(:has(.xgplayer-inactive)):hover #video-info-wrap",
          ".playerContainer:not(:has(.xgplayer-inactive)):hover .basePlayerContainer .player-position-box-bottom",
          '[data-e2e="feed-live"]:hover [data-e2e="basicPlayer"] > div:has([aria-label*="直播"])',
          '[data-e2e="feed-live"]:hover .douyin-player > div:has([aria-label*="直播"])',
          ".playerContainer:not(:has(.xgplayer-inactive)):hover xg-controls.xgplayer-controls",
          '[data-e2e="feed-live"]:hover .douyin-player-controls',
          ".playerContainer:not(:has(.xgplayer-inactive)):hover .positionBox",
          '[data-e2e="feed-live"]:hover .douyin-player > div:has(svg path[d="M13.556 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM19.778 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM24.222 19.556a1.778 1.778 0 1 0 0-3.556 1.778 1.778 0 0 0 0 3.556z"])',
        ].join(",")}{
          opacity: 1 !important;
        }
      `)
        );
      else if (mode === "bottomInfoWrap-rightToolBar") {
        result.push(...DouYinVideoBlock.blockSearchFloatingBar());
        result.push(DouYinVideoBlock_RightToolbar.blockToolBar());
        result.push(...DouYinVideoBlock_BottomToolbar_videoInfo.blockVideoInfoWrap());
      } else log.warn("未知mode参数: " + mode);
      return result;
    },
    autoEnterElementFullScreen(userKeyBoard = false, isWebSiteFullScreen = true) {
      if (this.$flag.isWaitEnterFullScreen) {
        log.warn(`已存在等待进入全屏...`);
        return;
      }
      this.$flag.isWaitEnterFullScreen = true;
      if (userKeyBoard) {
        const keydownEvent = new KeyboardEvent(
          "keydown",
          isWebSiteFullScreen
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
              }
        );
        domUtils.emit(document.body || document, keydownEvent, { disableHook: true });
        this.$flag.isWaitEnterFullScreen = false;
        log.success(`成功自动进入${isWebSiteFullScreen ? "网页" : ""}全屏:使用快捷键触发的方式`);
      } else
        domUtils.onReady(() => {
          ReactUtils.waitReactPropsToSet(
            () => {
              if (isWebSiteFullScreen) {
                if (DouYinRouter.isLive()) return $(DouYinElement.liveWebsiteFullScreen());
                else return $(DouYinElement.videoFullScreen()) || $(DouYinElement.searchPageActiveVideoFullScreen());
              } else if (DouYinRouter.isLive())
                return $(DouYinElement.liveFullScreen()) || $(DouYinElement.liveQuitFullScreen());
              else return $(DouYinElement.activeVideoFullScreen());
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
    },
    doubleClickAction(action) {
      const isWebSiteFullScreen = action === "website-fullscreen";
      log.info("双击video动作：" + action);
      let videoPaused = false;
      return domUtils.onOneOrDouble(
        document,
        [".newVideoPlayer", ".slider-video"],
        (evt, $selector, options) => {
          if (options.isDouble) {
            domUtils.preventEvent(evt);
            this.autoEnterElementFullScreen(true, isWebSiteFullScreen);
          }
          const $video = $selector.querySelector("video");
          if (!$video) {
            qmsg.default.error("未找到video元素");
            return;
          }
          if (options.isDouble) {
            if (videoPaused) {
              log.info(`双击动作：${$video.paused ? "由暂停恢复到双击前的播放" : "保持暂停"}`);
              $video.pause();
            } else {
              log.info(`双击动作：${$video.paused ? "保持播放" : "由播放恢复到双击前的暂停"}`);
              $video.play();
            }
          } else videoPaused = $video.paused;
        },
        {
          eventType: "click",
          checkClickTime: 288,
          capture: true,
          overrideTarget: false,
        }
      ).off;
    },
    chooseQuality(mode) {
      const maxHeight = {
        [-2]: 2160,
        [-1]: 1440,
        0: 0,
        1: 1080,
        2: 720,
        3: 540,
        4: 360,
      }[mode];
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
      const getHeight = (label) => {
        const pixels = /(\d{3,4})\s*P\b/i.exec(label);
        if (pixels) return Number(pixels[1]);
        const kilo = /\b([248])\s*K\b/i.exec(label);
        return namedHeights.get(kilo ? `${kilo[1]}K` : label.trim()) ?? -1;
      };
      const isAvailable = ($item) =>
        !$item.matches('[disabled], [aria-disabled="true"], .disabled') &&
        !$('.login, .loginV2, [aria-disabled="true"]', $item) &&
        !/登录|会员专享|付费/.test($item.textContent);
      const getActiveMenu = () => {
        let pausedMenu;
        for (const { $el: $video, nodeCenterX, nodeCenterY } of DouYinElementUtil.getInViewVideo()) {
          const $player = $video.closest(".xgplayer, .douyin-player, .basePlayerContainer");
          if (!$player || $player.closest('[data-e2e="feed-live"]')) continue;
          const $menu = $(menuSelector, $player);
          if (!$menu) continue;
          const $slide =
            $player.closest('[data-e2e="feed-active-video"], [data-e2e="video-detail"], .sliderVideo') ?? $player;
          if (!$slide.contains(document.elementFromPoint(nodeCenterX, nodeCenterY))) continue;
          if ($slide.matches('[data-e2e="feed-active-video"]') || !$video.paused) return $menu;
          pausedMenu ??= $menu;
        }
        return pausedMenu;
      };
      let clip;
      const getClip = ($menu) => {
        const key =
          Array.from($menu.classList).find((name) => name.includes("playclarity-setting-unique-")) ??
          $menu.closest("[data-e2e-vid]")?.getAttribute("data-e2e-vid") ??
          location.href;
        if (clip?.menu !== $menu || clip.key !== key)
          clip = {
            menu: $menu,
            key,
            manual: false,
            target: "",
            attempts: 0,
            retryAt: 0,
          };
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
          .map(($item) => ({
            $item,
            height: getHeight($item.textContent),
            hdr: /HDR/i.test($item.textContent),
          }))
          .filter(({ height }) => height >= 0 && height <= maxHeight)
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
      const manual = domUtils.on(
        document,
        "click",
        optionSelector,
        (event, $item) => {
          if (!event.isTrusted) return;
          const $menu = $item.closest(menuSelector);
          if ($menu && isAvailable($item)) getClip($menu).manual = true;
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
      const playing = domUtils.on(document, "playing", apply, { capture: true });
      const visibility = domUtils.on(document, "visibilitychange", apply);
      apply();
      const timer = window.setInterval(apply, 1e3);
      return [manual.off, playing.off, visibility.off, () => window.clearInterval(timer)];
    },
    chooseVideoRate(rate = "1") {
      const Definition_Key = "player_playbackratio";
      const setRate = function (value = "1") {
        _unsafeWindow.sessionStorage.setItem(Definition_Key, value);
        let isSuccess = false;
        const $$playbackSetting = [
          ...$$("xg-icon.xgplayer-playback-setting"),
          ...$$(".douyin-player-playback-setting"),
        ];
        if (!$$playbackSetting.length) {
          qmsg.default.error("未找到倍速按钮元素");
          return;
        }
        $$playbackSetting.forEach(($playbackSetting) => {
          const $video = DouYinElementUtil.findUpward($playbackSetting, "video");
          if ($video) $video.playbackRate = Number(value);
          const updatePlayBackRatio =
            utils$1.getReactInstance($playbackSetting).reactContainer?.memoizedState?.element?.props?.xgCase
              ?.updatePlayBackRatio;
          if (typeof updatePlayBackRatio === "function") {
            updatePlayBackRatio();
            isSuccess = true;
          }
        });
        if (!isSuccess) qmsg.default.error("设置倍速失败，原因：未找到更新播放倍速的函数");
        else log.success("调用函数设置倍速成功");
        return isSuccess;
      };
      return setRate(rate);
    },
    supportVideoDownloader($parseNode) {
      log.info("视频下载支持");
      const showParseInfoDialog = (data) => {
        let showHTML = "";
        let showParseVideoInfoHTML = "";
        let showParseMusicInfoHTML = "";
        let showParsePictureInfoHTML = "";
        if (data.videoInfo)
          showHTML += `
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
        if (data.videoDownloadInfo) {
          data.videoDownloadInfo.urlInfoList.forEach((downloadInfo) => {
            const { width: videoWidth, height: videoHeight } = downloadInfo;
            const videoQualityInfo = `${videoWidth}x${videoHeight} @${downloadInfo.fps}`;
            let videoQualityTransform = videoWidth.toString();
            const qualityMax = Math.max(videoWidth, videoHeight);
            const qualityMin = Math.min(videoWidth, videoHeight);
            if (qualityMax > 1920 && qualityMin > 1080) {
              if (qualityMax > 7e3 && qualityMax < 9e3) videoQualityTransform = "8K";
              else if (qualityMax > 3500) videoQualityTransform = "4K";
              else if (qualityMax > 2e3) videoQualityTransform = "2K";
              else videoQualityTransform = `${qualityMin}P`;
            } else videoQualityTransform = `${qualityMin}P`;
            let downloadFileName = data.videoDownloadInfo.fileName;
            downloadFileName = transformDownloadFileName(
              {
                quality: videoQualityInfo,
                "quality-t": videoQualityTransform,
              },
              downloadFileName
            );
            downloadFileName = downloadFileName + "." + downloadInfo.format;
            showParseVideoInfoHTML += `
          <div class="dy-link-item">
            <div class="dy-link-item-name">
              <span>清晰度信息：</span>
              <span>${videoQualityInfo} - ${videoQualityTransform}</span>
            </div>
            <div class="dy-link-item-size">
              <span>视频大小：</span>
              <span>${downloadInfo.dataSize ? utils$1.formatByteToSize(downloadInfo.dataSize) : "未知大小"}</span>
            </div>
            <div class="dy-link-item-download-uri">
              <span>下载地址：</span>
              <a href="${downloadInfo.url}" data-format="mp4" data-file-name="${downloadFileName}" download="${downloadFileName}" filename>${downloadInfo.url}</a>
            </div>
            ${
              downloadInfo.backUrl.length
                ? `
              <div class="dy-link-item-back-uri">
                <span>备用地址：</span>
                ${downloadInfo.backUrl
                  .map((url, index) => {
                    return `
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
          if (utils$1.isNotNull(showParseVideoInfoHTML))
            showHTML += `<div class="dy-link-download-wrapper">${showParseVideoInfoHTML}</div>`;
        }
        if (data.musicDownloadInfo) {
          data.musicDownloadInfo.urlInfoList.forEach((downloadInfo) => {
            let downloadFileName = data.musicDownloadInfo.fileName;
            downloadFileName = transformDownloadFileName({}, downloadFileName);
            downloadFileName = downloadFileName + ".mp3";
            showParseMusicInfoHTML += `
          <div class="dy-link-item">
            ${
              utils$1.isNotNull(downloadInfo.album)
                ? `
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
                ? `
              <div class="dy-link-item-back-uri">
                <span>备用地址：</span>
                ${downloadInfo.backUrl
                  .map((url, index) => {
                    return `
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
          if (utils$1.isNotNull(showParseMusicInfoHTML))
            showHTML += `<div class="dy-link-download-wrapper">${showParseMusicInfoHTML}</div>`;
        }
        if (data.pictureDownloadInfo) {
          data.pictureDownloadInfo?.urlInfoList.forEach((downloadInfo, index) => {
            const pictureSizeInfo = `${downloadInfo.width}x${downloadInfo.height}`;
            let downloadFileName = data.pictureDownloadInfo.fileName;
            downloadFileName = transformDownloadFileName(
              {
                quality: pictureSizeInfo,
                "quality-t": pictureSizeInfo,
              },
              downloadFileName
            );
            downloadFileName = downloadFileName + ".png";
            showParsePictureInfoHTML += `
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
                  ? `
              <div class="dy-card_stats" data-video="true" data-index="${index}">
                <span>视频</span>
              </div>  
              `
                  : ""
              }
            </div>
          </div>`;
          });
          if (utils$1.isNotNull(showParsePictureInfoHTML))
            showHTML += `<div class="dy-link-download-wrapper">${showParsePictureInfoHTML}</div>`;
        }
        const $dialog = __pops__.alert({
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
            clickEvent: { toClose: true },
          },
          btn: { ok: { enable: false } },
          width: window.innerWidth > 550 ? "550px" : "88vw",
          height: window.innerHeight > 550 ? "550px" : "80vh",
          drag: true,
          dragLimit: true,
          only: true,
          style: `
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
        domUtils.on(
          $dialog.$pops,
          "click",
          `.dy-card-wrapper:has(.dy-card_stats[data-video][data-index])`,
          (evt, $click) => {
            domUtils.preventEvent(evt);
            const $cardStats = $click.querySelector(".dy-card_stats[data-video][data-index]");
            const index = Number($cardStats.getAttribute("data-index"));
            if (isNaN(index)) {
              qmsg.default.error("未获取到index");
              return;
            }
            const pictureInfo = data.pictureDownloadInfo.urlInfoList[index];
            if (pictureInfo == null) {
              qmsg.default.error("未获取到图片信息");
              return;
            }
            const clonePictureInfo = structuredClone(pictureInfo);
            const video = clonePictureInfo.video;
            clonePictureInfo.video = [];
            showParseInfoDialog({
              isFromNetWork: data.isFromNetWork,
              videoInfo: data.videoInfo,
              videoDownloadInfo: {
                fileName: data.videoDownloadInfo?.fileName,
                urlInfoList: video,
              },
              pictureDownloadInfo: {
                fileName: data.pictureDownloadInfo?.fileName,
                urlInfoList: [clonePictureInfo],
              },
            });
          },
          {
            capture: true,
            overrideTarget: false,
          }
        );
        domUtils.on(
          $dialog.$pops,
          "click",
          "a",
          (evt, $click) => {
            domUtils.preventEvent(evt);
            const url = $click.getAttribute("href");
            let fileName = $click.getAttribute("data-file-name");
            const isSupport_GM_download = function () {
              try {
                return typeof _GM_download === "function";
              } catch (error) {
                log.error(error);
                return false;
              }
            };
            if (Panel.getValue("dy-video-popupDownloadRenameFileName")) {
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
            let abortDownload = null;
            let isSuccessDownload = false;
            let isDownloadEnd = false;
            let downloadingQmsg = qmsg.default.loading("下载中...", {
              showClose: true,
              onClose() {
                if (!isSuccessDownload && typeof abortDownload === "function") abortDownload();
              },
            });
            let result = _GM_download({
              url,
              name: fileName,
              headers: { Referer: window.location.href },
              onload() {
                isSuccessDownload = true;
                downloadingQmsg.close();
                qmsg.default.success(`下载 ${fileName} 已完成`);
              },
              onprogress(details) {
                if (typeof details === "object" && "loaded" in details && "total" in details && !isDownloadEnd) {
                  const formatProgressNum = ((details.loaded / details.total) * 100).toFixed(2);
                  downloadingQmsg.setText(`下载中...${formatProgressNum}%`);
                  if (details.loaded === details.total) isDownloadEnd = true;
                }
              },
              onerror(error) {
                downloadingQmsg.close();
                log.error("下载失败error👉", error);
                if (typeof error === "object" && error["error"])
                  qmsg.default.error(`下载 ${fileName} 失败或已取消 原因：${error["error"]}`, { timeout: 6e3 });
                else qmsg.default.error(`下载 ${fileName} 失败或已取消`);
              },
              ontimeout() {
                downloadingQmsg.close();
                qmsg.default.error(`下载 ${fileName} 请求超时`);
              },
            });
            if (typeof result === "object" && result != null && "abort" in result) abortDownload = result.abort;
          },
          {
            capture: true,
            overrideTarget: false,
          }
        );
      };
      const transformDownloadFileName = (
        data,
        fileNameTemplate = Panel.getValue("dy-video-parseVideo-downloadFileName")
      ) => {
        for (const key in data) {
          if (!Reflect.has(data, key)) continue;
          const value = data[key];
          if (value == null) continue;
          const valueStr = value?.toString();
          fileNameTemplate = fileNameTemplate.replace(`{${key}}`, valueStr);
        }
        fileNameTemplate = fileNameTemplate.replaceAll(
          /[:?"*<>|~/\\\u{1}-\u{1f}\u{7f}\u{80}-\u{9f}\p{Cf}\p{Cn}]|^[.\u{0}\p{Zl}\p{Zp}\p{Zs}]|[.\u{0}\p{Zl}\p{Zp}\p{Zs}]$|^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?=\.|$)/giu,
          "_"
        );
        return fileNameTemplate;
      };
      const addDownloadButton = () => {
        const downloadButtonClassName = "gm-video-download-btn";
        const createButton = (isDyPlayer) => {
          const $btn = domUtils.createElement(isDyPlayer ? "dy-icon" : "xg-icon", {
            className: downloadButtonClassName,
            innerHTML: `
          <div class="xgplayer-icon ${isDyPlayer ? "douyin-player-icon" : ""}" style="display: flex;">
            <span role="img" class="semi-icon semi-icon-default">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="1em" height="1em" style="font-size: 1.2em;">
                <path fill="currentColor" d="M28,22v6H4v-6H2v8h28V22H28z M17,19.33L17,5h-2v14.33L11.59,15.91l-1.41,1.41l6,6 l6-6l-1.41-1.41L17,19.33z"/>
              </svg>
            </span>
          </div>
          <div class="xg-tips">下载${
            DouYinVideoPlayerShortCut.shortCut.hasOption("dy-video-shortcut-parseVideo")
              ? `<span class="shortcutKey" style="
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
            $btn.querySelector(".xg-tips").remove();
            const $icon = $btn.querySelector(".xgplayer-icon");
            $btn.style.display = "flex";
            $btn.style.alignItems = "center";
            $icon.style.height = "auto";
            $icon.style.lineHeight = "unset";
          }
          return $btn;
        };
        const lockFn = new utils$1.LockFunction(() => {
          if (DouYinRouter.isLive()) return;
          $$(
            `.basePlayerContainer xg-right-grid:not(:has(>:first-child[class*="${downloadButtonClassName}"]))`
          ).forEach(($xgRightGrid) => {
            let $btn = $xgRightGrid.querySelector(".gm-video-download-btn");
            if (!$btn) {
              $btn = createButton(false);
              domUtils.on($btn, "click", async (event) => {
                domUtils.preventEvent(event);
                await onClick($btn);
              });
            }
            domUtils.prepend($xgRightGrid, $btn);
          });
          $$(
            `.basePlayerContainer .douyin-player-controls-right:not(:has(>:first-child[class*="${downloadButtonClassName}"]))`
          ).forEach(($playerControlsRight) => {
            let $btn = $playerControlsRight.querySelector(".gm-video-download-btn");
            if (!$btn) {
              $btn = createButton(true);
              domUtils.on($btn, "click", async (event) => {
                domUtils.preventEvent(event);
                await onClick($btn);
              });
            }
            domUtils.prepend($playerControlsRight, $btn);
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
        return {
          off() {
            observer.disconnect();
            domUtils.remove(`.${downloadButtonClassName}`);
          },
        };
      };
      const onClick = ($click) => {
        if ($click.closest('[data-e2e="feed-live"]')) {
          qmsg.default.error("无法解析直播video的下载信息");
          return;
        }
        const parentReactFilber = utils$1.getReactInstance($click?.parentElement)?.reactFiber;
        const $basePlayerContainer = $click.closest(".basePlayerContainer");
        const basePlayerContainerReactFiber = utils$1.getReactInstance($basePlayerContainer)?.reactFiber;
        if (!parentReactFilber && !basePlayerContainerReactFiber) {
          log.error($click, parentReactFilber, $basePlayerContainer, basePlayerContainerReactFiber);
          qmsg.default.error("获取rectFiber属性失败");
          return;
        }
        try {
          const awemeInfo = utils$1.queryProperty(parentReactFilber || basePlayerContainerReactFiber, (target) => {
            if (typeof target.memoizedProps === "object" && target.memoizedProps != null) {
              if (typeof target.memoizedProps.awemeInfo === "object" && target.memoizedProps.awemeInfo != null)
                return {
                  isFind: true,
                  data: target.memoizedProps.awemeInfo,
                };
              else if (typeof target.return === "object" && target.return != null)
                return {
                  isFind: false,
                  data: target.return,
                };
              else
                return {
                  isFind: false,
                  data: null,
                };
            } else
              return {
                isFind: false,
                data: null,
              };
          });
          if (!awemeInfo) {
            log.error($click, parentReactFilber, basePlayerContainerReactFiber);
            qmsg.default.error("获取awemeInfo属性失败");
            return;
          }
          log.info("DOM上的的awemeInfo：", awemeInfo);
          let transformAwemeInfo;
          let isFromNetWork = false;
          const transformAwemeInfoWithDOM = new DouYinVideoFilterBase().parseAwemeInfoDictData(awemeInfo, "dom", true);
          log.info("DOM上解析出的transformAwemeInfo：", transformAwemeInfoWithDOM);
          if (
            typeof transformAwemeInfoWithDOM.awemeId === "string" &&
            DouYinVideoFilter.$data.networkAwemeInfoMap.has(transformAwemeInfoWithDOM.awemeId)
          ) {
            isFromNetWork = true;
            const awemeInfoMapData = DouYinVideoFilter.$data.networkAwemeInfoMap.get(transformAwemeInfoWithDOM.awemeId);
            transformAwemeInfo = awemeInfoMapData.transformAwemeInfo;
            log.info(`网络请求的awemeInfo: `, awemeInfoMapData.awemeInfo);
            log.info(`网络请求解析出的transformAwemeInfo: `, awemeInfoMapData.transformAwemeInfo);
          } else transformAwemeInfo = transformAwemeInfoWithDOM;
          if (transformAwemeInfo.nickname == null) transformAwemeInfo.nickname = "未知作者";
          if (transformAwemeInfo.desc == null) transformAwemeInfo.desc = "未知视频文案";
          let videoDownloadUrlList = [];
          let musicDownloadUrlList = [];
          let pictureDownloadUrlList = [];
          videoDownloadUrlList = videoDownloadUrlList.concat(
            transformAwemeInfo.videoBitRateList.map((it) => {
              return it;
            })
          );
          if (typeof transformAwemeInfo.musicUrl === "string" && utils$1.isNotNull(transformAwemeInfo.musicUrl))
            musicDownloadUrlList.push({
              url: transformAwemeInfo.musicUrl,
              author: transformAwemeInfo.musicAuthor,
              album: transformAwemeInfo.musicAlbum,
              title: transformAwemeInfo.musicTitle,
              duration: transformAwemeInfo.musicDuration,
              backUrl: transformAwemeInfo.musicBackUrlList,
            });
          if (Array.isArray(transformAwemeInfo?.pictureList) && transformAwemeInfo.pictureList.length)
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
          if (!videoDownloadUrlList.length && !pictureDownloadUrlList.length) {
            qmsg.default.error("未解析出有效的资源信息");
            return;
          }
          const downloadTime = utils$1.formatTime(void 0, "yyyy-MM-dd_HH:mm:ss");
          const videoOrPictureTransformOption = {
            downloadTime,
            uid: transformAwemeInfo.uid,
            nickname: transformAwemeInfo.nickname,
            desc: transformAwemeInfo.desc,
            awemeId: transformAwemeInfo.awemeId,
            originDesc: transformAwemeInfo.originDesc,
          };
          const videoDownloadFileName = transformDownloadFileName(videoOrPictureTransformOption);
          const pictureDownloadFileName = transformDownloadFileName(videoOrPictureTransformOption);
          const musicDownloadFileName = transformDownloadFileName(
            {
              album: transformAwemeInfo.musicAlbum,
              author: transformAwemeInfo.musicAuthor,
              title: transformAwemeInfo.musicTitle,
              duration: transformAwemeInfo.musicDuration,
              downloadTime,
            },
            Panel.getValue("dy-video-parseVideoMusic-downloadFileName")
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
          qmsg.default.error("解析视频失败：" + error.message);
        }
      };
      if ($parseNode) onClick($parseNode);
      else {
        const listener = domUtils.on(
          document,
          "click",
          'div[data-e2e="video-share-container"] div[data-inuser="false"] button + div',
          (evt, $click) => {
            domUtils.preventEvent(evt);
            onClick($click);
          },
          { capture: true }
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
    hookCopyLinkButton() {
      log.info("修改页面的分享-复制链接");
      return [
        domUtils.on(
          document,
          "click",
          'div[data-e2e="video-share-container"] div[data-inuser="false"] button:contains("复制链接")',
          (event, selectorTarget) => {
            domUtils.preventEvent(event);
            const $click = selectorTarget;
            const rectFiber = utils$1.getReactInstance($click.parentElement)?.reactFiber;
            if (!rectFiber) {
              qmsg.default.error("获取rectFiber属性失败");
              return;
            }
            const awemeInfo = rectFiber?.return?.return?.memoizedProps?.awemeInfo;
            if (awemeInfo == null || typeof awemeInfo !== "object") {
              qmsg.default.error("获取awemeInfo属性失败");
              return;
            }
            log.info(`视频awemeInfo：`, awemeInfo);
            let shareUrl = awemeInfo?.shareInfo?.shareUrl;
            if (typeof shareUrl !== "string") {
              qmsg.default.error("获取shareUrl属性失败");
              return;
            }
            log.info(`视频链接：` + shareUrl);
            try {
              const shareUrlInst = new URL(shareUrl);
              shareUrlInst.search = "";
              shareUrl = shareUrlInst.toString();
              log.info(`去除search参数后的链接：` + shareUrl);
            } catch {}
            utils$1.copy(shareUrl).then((copyFlag) => {
              let toast = rectFiber?.return?.return?.memoizedProps?.toast;
              if (copyFlag) {
                toast = typeof toast === "function" ? toast : qmsg.default.success;
                toast("已复制链接");
              } else {
                toast = typeof toast === "function" ? toast : qmsg.default.error;
                toast("复制链接失败");
              }
            });
          },
          {
            capture: true,
            overrideTarget: false,
          }
        ).off,
      ];
    },
    changeBackgroundColor(color) {
      log.info("修改视频背景颜色");
      return addStyle(`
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
    autoHideBottomControls(value) {
      log.info(`自动隐藏视频底部的控件`);
      const hideConfig = {
        info: () =>
          DouYinVideoElementAutoHide(
            "dy-video-autoHideBottomControls-delayTime",
            [
              "div:has(>#video-info-wrap)",
              ".player-position-box-bottom",
              '.douyin-player > div:has([aria-label*="直播"])',
            ],
            false
          ),
        controls: () =>
          DouYinVideoElementAutoHide("dy-video-autoHideBottomControls-delayTime", [
            "xg-controls.xgplayer-controls",
            ".douyin-player-controls",
          ]),
      };
      if (value === "info") return hideConfig.info();
      else if (value === "controls") return hideConfig.controls();
      else if (value === "info-controls")
        return [
          hideConfig.info(),
          hideConfig.controls(),
          addStyle(`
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
    },
    rightToolBarAutoHide() {
      log.info(`自动隐藏右侧工具栏`);
      const result = DouYinVideoElementAutoHide("dy-video-rightToolBarAutoHide-delayTime", [
        ".positionBox",
        '[data-e2e="feed-live"] .douyin-player > div:has(svg path[d="M13.556 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM19.778 17.778a1.778 1.778 0 1 1-3.556 0 1.778 1.778 0 0 1 3.556 0zM24.222 19.556a1.778 1.778 0 1 0 0-3.556 1.778 1.778 0 0 0 0 3.556z"])',
      ]);
      result.push(
        addStyle(`
			.positionBox{
				transition: opacity 0.5s;
			}
		  `)
      );
      return result;
    },
    waitToRemovePauseDialog() {
      log.info("监听信息区域【长时间无操作，已暂停播放】弹窗");
      const checkDialogToClose = ($ele) => {
        const eleText = domUtils.text($ele);
        if (eleText.includes("长时间无操作") && eleText.includes("暂停播放")) {
          qmsg.default.info(`出现【长时间无操作，已暂停播放】弹窗`);
          const $rect = utils$1.getReactInstance($ele);
          if (typeof $rect.reactProps === "object" && $rect.reactProps != null) {
            const closeDialogFn = utils$1.queryProperty($rect.reactProps, (obj) => {
              if (typeof obj?.["props"]?.["onClose"] === "function")
                return {
                  isFind: true,
                  data: obj["props"]["onClose"],
                };
              else {
                const children = obj?.["props"]?.["children"] ?? obj?.["children"];
                return {
                  isFind: false,
                  data: Array.isArray(children) ? children[0] : children,
                };
              }
            });
            if (typeof closeDialogFn === "function") {
              closeDialogFn();
              qmsg.default.success(`调用函数关闭【长时间无操作，已暂停播放】弹窗`);
            }
          }
        }
      };
      const waitToRemovePauseDialog = Panel.getDynamicValue("dy-video-waitToRemovePauseDialog");
      const lockFn = new utils$1.LockFunction(() => {
        if (!waitToRemovePauseDialog.value) return;
        [
          ...Array.from($$(`.basePlayerContainer xg-bar.xg-right-bar + div`)),
          ...Array.from($$(`.basePlayerContainer div:has(>div):contains("长时间无操作")`)),
        ].forEach(($elementTiming) => {
          checkDialogToClose($elementTiming);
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
          observer?.disconnect();
        },
        waitToRemovePauseDialog.destory,
      ];
    },
    removeStyleBottom() {
      log.info(`移除video的bottom偏移`);
      return addStyle(`
			div:has( > div > pace-island > #video-info-wrap ),
			xg-video-container.xg-video-container,
      .douyin-player-video-container{
				bottom: 0 !important;
			}
		`);
    },
    disableRightToolbarTransform() {
      log.info(`禁用右侧工具栏的transform`);
      return addStyle(`
			.basePlayerContainer .positionBox{
				transform: unset !important;
			}
		`);
    },
    objectFit(value) {
      if (!["fill", "contain", "cover", "none", "scale-down"].includes(value)) return;
      log.info(`自定义video object-fit`);
      return addStyle(`
		.xgplayer video,
    .douyin-player video {
			object-fit: ${value};
		}
		`);
    },
    playbackrate(rate) {
      log.info(`自定义播放倍速：${rate}`);
      const lockFn = new utils$1.LockFunction(() => {
        if (DouYinRouter.isLive()) return;
        this.chooseVideoRate(rate);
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
          observer?.disconnect();
        },
        () => {
          this.chooseVideoRate("1");
        },
      ];
    },
    allowSelectTitleText() {
      log.info(`解除视频文案复制限制`);
      const listener = domUtils.on(
        document,
        ["pointerdown", "pointerup"],
        '.video-info-detail[data-e2e="video-info"] .title[data-e2e="video-desc"]',
        (evt) => {
          domUtils.preventEvent(evt, true);
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
      return [
        addStyle(`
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
    playerCollectShowScroll() {
      log.info(`收藏夹显示滚动条`);
      return addStyle(`
      [data-e2e="video-player-collect"] + div div:has(>.semi-radioGroup),
      [data-e2e="video-player-collect"] + div div:has(>div>.semi-checkbox){
        scrollbar-width: thin !important;
      }
    `);
    },
    commentTimeJump() {
      log.info(`评论区时间可跳转`);
      const transformTime = (time) => {
        const timeArr = time.split(":");
        if (timeArr.length !== 2 && timeArr.length !== 3) return;
        const second = parseInt(timeArr[timeArr.length - 1]);
        const minute = parseInt(timeArr[timeArr.length - 2]);
        return (timeArr.length === 3 ? parseInt(timeArr[0]) : 0) * 60 * 60 + minute * 60 + second;
      };
      const timePatterns = [/(\d{1,2}:[0-5][0-9]:[0-5][0-9])/g, /([0-5]{0,1}[0-9]:[0-5][0-9])/g];
      const processCommentElement = ($comment) => {
        if ($comment.hasAttribute("data-dy-time-processed")) return;
        $comment.setAttribute("data-dy-time-processed", "true");
        const walker = document.createTreeWalker($comment, NodeFilter.SHOW_TEXT, {
          acceptNode: (node) => {
            const text = node.textContent || "";
            const result = timePatterns.some((pattern) => pattern.test(text))
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_REJECT;
            if (result === NodeFilter.FILTER_ACCEPT) {
              if (node.parentElement?.closest("[data-click-from='title']")) return NodeFilter.FILTER_REJECT;
            }
            return result;
          },
        });
        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) textNodes.push(node);
        textNodes.forEach((textNode) => {
          let originalText = textNode.textContent || "";
          let hasTimeMatch = false;
          let processedText = originalText;
          timePatterns.forEach((pattern) => {
            processedText = processedText.replace(pattern, (match) => {
              const timestamp = transformTime(match);
              if (typeof timestamp === "number" && !isNaN(timestamp)) {
                hasTimeMatch = true;
                return `<span class="dy-comment-time" data-time="${timestamp}" data-type="gm-script">${match}</span>`;
              }
              return match;
            });
          });
          if (hasTimeMatch && processedText !== originalText) {
            const wrapper = domUtils.createElement("span", { innerHTML: processedText });
            const parent = textNode.parentNode;
            if (parent) parent.replaceChild(wrapper, textNode);
          }
        });
      };
      const handleTimeClick = (event, $click) => {
        domUtils.preventEvent(event);
        const timeStr = $click.getAttribute("data-time") || "0";
        const jumpTimeDuration = parseInt(timeStr);
        if (!isNaN(jumpTimeDuration) && jumpTimeDuration >= 0) {
          let $video = null;
          if (DouYinRouter.isVideo()) {
            const $videoContainer = $click.closest('[data-e2e="video-detail"]');
            if (!$videoContainer) {
              qmsg.default.error("未找到视频容器");
              return;
            }
            $video = $videoContainer.querySelector('[data-e2e="player-container"] video');
          } else {
            const $videoContainer = $click.closest(".sliderVideo") || $click.closest('[data-e2e="feed-active-video"]');
            if (!$videoContainer) {
              qmsg.default.error("未找到视频容器");
              return;
            }
            $video = $videoContainer.querySelector("video");
          }
          if (!$video) {
            qmsg.default.error("未找到视频元素");
            return;
          }
          $video.currentTime = jumpTimeDuration;
          const jumpTimeDurationStr = DouYinUtils.parseDuration(jumpTimeDuration);
          if (jumpTimeDuration > $video.duration)
            log.error(`该跳转时间超出视频最大播放时长: ${timeStr} => ${jumpTimeDurationStr}`);
          else log.info(`跳转时间至: ${timeStr} => ${jumpTimeDurationStr}`);
        }
      };
      const listener = domUtils.on(document, "click", ".dy-comment-time", handleTimeClick, {
        capture: true,
        overrideTarget: false,
      });
      const lockFn = new utils$1.LockFunction(() => {
        if (DouYinRouter.isLive()) return;
        $$('[data-e2e="comment-item"]:not([data-dy-time-processed])').forEach(($commentItem) => {
          processCommentElement($commentItem);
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
        addStyle(`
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
            domUtils.html($time, domUtils.text($time));
          });
        },
      ];
    },
    showCompleteLikeCommentCollectShareCount() {
      log.info(`显示点赞、评论、收藏、分享的具体数量`);
      const lockFn = new utils$1.LockFunction(() => {
        [...$$(".basePlayerContainer:not([data-show-full-count])")].forEach(($basePlayerContainer) => {
          $basePlayerContainer.setAttribute("data-show-full-count", "true");
          if (!$basePlayerContainer) return;
          const basePlayerContainerReactFiber = utils$1.getReactInstance($basePlayerContainer)?.reactFiber;
          if (!basePlayerContainerReactFiber) {
            log.error("获取rectFiber属性失败", {
              $basePlayerContainer,
              basePlayerContainerReactFiber,
            });
            return;
          }
          const awemeInfo = utils$1.queryProperty(basePlayerContainerReactFiber, (target) => {
            if (typeof target.memoizedProps === "object" && target.memoizedProps != null) {
              if (typeof target.memoizedProps.awemeInfo === "object" && target.memoizedProps.awemeInfo != null)
                return {
                  isFind: true,
                  data: target.memoizedProps.awemeInfo,
                };
              else if (typeof target.return === "object" && target.return != null)
                return {
                  isFind: false,
                  data: target.return,
                };
              else
                return {
                  isFind: false,
                  data: null,
                };
            } else
              return {
                isFind: false,
                data: null,
              };
          });
          if (!awemeInfo) {
            log.error("获取awemeInfo属性失败", {
              $basePlayerContainer,
              basePlayerContainerReactFiber,
            });
            return;
          }
          let transformAwemeInfo;
          const transformAwemeInfoWithDOM = new DouYinVideoFilterBase().parseAwemeInfoDictData(awemeInfo, "dom", true);
          if (
            typeof transformAwemeInfoWithDOM.awemeId === "string" &&
            DouYinVideoFilter.$data.networkAwemeInfoMap.has(transformAwemeInfoWithDOM.awemeId)
          )
            transformAwemeInfo = DouYinVideoFilter.$data.networkAwemeInfoMap.get(
              transformAwemeInfoWithDOM.awemeId
            ).transformAwemeInfo;
          else transformAwemeInfo = transformAwemeInfoWithDOM;
          if (transformAwemeInfo.nickname == null) transformAwemeInfo.nickname = "未知作者";
          if (transformAwemeInfo.desc == null) transformAwemeInfo.desc = "未知视频文案";
          let $digg, $comment, $collect, $share;
          if (DouYinRouter.isVideo()) {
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
            $digg = $basePlayerContainer.querySelector('[data-e2e="video-player-digg"] > div:last-child:not(:has(>*))');
            $comment = $basePlayerContainer.querySelector(
              '[data-e2e="feed-comment-icon"] > div:last-child:not(:has(>*))'
            );
            $collect = $basePlayerContainer.querySelector(
              '[data-e2e="video-player-collect"] > div:last-child:not(:has(>*))'
            );
            $share = $basePlayerContainer.querySelector(
              '[data-e2e="video-player-share"] > div:last-child:not(:has(>*))'
            );
          }
          if ($digg) domUtils.text($digg, transformAwemeInfo.diggCount);
          if ($comment) domUtils.text($comment, transformAwemeInfo.commentCount);
          if ($collect) domUtils.text($collect, transformAwemeInfo.collectCount);
          if ($share) domUtils.text($share, transformAwemeInfo.shareCount);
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
      return () => {
        observer.disconnect();
      };
    },
  };
  var DouYinLiveBlock_ChatRoom = {
    init() {
      Panel.execMenuOnce("live-shieldChatRoom", () => {
        return this.shieldChatRoom();
      });
      Panel.execMenuOnce("live-shielChatRoomVipSeats", () => {
        return this.shielChatRoomVipSeats();
      });
      Panel.execMenuOnce("live-shieldDoubleScreen", () => {
        return this.shieldDoubleScreen();
      });
      Panel.execMenuOnce("dy-live-shieldUserLevelIcon", () => {
        return this.shieldUserLevelIcon();
      });
      Panel.execMenuOnce("dy-live-shieldUserVIPIcon", () => {
        return this.shieldUserVIPIcon();
      });
      Panel.execMenuOnce("dy-live-shieldUserFansIcon", () => {
        return this.shieldUserFansIcon();
      });
      Panel.execMenuOnce("dy-live-shieldMessage", () => {
        return this.shieldMessage();
      });
      Panel.execMenuOnce("dy-live-blockBottomArea", () => {
        return this.blockBottomArea();
      });
    },
    shieldChatRoom() {
      log.info("【屏蔽】评论区（聊天室）");
      return [
        addBlockCSS("#chatroom", "#RightBackgroundLayout"),
        addStyle(`
            div[data-e2e="living-container"],
            div[data-e2e="living-container"] > div{
                margin-bottom: 0px !important;
            }`),
      ];
    },
    shieldDoubleScreen() {
      log.info("【屏蔽】副屏");
      return [addBlockCSS("#double_screen")];
    },
    shielChatRoomVipSeats() {
      log.info("【屏蔽】评论区的贵宾席");
      return [
        addBlockCSS(
          "#chatroom > div > div:has(#audiencePanelScrollId)",
          '#chatroom > div > div:has([data-e2e="live-room-audience"])',
          '#chatroom > pace-island > div > div:has([data-e2e="live-room-audience"])'
        ),
      ];
    },
    shieldUserLevelIcon() {
      log.info("【屏蔽】用户等级图标");
      return [
        addBlockCSS('#chatroom .webcast-chatroom___item *:has(>img[src*="level"])'),
        addBlockCSS('#chatroom .webcast-chatroom___item *:has(>img[src*="aweme_grade_buff"])'),
        addBlockCSS('#chatroom .webcast-chatroom___item *:has(>img[src*="league"])'),
      ];
    },
    shieldUserVIPIcon() {
      log.info("【屏蔽】VIP图标");
      return [addBlockCSS('#chatroom .webcast-chatroom___item *:has(>img[src*="subscribe"])')];
    },
    shieldUserFansIcon() {
      log.info("【屏蔽】粉丝牌");
      return [
        addBlockCSS(
          '#chatroom .webcast-chatroom___item span:has(>div[style*="fansclub"])',
          '#chatroom .webcast-chatroom___item *:has(>img[src*="fansclub"])'
        ),
      ];
    },
    shieldMessage() {
      log.info("【屏蔽】信息播报");
      return [
        addBlockCSS(
          "#chatroom .webcast-chatroom___bottom-message",
          `#chatroom > div > div> pace-island:has([style*="new_grade_enter"])`,
          '#chatroom > div > div> div:has([style*="new_grade_enter"])',
          '#chatroom > div > div> div:has([style*="/enter"])'
        ),
      ];
    },
    blockBottomArea() {
      log.info("【屏蔽】底部遮挡区域");
      return addStyle(`
      .webcast-chatroom___list{
        clip-path: none !important;
      }
    `);
    },
  };
  var DouYinLiveBlock_VideoAreaRightMenu = {
    init() {
      Panel.execMenuOnce("dy-live-blockVideoRightMenu-downloadClient", () => {
        return this.blockDownloadClient();
      });
    },
    blockDownloadClient() {
      log.info(`【屏蔽】右键菜单-下载客户端`);
      return [addBlockCSS('.__menu_container_className:has(>a[href*="douyin-pc-web"])')];
    },
  };
  var DouYinLiveBlock = {
    init() {
      Panel.execMenuOnce("live-shieldGiftColumn", () => {
        return this.shieldGiftColumn();
      });
      Panel.execMenuOnce("live-shieldTopToolBarInfo", () => {
        return this.shieldTopToolBarInfo();
      });
      Panel.execMenuOnce("live-shieldGiftEffects", () => {
        return this.shieldGiftEffects();
      });
      Panel.execMenuOnce("live-shieldLucky", () => {
        return this.shieldLucky();
      });
      Panel.execMenuOnce("live-shielYellowCar", () => {
        return this.shieldYellowCar();
      });
      Panel.execMenuOnce("live-shieldDanmuku", () => {
        return this.shieldDanmu();
      });
      Panel.execMenuOnce("live-block-exhibition-banner-dylive-tooltip", () => {
        return this.block_exhibition_banner_dylive_tooltip();
      });
      DouYinLiveBlock_ChatRoom.init();
      DouYinLiveBlock_VideoAreaRightMenu.init();
    },
    shieldGiftColumn() {
      log.info("【屏蔽】底部的礼物栏");
      const result = [
        addBlockCSS(
          'div[data-e2e="living-container"] [id^="living_room_player_container"] > :last-child:has(.gitBarOptimizeEnabled )',
          'div[data-e2e="living-container"] >div> div:has(>pace-island >.gitBarOptimizeEnabled)',
          'div[data-e2e="living-container"] xg-controls > div:has(div[data-e2e="gifts-container"]):not(:has(video))',
          "#BottomLayout:not([data-multi-camera])",
          ".douyin-player .douyin-player-controls >div:nth-child(2):has(> .gitBarOptimizeEnabled )",
          `[data-e2e="living-container"] >div div:has(>pace-island>.gitBarOptimizeEnabled)`
        ),
        addStyle(`
      /* 去除全屏状态下的礼物栏后，上面的工具栏bottom也去除 */
      div[data-e2e="living-container"] xg-controls xg-inner-controls:has(+div div[data-e2e="gifts-container"]){
          bottom: 0 !important;
      }`),
      ];
      domUtils.waitNode("#BottomLayout:contains('多机位')", 1e4).then(($el) => {
        if (!$el) return;
        domUtils.attr($el, "data-multi-camera", "true");
        result.push(addBlockCSS("#BottomLayout[data-multi-camera] .gitBarOptimizeEnabled"));
      });
      return result;
    },
    shieldTopToolBarInfo() {
      log.info("【屏蔽】顶栏信息");
      return [
        addBlockCSS(
          'div[data-e2e="living-container"] div[id*="living_room_player_container"] > pace-island[id^="island_"]',
          'div[data-e2e="living-container"] div[id*="living_room_player_container"] >div>div>pace-island[id^="island_"]:has(.__isFullPlayer)',
          'div[data-e2e="living-container"] xg-bar.xg-top-bar',
          "#HeaderLayout",
          ".douyin-player .douyin-player-top-bar"
        ),
        addStyle(`
				/* 去除屏蔽顶部后直播的video偏移 */
				#PlayerLayout [id^="living_player_containerdouyin-player"]{
					padding-top: 0 !important;
				}
			`),
      ];
    },
    shieldGiftEffects() {
      log.info("【屏蔽】礼物特效");
      return [addBlockCSS("#GiftTrayLayout", "#GiftEffectLayout", "#GiftMenuLayout", 'div[id^="gift_effect_bg_"]')];
    },
    shieldLucky() {
      log.info("【屏蔽】福袋");
      return [
        addBlockCSS(
          '.basicPlayer[data-e2e="basicPlayer"] > pace-island[id^="island_"]:has(.ShortTouchContainer):has(>div > div:not([class*="video_layout_container"]) > div)',
          "#ShortTouchLayout x-view",
          "#ShortTouchLayout .ShortTouchContainer"
        ),
      ];
    },
    shieldYellowCar() {
      log.info("【屏蔽】小黄车");
      return [
        addBlockCSS(
          'div[id^="living_room_player_container"] .basicPlayer  > div:has(div[data-e2e="yellowCart-container"])',
          "#EcmoCardLayout"
        ),
      ];
    },
    shieldDanmu() {
      log.info("屏蔽弹幕");
      return [addBlockCSS("xg-danmu.xgplayer-danmu", "#DanmakuLayout")];
    },
    block_exhibition_banner_dylive_tooltip() {
      log.info(`【屏蔽】点亮展馆帮主播集星`);
      return [addBlockCSS('[data-e2e="exhibition-banner"] .dylive-tooltip')];
    },
  };
  var DouYinLiveDanmaku = {
    init() {
      Panel.execMenu("dy-live-danmaku-block-gift", () => {
        return this.blockGift();
      });
      Panel.execMenu("dy-live-danmaku-block-lucky-bag", () => {
        return this.blockLuckyBag();
      });
    },
    blockGift() {
      log.info(`【屏蔽】送礼信息`);
      ReactUtils.waitReactPropsToSet('[data-e2e="danmaku-setting-icon"]', "reactProps", {
        check(reactPropInst, $el) {
          return typeof reactPropInst?.onMouseEnter === "function" && typeof reactPropInst?.onMouseLeave === "function";
        },
        set(reactPropInst, $el) {
          log.info(`【屏蔽】送礼信息-弹出弹幕设置面板`);
          const onMouseEnter = reactPropInst.onMouseEnter;
          const onMouseLeave = reactPropInst.onMouseLeave;
          onMouseEnter();
          domUtils
            .waitNode(
              () =>
                domUtils.selector(
                  'xpath://div[@data-e2e="danmaku-setting-icon"]/following::span[contains(text(),"送礼信息")]'
                ),
              2e3
            )
            .then(($el) => {
              try {
                if (!$el) {
                  log.error(`【屏蔽】送礼信息-未找到送礼信息按钮`);
                  return;
                }
                const $next = domUtils.next($el);
                if (!$next) {
                  log.error(`【屏蔽】送礼信息-未找到送礼信息的Checkbox按钮`);
                  return;
                }
                const rect = utils$1.getReactInstance($next);
                const onClick = rect?.reactFiber?.child?.child?.memoizedProps?.onClick;
                const checked = rect?.reactFiber?.child?.memoizedProps?.checked;
                if (typeof checked === "boolean" && checked && typeof onClick === "function") {
                  log.success(`点击关闭 送礼信息`);
                  onClick();
                }
              } catch (error) {
                log.error(error);
              } finally {
                onMouseLeave();
              }
            });
        },
      });
    },
    blockLuckyBag() {
      log.info(`【屏蔽】福袋口令`);
      ReactUtils.waitReactPropsToSet('[data-e2e="danmaku-setting-icon"]', "reactProps", {
        check(reactPropInst, $el) {
          return typeof reactPropInst?.onMouseEnter === "function" && typeof reactPropInst?.onMouseLeave === "function";
        },
        set(reactPropInst, $el) {
          log.info(`【屏蔽】福袋口令-弹出弹幕设置面板`);
          const onMouseEnter = reactPropInst.onMouseEnter;
          const onMouseLeave = reactPropInst.onMouseLeave;
          onMouseEnter();
          domUtils
            .waitNode(
              () =>
                domUtils.selector(
                  'xpath://div[@data-e2e="danmaku-setting-icon"]/following::span[contains(text(),"福袋口令")]'
                ),
              2e3
            )
            .then(($el) => {
              try {
                if (!$el) {
                  log.error(`【屏蔽】福袋口令-未找到福袋口令按钮`);
                  return;
                }
                const $next = domUtils.next($el);
                if (!$next) {
                  log.error(`【屏蔽】福袋口令-未找到福袋口令的Checkbox按钮`);
                  return;
                }
                const rect = utils$1.getReactInstance($next);
                const onClick = rect?.reactFiber?.child?.child?.memoizedProps?.onClick;
                const checked = rect?.reactFiber?.child?.memoizedProps?.checked;
                if (typeof checked === "boolean" && checked && typeof onClick === "function") {
                  log.success(`福袋口令：点击关闭`);
                  onClick();
                }
              } catch (error) {
                log.error(error);
              } finally {
                onMouseLeave();
              }
            });
        },
      });
    },
  };
  var DouYinLiveShortCut = {
    shortCut: new ShortCut("live-short-cut"),
    $data: { blockChatRoom: false },
    init() {
      this.shortCut.initGlobalKeyboardListener(this.getShortCutOptions(), {
        capture: true,
        beforeCallBack() {
          if (!DouYinRouter.isLive()) return false;
          return { onlyStopPropagation: true };
        },
      });
    },
    getShortCutOptions() {
      return {
        "live-shieldTopToolBarInfo": {
          callback(key) {
            log.info("快捷键 ==> 【屏蔽】顶栏信息");
            const enable = Panel.getValue(key);
            Panel.setValue(key, !enable);
          },
        },
        "dy-live-block-chatroom": {
          callback() {
            log.info("快捷键 ==> 【屏蔽】聊天室");
            const KEY = "live-shieldChatRoom";
            const enable = Panel.getValue(KEY);
            Panel.setValue(KEY, !enable);
          },
        },
        "dy-live-shieldGiftEffects": {
          callback: () => {
            log.info("快捷键 ==> 【屏蔽】礼物特效");
            const KEY = "live-shieldGiftEffects";
            const enable = Panel.getValue(KEY);
            Panel.setValue(KEY, !enable);
          },
        },
        "dy-live-shortcut-shieldGiftColumn": {
          callback() {
            log.info(`触发快捷键  ==> 【屏蔽】底部的礼物栏`);
            const KEY = "live-shieldGiftColumn";
            const enable = Panel.getValue(KEY);
            Panel.setValue(KEY, !enable);
          },
        },
        "dy-live-shortcut-changeVideoMuted": {
          callback() {
            log.info(`触发快捷键 ==> 切换静音状态`);
            $$("video").forEach(($video) => {
              const muted = !$video.muted;
              $video.muted = muted;
              log.success(`成功切换video标签的静音状态为 ${muted}`);
            });
          },
        },
        "dy-live-shortcut-switchPlayState": {
          callback() {
            log.info(`触发快捷键 ==> 播放/暂停`);
            const videosInViewVideoList = DouYinElementUtil.getInViewVideo();
            if (!videosInViewVideoList.length) {
              qmsg.default.error("未找到直播的video标签");
              return;
            }
            const $liveVideo = videosInViewVideoList[0];
            if ($liveVideo.$el.paused) {
              $liveVideo.$el.play();
              log.info(`当前为暂停，切换至播放`);
            } else {
              $liveVideo.$el.pause();
              log.info(`当前为播放，切换至暂停`);
            }
          },
        },
        "dy-live-shortcut-shielYellowCar": {
          callback() {
            log.info(`触发快捷键 ==> 【屏蔽】小黄车`);
            const KEY = "live-shielYellowCar";
            const enable = Panel.getValue(KEY);
            Panel.setValue(KEY, !enable);
          },
        },
      };
    },
  };
  var DouYinLivePlayerBlock = {
    init() {
      Panel.execMenuOnce("dy-live-player-block", () => {
        return this.block();
      });
      Panel.execMenuOnce("dy-live-player-block-play", () => {
        return this.blockPlay();
      });
      Panel.execMenuOnce("dy-live-player-block-refresh", () => {
        return this.blockRefresh();
      });
      Panel.execMenuOnce("dy-live-player-block-playclarity", () => {
        return this.blockPlayclarity();
      });
      Panel.execMenuOnce("dy-live-player-block-threeScreen", () => {
        return this.blockThreeScreen();
      });
      Panel.execMenuOnce("dy-live-player-block-rotate", () => {
        return this.blockScreenRotate();
      });
      Panel.execMenuOnce("dy-live-player-block-danmukuSwitch", () => {
        return this.blockDanmakuSwitch();
      });
      Panel.execMenuOnce("dy-live-player-block-giftSetting", () => {
        return this.blockGiftSetting();
      });
      Panel.execMenuOnce("dy-live-player-block-volume", () => {
        return this.blockVolume();
      });
      Panel.execMenuOnce("dy-live-player-block-miniMode", () => {
        return this.blockMiniMode();
      });
      Panel.execMenuOnce("dy-live-player-block-pageFullScreen", () => {
        return this.blockPageFullScreen();
      });
      Panel.execMenuOnce("dy-live-player-block-fullScreen", () => {
        return this.blockFullScreen();
      });
    },
    block() {
      log.info(`【屏蔽】播放器组件`);
      return addBlockCSS('[data-e2e="living-container"] .douyin-player-controls');
    },
    blockPlay() {
      log.info(`【屏蔽】播放`);
      return addBlockCSS('[data-e2e="living-container"] .douyin-player-play');
    },
    blockRefresh() {
      log.info(`【屏蔽】刷新`);
      return addBlockCSS('[data-e2e="living-container"] .douyin-player-play+slot:has(svg)');
    },
    blockPlayclarity() {
      log.info(`【屏蔽】清晰度`);
      return addBlockCSS('[data-e2e="living-container"] .QualitySwitchNewPlugin');
    },
    blockThreeScreen() {
      log.info(`【屏蔽】三屏画面`);
      return addBlockCSS('[data-e2e="living-container"] div:has(>[data-e2e="triple_screen_icon"])');
    },
    blockScreenRotate() {
      log.info(`【屏蔽】屏幕旋转`);
      return addBlockCSS('[data-e2e="living-container"] .douyin-player-rotate');
    },
    blockDanmakuSwitch() {
      log.info(`【屏蔽】弹幕开关`);
      return addBlockCSS('[data-e2e="living-container"] div:has(>[data-e2e="danmaku-setting-icon"])');
    },
    blockGiftSetting() {
      log.info(`【屏蔽】礼物设置`);
      return addBlockCSS('[data-e2e="living-container"] div:has(>[data-e2e="gift-setting"])');
    },
    blockVolume() {
      log.info(`【屏蔽】音量`);
      return addBlockCSS('[data-e2e="living-container"] .douyin-player-volume');
    },
    blockMiniMode() {
      log.info(`【屏蔽】小窗模式`);
      return addBlockCSS(
        '[data-e2e="living-container"] .douyin-player-controls slot > div:has(svg path[d="M22.5 10H10v11h6.25a1 1 0 1 1 0 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h12.5a2 2 0 0 1 2 2v4.5a1 1 0 1 1-2 0V10zm-9.465 6.622c0 .485.393.878.877.878h3.511a.878.878 0 0 0 .878-.878v-3.51a.878.878 0 0 0-1.756 0v1.348l-2.695-2.696a.878.878 0 1 0-1.241 1.241l2.74 2.74h-1.437a.878.878 0 0 0-.877.877zm6.074 1.878a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-4z"])'
      );
    },
    blockPageFullScreen() {
      log.info(`【屏蔽】网页全屏`);
      return addBlockCSS(
        '[data-e2e="living-container"] .douyin-player-controls slot > div:has(svg path[d="M9.75 8.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12.5a2 2 0 0 0 2-2v-11a2 2 0 0 0-2-2H9.75zM15 11.25h-3.75a1 1 0 0 0-1 1V16h2v-2.75H15v-2zm5.75 9.5H17v-2h2.75V16h2v3.75a1 1 0 0 1-1 1z"])',
        '[data-e2e="living-container"] .douyin-player-controls slot > div:has(svg path[d="M7.75 10.5a2 2 0 0 1 2-2h12.5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9.75a2 2 0 0 1-2-2v-11zM14 15.75h-3.75v-2H13V11h2v3.75a1 1 0 0 1-1 1zm7.75.5H18a1 1 0 0 0-1 1V21h2v-2.75h2.75v-2z"])'
      );
    },
    blockFullScreen() {
      log.info(`【屏蔽】进入全屏`);
      return addBlockCSS('[data-e2e="living-container"] .douyin-player-fullscreen');
    },
  };
  var DouYinLivePlayer = {
    $data: { playerInstance: null },
    $el: { $player: null },
    init() {
      DouYinLivePlayerBlock.init();
    },
    registerMenu() {
      MenuRegister.add({
        key: "live-parsePlayerInstance",
        text: "⚙ PlayerInstance",
        autoReload: false,
        showText(text) {
          return text;
        },
        callback: () => {
          const $player = $(`[id^="living_player_container"] .douyin-player`);
          if (!$player) {
            qmsg.default.error("获取playerInstance元素失败");
            return;
          }
          this.$el.$player = $player;
          const playerInst = this.parseElementPlayerIns(this.$el.$player);
          if (playerInst == null) {
            qmsg.default.error("获取playerInstance失败");
            return;
          }
          this.$data.playerInstance = playerInst;
          this.showParseDialog();
        },
      });
    },
    parseElementPlayerIns($ele) {
      const react = utils$1.getReactInstance($ele);
      return react?.reactFiber?.return?.memoizedProps?.playerInstance || Reflect.get(react, "_player")?.proxy;
    },
    showParseDialog() {
      log.info("playerInstance：", this.$data.playerInstance);
      const currentPlayerSrc = this.$data.playerInstance?.src;
      const urlList = this.$data.playerInstance?.baseConfig?.abr?.urls ?? {};
      __pops__.alert({
        title: {
          text: "解析信息",
          position: "center",
        },
        content: {
          text: `
        <div class="live-dy-parse-container">
            <div class="live-dy-parse-item">
                <div class="live-dy-parse-item-name">播放器版本：</div>
                <div class="live-dy-parse-item-value">${this.$data.playerInstance?.version}</div>
            </div>
            <div class="live-dy-parse-item">
                <div class="live-dy-parse-item-name">BitRate：</div>
                <div class="live-dy-parse-item-value">${this.$data.playerInstance?.baseConfig?.abr?.bitrate}</div>
            </div>
            <div class="live-dy-parse-item">
                <div class="live-dy-parse-item-name">当前播放的源：</div>
                <a class="live-dy-parse-item-value" href="${currentPlayerSrc}" target="_blank">${currentPlayerSrc}</a>
            </div>
            ${Object.keys(urlList)
              .sort((a, b) => Number(a) - Number(b))
              .map((bitRate) => {
                const src = urlList[bitRate];
                let qualityName = String(bitRate);
                if (bitRate === this.$data.playerInstance?.baseConfig?.abr?.bitrate?.toString()) qualityName = "原画";
                return `
                <div class="live-dy-parse-item">
                    <div class="live-dy-parse-item-name">${qualityName}：</div>
                    <a class="live-dy-parse-item-value" href="${src}" target="_blank">${src}</a>
                </div>
                `;
              })
              .filter((it) => it != null)
              .join("\n")}
        </div>
        `,
          html: true,
        },
        mask: { clickEvent: { toClose: true } },
        btn: { ok: { enable: false } },
        width: window.innerWidth > 550 ? "550px" : "88wv",
        height: window.innerHeight > 550 ? "550px" : "70vh",
        style: `
      .live-dy-parse-container{
          display: flex;
          flex-direction: column;
          gap: 10px;
      }
      .live-dy-parse-item{
          display: flex;
          flex-wrap: wrap;
          border: 1px solid #919191;
          border-left: 0px;
          border-right: 0px;
          width: 100%;
          background: #0af9ee;
          padding: 5px 5px;
      }
      `,
      });
    },
    reloadVideo() {
      const keydownEvent = new KeyboardEvent("keydown", {
        bubbles: true,
        cancelable: true,
        key: "R",
        code: "KeyR",
      });
      domUtils.emit(document.body || document, keydownEvent, { disableHook: true });
    },
  };
  var VideoQualityMap = {
    auto: {
      label: "自动",
      sign: 0,
    },
    origin: {
      label: "原画",
      sign: 5,
    },
    uhd: {
      label: "蓝光",
      sign: 4,
    },
    hd: {
      label: "超清",
      sign: 3,
    },
    sd: {
      label: "高清",
      sign: 2,
    },
    ld: {
      label: "标清",
      sign: 1,
    },
  };
  var DouYinLive = {
    init() {
      DouYinLiveBlock.init();
      DouYinLiveShortCut.init();
      DouYinLiveDanmaku.init();
      DouYinLivePlayer.init();
      Panel.onceExec("live-parsePlayerInstance", () => {
        return DouYinLivePlayer.registerMenu();
      });
      Panel.execMenu("live-pauseVideo", () => {
        this.disableVideoAutoPlay();
      });
      Panel.exec(["live-bgColor-enable", "live-changeBackgroundColor"], () => {
        return this.changeBackgroundColor();
      });
      Panel.execMenuOnce("live-prevent-wheel-switchLiveRoom", (option) => {
        log.info(`禁用鼠标滚轮切换直播间`);
        const switchLiveRoom = Panel.getDynamicValue(option.key[0]);
        return [
          domUtils.on(
            document,
            ["wheel", "mousewheel"],
            (evt) => {
              if (!switchLiveRoom.value) return;
              if (!DouYinRouter.isLive()) return;
              domUtils.preventEvent(evt, true);
            },
            {
              capture: true,
              overrideTarget: false,
            }
          ).off,
          switchLiveRoom.destory,
        ];
      });
      Panel.execMenu("dy-live-quickGift", () => {
        return this.disableQuickGift();
      });
      Panel.execMenuOnce(["dy-live-doubleClickAction", "dy-live-oneClickAction"], (option) => {
        const doubleClickActionValue = option.value[0];
        const oneClickActionValue = option.value[1];
        if (doubleClickActionValue == "" && oneClickActionValue == "") return;
        return this.oneClickOrDoubleClickAction(doubleClickActionValue, oneClickActionValue);
      });
      domUtils.onReady(() => {
        Panel.execMenuOnce("live-danmu-shield-rule-enable", async () => {
          return DouYinHook.hookLiveMessageDecoder();
        });
        Panel.execMenuOnce("live-waitToRemovePauseDialog", () => {
          return this.waitToRemovePauseDialog();
        });
        Panel.execMenu("live-chooseQuality", (option) => {
          if (option.value === "auto") return;
          this.chooseQuality(option.value);
        });
        Panel.execMenu("live-autoEnterElementFullScreen", () => {
          this.autoEnterElementFullScreen();
        });
        Panel.execMenu("dy-live-autoCloseChatRoom", () => {
          this.autoCloseChatRoom();
        });
        Panel.execMenu("dy-live-quickGift", () => {
          return this.disableQuickGift();
        });
        Panel.execMenuOnce("dy-live-showLiveRoomAudienceCount", () => {
          return this.showRoomUserCount();
        });
      });
    },
    autoEnterElementFullScreen() {
      ReactUtils.waitReactPropsToSet("xg-icon.xgplayer-fullscreen + xg-icon  div:has(>svg)", "reactFiber", {
        check(reactInstance) {
          return typeof reactInstance?.memoizedProps?.onClick === "function";
        },
        set(reactInstance, $target) {
          const $xgIcon = $target.closest("xg-icon");
          if ($xgIcon && domUtils.text($xgIcon).includes("退出网页全屏")) {
            log.warn("抖音已自动进入网页全屏，不执行脚本的操作");
            return;
          }
          reactInstance.memoizedProps.onClick();
          log.success("成功自动进入网页全屏");
        },
      });
    },
    chooseQuality(quality = "origin") {
      const chooseQualityName = VideoQualityMap[quality].label;
      window.localStorage.setItem("webcast_local_quality", quality);
      cookieManager.update({
        name: "webcast_local_quality",
        value: quality,
        domain: ".douyin.com",
      });
      cookieManager.update({
        name: "live_local_quality",
        value: quality,
        domain: ".douyin.com",
      });
      ReactUtils.waitReactPropsToSet(
        'xg-inner-controls xg-right-grid >div:has([data-e2e="quality-selector"])',
        "reactProps",
        {
          check(reactInstance) {
            return (
              typeof reactInstance?.children?.props?.children?.props?.qualityHandler === "object" &&
              typeof reactInstance?.children?.props?.children?.props?.qualityHandler?.getCurrentQualityList ===
                "function"
            );
          },
          set(reactInstance) {
            const qualityHandler = reactInstance.children.props.children.props.qualityHandler;
            const currentQualityList = qualityHandler.getCurrentQualityList();
            if (!currentQualityList.includes(quality)) {
              qmsg.default.warning("当前直播没有【" + quality + "】画质，自动选择最高画质");
              currentQualityList.sort((a, b) => {
                if (!VideoQualityMap[a]) {
                  log.error("画质【" + a + "】不存在");
                  return 0;
                }
                if (!VideoQualityMap[b]) {
                  log.error("画质【" + b + "】不存在");
                  return 0;
                }
                return VideoQualityMap[a].sign - VideoQualityMap[b].sign;
              });
              quality = currentQualityList[currentQualityList.length - 1];
            }
            qualityHandler.setCurrentQuality(quality);
            log.success("成功设置画质为【" + quality + "】");
          },
        }
      );
      ReactUtils.waitReactPropsToSet(
        "#PlayerLayout .douyin-player-controls .QualitySwitchNewPlugin > div",
        "reactFiber",
        {
          check(reactPropInst) {
            return (
              typeof reactPropInst?.return?.memoizedProps?.qualityHandler?.setCurrentQuality === "function" &&
              Array.isArray(reactPropInst?.return?.memoizedProps?.qualityList)
            );
          },
          set(reactPropInst) {
            const qualityHandler = reactPropInst.return.memoizedProps.qualityHandler;
            const currentQualityList = reactPropInst?.return?.memoizedProps?.qualityList;
            if (!currentQualityList.includes(quality)) {
              qmsg.default.warning("当前直播没有【" + quality + "】画质，自动选择最高画质");
              currentQualityList.sort((a, b) => {
                if (!VideoQualityMap[a]) {
                  log.error("画质【" + a + "】不存在");
                  return 0;
                }
                if (!VideoQualityMap[b]) {
                  log.error("画质【" + b + "】不存在");
                  return 0;
                }
                return VideoQualityMap[a].sign - VideoQualityMap[b].sign;
              });
              quality = currentQualityList[currentQualityList.length - 1];
            }
            qualityHandler.setCurrentQuality(quality);
            log.success("成功设置画质为【" + quality + "】");
          },
        }
      );
      const switchSelector = chooseQualityName.includes("自动")
        ? `#PlayerLayout .douyin-player-controls .QualitySwitchNewPlugin > div [data-e2e="quality-selector"] > div:contains("${chooseQualityName}")`
        : `#PlayerLayout .douyin-player-controls .QualitySwitchNewPlugin > div [data-e2e="quality-selector"] > div:contains("${chooseQualityName}")`;
      ReactUtils.waitReactPropsToSet(switchSelector, "reactProps", {
        check(reactPropInst) {
          return typeof reactPropInst?.onClick === "function";
        },
        set(reactPropInst, $el) {
          log.success(`调用onClick切换至画质【${domUtils.text($el)}】`);
          reactPropInst.onClick();
        },
      });
    },
    unlockImageQuality() {
      log.info("解锁画质选择");
      domUtils.on(
        document,
        "click",
        'div[data-e2e="quality-selector"] > div',
        function (event, clickNode) {
          domUtils.preventEvent(event);
          try {
            const reactInst = utils$1.getReactInstance(clickNode);
            const $QualitySwitchNewPlugin = clickNode.closest(".QualitySwitchNewPlugin");
            const parent = clickNode.closest(".QualitySwitchNewPlugin > div") || clickNode.closest("div[data-index]");
            const parentReactInst = utils$1.getReactInstance(parent);
            let qualityHandler = {
              getCurrentQuality() {
                return reactInst?.reactFiber?.["key"];
              },
              getCurrentQualityList() {
                return (
                  parentReactInst?.reactFiber?.return?.memoizedProps?.qualityList ||
                  parentReactInst?.reactProps?.["children"]?.["ref"]?.["current"]
                );
              },
              setCurrentQuality(quality) {
                const setCurrentQuality =
                  parentReactInst?.reactFiber?.return?.memoizedProps?.qualityHandler?.setCurrentQuality ||
                  parentReactInst?.reactFiber?.child?.memoizedProps?.qualityHandler?.setCurrentQuality ||
                  parentReactInst?.reactFiber?.return?.memoizedProps?.qualityHandler?.setCurrentQuality ||
                  parentReactInst?.reactProps?.["children"]?.["ref"]?.["current"]?.setCurrentQuality;
                if (typeof setCurrentQuality === "function") setCurrentQuality(quality);
                else throw new Error("not find function：setCurrentQuality ");
              },
            };
            if ($QualitySwitchNewPlugin) {
              const current = utils$1.getReactInstance($QualitySwitchNewPlugin)?.reactFiber?.child?.ref?.current;
              if (
                typeof current === "object" &&
                current != null &&
                typeof current?.getCurrentQuality === "function" &&
                typeof current?.getCurrentQualityList === "function" &&
                typeof current?.setCurrentQuality === "function"
              )
                qualityHandler = current;
            }
            const currentQuality = qualityHandler.getCurrentQuality();
            log.info("当前选择的画质: " + currentQuality);
            log.info("所有的画质: ", qualityHandler.getCurrentQualityList());
            qualityHandler.setCurrentQuality(currentQuality);
          } catch (error) {
            log.error(error);
            qmsg.default.error("切换画质失败");
          }
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
    },
    waitToRemovePauseDialog() {
      log.info("监听【长时间无操作，已暂停播放】弹窗");
      const checkDialogToClose = ($el, from) => {
        const eleText = domUtils.text($el);
        if (eleText.includes("长时间无操作") && eleText.includes("暂停播放")) {
          qmsg.default.info(`检测${from}：出现【长时间无操作，已暂停播放】弹窗`);
          let closeDialogFn = null;
          const $rect = utils$1.getReactInstance($el);
          if (typeof $rect.reactContainer === "object" && $rect.reactContainer)
            closeDialogFn =
              utils$1.queryProperty($rect.reactContainer, (obj) => {
                if (typeof obj["onClose"] === "function")
                  return {
                    isFind: true,
                    data: obj["onClose"],
                  };
                else if (typeof obj?.["memoizedProps"]?.["onClose"] === "function")
                  return {
                    isFind: true,
                    data: obj?.["memoizedProps"]?.["onClose"],
                  };
                else
                  return {
                    isFind: false,
                    data: obj["child"],
                  };
              }) || $rect?.reactContainer?.memoizedState?.element?.props?.children?.props?.onClose;
          if (typeof closeDialogFn !== "function") {
            if (typeof $rect.reactFiber === "object" && $rect.reactFiber && ["3"].includes(from.toString()))
              closeDialogFn = utils$1.queryProperty($rect.reactFiber, (obj) => {
                if (typeof obj["onClose"] === "function")
                  return {
                    isFind: true,
                    data: obj["onClose"],
                  };
                else if (typeof obj?.["memoizedProps"]?.["onClose"] === "function")
                  return {
                    isFind: true,
                    data: obj?.["memoizedProps"]?.["onClose"],
                  };
                else
                  return {
                    isFind: false,
                    data: obj["return"],
                  };
              });
          }
          if (typeof closeDialogFn === "function") {
            qmsg.default.success(`检测${from}：调用函数关闭弹窗`);
            closeDialogFn();
          }
        }
      };
      const waitToRemovePauseDialog = Panel.getDynamicValue("live-waitToRemovePauseDialog");
      const lockFn = new utils$1.LockFunction(() => {
        if (!waitToRemovePauseDialog.value) return;
        $$("body > div[elementtiming='element-timing']").forEach(($elementTiming) => {
          checkDialogToClose($elementTiming, "1");
        });
        $$('body > div:not([id="root"]):not(:empty)').forEach(($el) => {
          checkDialogToClose($el, "2");
        });
        $$("#TipsLayout > div").forEach(($el) => {
          checkDialogToClose($el, "3");
        });
      });
      const observer = utils$1.mutationObserver(document.body || document.documentElement, {
        config: {
          subtree: true,
          childList: true,
        },
        immediate: true,
        callback() {
          lockFn.idleRun();
        },
      });
      return [
        () => {
          observer?.disconnect();
        },
        waitToRemovePauseDialog.destory,
      ];
    },
    async disableVideoAutoPlay() {
      log.info(`禁止自动播放视频`);
      const $video = await domUtils.waitAnyNode(
        ['.basicPlayer[data-e2e="basicPlayer"] video', "#PlayerLayout .douyin-player video"],
        1e4
      );
      if (!$video) return;
      $video.autoplay = false;
      $video.pause();
      const timeout = 3e3;
      domUtils.off($video, "play", void 0, { capture: true }, (value) => {
        return value.callback.toString().includes("disable autoplay listener remove tag");
      });
      domUtils.off($video, "pause", void 0, { capture: true }, (value) => {
        return value.callback.toString().includes("disable autoplay listener remove tag");
      });
      domUtils.off($video.parentElement, "click", void 0, {}, (value) => {
        return value.callback.toString().includes("disable autoplay listener remove tag");
      });
      domUtils.off(window, "keydown", void 0, { capture: true }, (value) => {
        return value.callback.toString().includes("disable autoplay listener remove tag");
      });
      const offAllListener = () => {
        clearTimeout(timeId);
        playListener.off();
        clickListener.off();
        keyboardListener.off();
        log.info(`已移除监听自动播放`);
        const listenPlayVideo = () => {
          domUtils.off($video, "play", void 0, { capture: true }, (value) => {
            return value.callback.toString().includes("disable autoplay listener remove tag");
          });
          domUtils.on(
            $video,
            "play",
            () => {
              log.info(`播放-视频重载`);
              DouYinLivePlayer.reloadVideo();
            },
            {
              once: true,
              capture: true,
            }
          );
        };
        domUtils.on(
          $video,
          "pause",
          () => {
            listenPlayVideo();
          },
          { capture: true }
        );
        listenPlayVideo();
      };
      const playCallback = (evt) => {
        domUtils.preventEvent(evt);
        $video.autoplay = false;
        $video.pause();
        log.success("成功禁止自动播放视频(直播)");
      };
      const playListener = domUtils.on($video, "play", playCallback, { capture: true });
      const clickListener = domUtils.on(
        $video.parentElement,
        "click",
        (evt) => {
          domUtils.preventEvent(evt);
          offAllListener();
          if ($video.paused) $video.play();
          else $video.pause();
        },
        {
          capture: true,
          once: true,
          overrideTarget: false,
        }
      );
      const keyboardListener = domUtils.on(
        window,
        "keydown",
        (evt) => {
          if (evt.code === "Space" && !evt.ctrlKey && !evt.altKey && !evt.shiftKey && !evt.metaKey) {
            domUtils.preventEvent(evt);
            offAllListener();
            if ($video.paused) $video.play();
            else $video.pause();
          }
        },
        {
          capture: true,
          once: true,
        }
      );
      const timeId = setTimeout(offAllListener, timeout);
      return [
        () => {
          offAllListener();
        },
      ];
    },
    changeBackgroundColor() {
      log.info("修改视频背景颜色");
      return addStyle(`
		div[id^="living_room_player_container"] div[data-anchor-id="living-background"] div:has(>.xgplayer-dynamic-bg),
		#LeftBackgroundLayout {
			background: ${Panel.getValue("live-changeBackgroundColor")} !important;
		}
		div[id^="living_room_player_container"] div[data-anchor-id="living-background"] .xgplayer-dynamic-bg,
		#LeftBackgroundLayout .douyin-player-dynamic-background{
			visibility: hidden;
		}
		`);
    },
    autoCloseChatRoom() {
      ReactUtils.waitReactPropsToSet("#chatroom .chatroom_close", "reactFiber", {
        check(reactPropInst) {
          return typeof reactPropInst?.memoizedProps?.onClick === "function";
        },
        set(reactPropInst, $el) {
          log.info(`自动关闭聊天室-点击关闭聊天室按钮`);
          $el.click();
        },
      });
    },
    disableQuickGift() {
      log.info(`禁用快捷键送礼 - localStorage处理`);
      window.localStorage.setItem("disable_shortcut_key_v2", "false");
    },
    async oneClickOrDoubleClickAction(doubleClickAction, oneClickAction) {
      const isWebSiteFullScreen = doubleClickAction === "website-fullscreen";
      log.info("双击video动作：" + doubleClickAction);
      const listener = domUtils.onOneOrDouble(
        document,
        '[id^="living_player_container"] .douyin-player',
        (evt, $selector, options) => {
          const $click = evt.target;
          if ($click instanceof Element) {
            if ($click.closest(".douyin-player-controls")) return;
            if ($click.closest("#ShortTouchLayout")) return;
            if ($click.closest("#short_touch_land_lottery_land_userMain")) return;
            if (!$selector.contains($click)) return;
          }
          if (options.isDouble) {
            domUtils.preventEvent(evt);
            DouYinVideoPlayer.autoEnterElementFullScreen(true, isWebSiteFullScreen);
          } else if (oneClickAction == "switch-video-play-state") {
            const $video = $selector.querySelector("video");
            if (!$video) {
              qmsg.default.error("未找到video元素");
              return;
            }
            if ($video.paused) DouYinLivePlayer.reloadVideo();
            else {
              $video.pause();
              log.info(`暂停视频`);
            }
          }
        },
        {
          capture: true,
          eventType: "click",
          checkClickTime: 300,
          overrideTarget: false,
        }
      );
      return [
        () => {
          listener.off();
        },
      ];
    },
    async showRoomUserCount() {
      log.info(`显示直播间具体人数`);
      const $audience = await domUtils.waitNode('[data-e2e="live-room-audience"]', 1e4);
      if (!$audience) {
        log.error("未找到观众人数元素");
        return;
      }
      if (!$audience.closest('[data-e2e="living-container"]')) {
        log.error("未找到直播间容器");
        return;
      }
      const react = utils$1.getReactInstance($audience)?.reactFiber;
      if (!react) {
        log.error("未找到react实例");
        return;
      }
      const lockFn = new utils$1.LockFunction(async () => {
        const display_value = utils$1.queryProperty(react, (target) => {
          const __display_value__ =
            target?.memoizedProps?.value?.store?.roomStore?.roomInfo?.room?.room_view_stats?.display_value;
          if (typeof __display_value__ === "number")
            return {
              isFind: true,
              data: __display_value__,
            };
          else
            return {
              isFind: false,
              data: target?.return,
            };
        });
        if (typeof display_value === "number") {
          domUtils.text($audience, display_value);
          log.info(`更新人数：${display_value}`);
          await utils$1.sleep(500);
        }
      });
      const observer = utils$1.mutationObserver(document.body, {
        config: {
          subtree: true,
          childList: true,
        },
        immediate: true,
        callback: () => {
          lockFn.idleRun();
        },
      });
      return [
        () => {
          observer.disconnect();
        },
      ];
    },
  };
  var block_default$7 =
    '/* 右侧视频信息里的 下载客户端，桌面快捷访问 */\r\n[data-e2e="note-detail"] div:has(> [data-e2e="user-info"]) > div:has(a[download*="douyin-downloader"]) {\r\n  display: none !important;\r\n}\r\n';
  var DouYinNote = {
    init() {
      addStyle(block_default$7);
    },
  };
  var DouYinRecommend = {
    init() {
      Panel.execMenuOnce("dy-recommend-pauseVideo", () => {
        return this.pauseVideo();
      });
      Panel.execMenuOnce("dy-recommend-disableVideoSatisfaction", () => {
        this.disableVideoSatisfaction();
      });
      domUtils.onReady(() => {
        Panel.execMenuOnce("dy-recommend-automaticContinuousPlayback", (option) => {
          const isPlayCollection = option.value === "Sequence+Collection";
          return this.automaticContinuousPlayback(isPlayCollection);
        });
      });
    },
    async pauseVideo() {
      log.info(`禁止自动播放`);
      const $video = await domUtils.waitAnyNode(
        ['.page-recommend-container [data-e2e="feed-active-video"] video'],
        1e4
      );
      if (!$video) return;
      $video.autoplay = false;
      $video.pause();
      const timeout = 3e3;
      domUtils.off($video, "play", void 0, { capture: true }, (value) => {
        return value.callback.toString().includes("disable autoplay listener remove tag");
      });
      domUtils.off($video.parentElement, "click", void 0, {}, (value) => {
        return value.callback.toString().includes("disable autoplay listener remove tag");
      });
      domUtils.off(window, "keydown", void 0, { capture: true }, (value) => {
        return value.callback.toString().includes("disable autoplay listener remove tag");
      });
      const offAllListener = () => {
        clearTimeout(timeId);
        playListener.off();
        clickListener.off();
        keyboardListener?.off();
        log.info(`已移除监听自动播放`);
      };
      const playCallback = (evt) => {
        domUtils.preventEvent(evt);
        $video.autoplay = false;
        $video.pause();
        log.success("成功禁止自动播放视频");
      };
      const playListener = domUtils.on($video, "play", playCallback, { capture: true });
      const clickListener = domUtils.on(
        $video.parentElement,
        "click",
        (evt) => {
          domUtils.preventEvent(evt);
          offAllListener();
          if ($video.paused) $video.play();
          else $video.pause();
        },
        {
          capture: true,
          once: true,
        }
      );
      const keyboardListener = domUtils.on(
        window,
        "keydown",
        (evt) => {
          if (evt.code === "Space" && !evt.ctrlKey && !evt.altKey && !evt.shiftKey && !evt.metaKey) {
            domUtils.preventEvent(evt);
            offAllListener();
            if ($video.paused) $video.play();
            else $video.pause();
          }
        },
        {
          capture: true,
          once: true,
        }
      );
      const timeId = setTimeout(offAllListener, timeout);
      return [
        () => {
          offAllListener();
        },
      ];
    },
    automaticContinuousPlayback(isPlayCollection) {
      log.info(`自动连播`);
      const attrFlagName = "data-automaticContinuousPlayback";
      const queryActiveVideo = (withAttr = false, isAll = false) => {
        const selector = `.page-recommend-container:not(:has([data-e2e="feed-live"])) [data-e2e="feed-active-video"] video${withAttr ? `:not([${attrFlagName}])` : ""}`;
        return isAll ? $$(selector) : $(selector);
      };
      const keyboardHookPageUpAndDown = Panel.getDynamicValue("dy-keyboard-hook-pageUpAndDown");
      const switchActiveVideo = () => {
        const $next = $(".xgplayer-playswitch-next");
        if ($next) $next.click();
        else {
          if (keyboardHookPageUpAndDown.value) {
            qmsg.default.error("自动连播切换失败，请勿禁用↑↓翻页快捷键");
            return;
          }
          const keydownEvent = new KeyboardEvent("keydown", {
            bubbles: true,
            cancelable: true,
            key: "ArrowDown",
            code: "ArrowDown",
            keyCode: 40,
            which: 40,
          });
          domUtils.emit(document.body || document, keydownEvent, { disableHook: true });
        }
      };
      const queryRelatedModeInfo = () => {
        const $relatedList = $$("#related-card-list-container .related-list-item-in-small-card");
        const currentRelatedPlayIndex = $relatedList.findIndex(($el) => {
          return Boolean($el.querySelector(".video-playing-item"));
        });
        const $exit = $(
          '.slider-video span:has(svg path[d="M16.7071 3.29289C16.3166 2.90237 15.6834 2.90237 15.2929 3.29289L7.29289 11.2929C6.90237 11.6834 6.90237 12.3166 7.29289 12.7071L15.2929 20.7071C15.6834 21.0976 16.3166 21.0976 16.7071 20.7071C17.0976 20.3166 17.0976 19.6834 16.7071 19.2929L9.41421 12L16.7071 4.70711C17.0976 4.31658 17.0976 3.68342 16.7071 3.29289Z"])'
        );
        return {
          listLength: $relatedList.length,
          currentIndex: currentRelatedPlayIndex,
          maxIndex: $relatedList.length - 1,
          isEnded: currentRelatedPlayIndex === $relatedList.length - 1,
          $exit,
          $relatedList,
          $currentRelated: $relatedList[currentRelatedPlayIndex],
        };
      };
      const lockFn = new utils$1.LockFunction(() => {
        if (!DouYinRouter.isRecommend()) return;
        const $activeVideo = queryActiveVideo();
        if (!$activeVideo) return;
        if ($activeVideo.hasAttribute(attrFlagName)) return;
        $activeVideo.setAttribute(attrFlagName, "true");
        let currentVideoSrc = $activeVideo.src;
        domUtils.on(
          $activeVideo,
          "ended",
          async (evt) => {
            log.success(`视频播放完毕，准备切换至下一个视频`);
            domUtils.preventEvent(evt);
            currentVideoSrc = $activeVideo.src;
            const $recommend = $activeVideo.closest(".page-recommend-container");
            if (isPlayCollection && $recommend) {
              const $collectionNextEpisode = $(
                `xpath:.//div[contains(@class,'under-title-tag')]/descendant::span[contains(text(),"合集")]`,
                $recommend
              );
              if ($collectionNextEpisode) {
                const key = utils$1.getReactInstance($collectionNextEpisode)?.reactFiber?.return?.key;
                if (
                  key === "series" ||
                  key === "mix" ||
                  $collectionNextEpisode.textContent.trim().startsWith("合集：")
                ) {
                  if (!$collectionNextEpisode.parentElement?.parentElement?.textContent.trim().includes("已是最新集")) {
                    log.success(`点击 合集`);
                    $collectionNextEpisode.click();
                    await domUtils.waitNode("#slideMode", 3e3);
                    log.success(`合集容器加载完成`);
                    await utils$1.sleep(1500);
                  }
                }
              }
            }
            CommonUtil.interval(
              async (isTimeout) => {
                const isSlideMode = Boolean($activeVideo.closest("#slideMode"));
                if (isTimeout) {
                  const { $exit } = queryRelatedModeInfo();
                  if (isSlideMode) {
                    log.success(`当前视频为合集中的最后一个视频，退出合集并播放下一个视频`);
                    if ($exit) {
                      $exit.click();
                      log.info(`点击退出合集按钮`);
                      await utils$1.sleep(1500);
                    } else log.error(`退出合集失败，未找到退出合集按钮`);
                  } else log.error(`切换视频超时，切换失败`);
                  return true;
                }
                const $playingVideo = queryActiveVideo();
                const playingSrc = $playingVideo?.src;
                if (isSlideMode) {
                  if (playingSrc && $activeVideo === $playingVideo && currentVideoSrc !== playingSrc) {
                    log.success("合集-切换视频成功");
                    return true;
                  }
                } else if ($activeVideo !== $playingVideo) {
                  log.success("切换视频成功");
                  return true;
                }
                switchActiveVideo();
              },
              500,
              5e3
            );
          },
          { capture: true }
        );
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
          observer?.disconnect();
          const $videos = queryActiveVideo(void 0, true);
          domUtils.off($videos, "ended");
        },
        keyboardHookPageUpAndDown.destory,
      ];
    },
    disableVideoSatisfaction() {
      log.info(`禁用视频满意评价`);
      _unsafeWindow.localStorage.setItem("questionV1", String(Date.now() + 31536e6));
    },
  };
  var mobile_default =
    '/* 去除顶部的padding距离 */\r\n#douyin-right-container {\r\n  padding-top: 0;\r\n}\r\n/* 放大放大顶部的综合、视频、用户等header的宽度 */\r\n#search-content-area > div > div:nth-child(1) > div:nth-child(1) {\r\n  width: 100vw;\r\n}\r\n/* 放大顶部的综合、视频、用户等header */\r\n#search-content-area > div > div:nth-child(1) > div:nth-child(1) > div {\r\n  transform: scale(0.8);\r\n}\r\n/* 视频宽度 */\r\nul[data-e2e="scroll-list"] {\r\n  padding: 0px 10px;\r\n}\r\n#sliderVideo {\r\n  width: -webkit-fill-available;\r\n}\r\n/* 距离是顶部导航栏的高度 */\r\n#search-content-area {\r\n  margin-top: var(--header-height, 56px);\r\n}\r\n/* 从其它页面进入搜索页面，例如路径是/root/search，会出现返回按钮 */\r\n#douyin-header header {\r\n  flex-direction: row-reverse !important;\r\n}\r\n#douyin-header header > div:nth-child(2) {\r\n  position: unset !important;\r\n}\r\n/* 调整视频列表的宽度 */\r\n@media screen and (max-width: 550px) {\r\n  #sliderVideo {\r\n    width: 100%;\r\n  }\r\n  /* 调整顶部搜索框的宽度 */\r\n  #component-header\r\n    div[data-click="doubleClick"]\r\n    > div[data-click="doubleClick"]\r\n    > div:has(input[data-e2e="searchbar-input"]) {\r\n    width: -webkit-fill-available;\r\n    width: -moz-available;\r\n    padding-right: 0;\r\n  }\r\n}\r\n';
  var DouYinSearchBlock = {
    init() {
      Panel.execMenuOnce("douyin-search-shieldReleatedSearches", () => {
        return this.shieldReleatedSearches();
      });
      Panel.execMenuOnce("douyin-search-blockAIAsk", () => {
        return this.blockAIAsk();
      });
      Panel.execMenuOnce("douyin-search-blockAskAI", () => {
        return this.blockAskAI();
      });
      Panel.execMenuOnce("dy-search-blockUserLiveFlashingAvatar", () => {
        return this.blockUserLiveFlashingAvatar();
      });
      Panel.execMenuOnce("dy-search-blockKeywordsOptions", () => {
        return this.blockKeywordsOptions();
      });
      Panel.execMenuOnce("dy-search-blockSideBar", () => {
        return this.blockSideBar();
      });
      Panel.execMenuOnce("dy-search-blockAIAssistant", () => {
        return this.blockAIAssistant();
      });
      Panel.execMenuOnce("dy-search-blockColumn", () => {
        return this.blockColumn();
      });
      Panel.execMenuOnce("dy-search-blockSingleColumn", () => {
        return this.blockSingleColumn();
      });
      Panel.execMenuOnce("dy-search-blockFilter", () => {
        return this.blockFilter();
      });
      this.resizeSearchFilterBar();
    },
    resizeSearchFilterBar() {
      domUtils.onReady(() => {
        const $searchFilter = $("div:has(+#search-result-container)");
        const $searchResultContainer = $("#search-result-container");
        if (!$searchFilter) return;
        if (!$searchResultContainer) return;
        const searchResultContainerWidth = domUtils.width($searchResultContainer);
        domUtils.css($searchFilter, "width", searchResultContainerWidth + "px");
      });
    },
    shieldReleatedSearches() {
      log.info("【屏蔽】相关搜索");
      const lockFn = new utils$1.LockFunction(() => {
        if (!DouYinRouter.isSearch()) return;
        $$('[id^="waterfall_item"]:has(.search-result-card p)').forEach(($el) => {
          const $p = $el.querySelector("p");
          if (domUtils.text($p).includes("相关搜索")) domUtils.remove($el);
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
        addBlockCSS("#search-content-area > div > div:nth-child(2)"),
        addStyle(`
			/* 把搜索结果宽度自适应 */
			#search-result-container{
        width: auto !important;
			}`),
        () => {
          observer.disconnect();
        },
      ];
    },
    blockAIAsk() {
      log.info(`【屏蔽】AI问一问`);
      return addBlockCSS("#search-content-area > div > div:nth-child(2) > div > div:first-child");
    },
    blockAskAI() {
      log.info(`【屏蔽】问问AI`);
      return addBlockCSS("#search-toolbar-container>div:last-child:not(:first-child):not(:empty):has(svg)");
    },
    blockAIAssistant() {
      log.info(`【屏蔽】AI为你生成回答`);
      return addBlockCSS('#search-result-container .search-result-card:first-child:has([data-card-name*="search_ai"])');
    },
    blockUserLiveFlashingAvatar() {
      log.info(`【屏蔽】用户直播时闪烁的头像`);
      return addStyle(`
      .search-result-card a[href*="live.douyin.com"][data-e2e="web_search"] div{
        animation: none !important;
        --fallback-avatar-image: none !important;
        --label-image: none !important;
        --live-color: transparent !important;
      }
    `);
    },
    blockKeywordsOptions() {
      log.info(`【屏蔽】关键词选项`);
      return addBlockCSS("#search-toolbar-container > div:nth-child(2):not(:empty)");
    },
    blockSideBar() {
      log.info(`【屏蔽】侧边栏`);
      return addBlockCSS("#douyin-sidebar");
    },
    blockColumn() {
      log.info(`【屏蔽】多列`);
      return addBlockCSS('#search-toolbar-container *:has(>svg rect[x="11"][y="11.5"][rx="1"])');
    },
    blockSingleColumn() {
      log.info(`【屏蔽】单列`);
      return addBlockCSS(
        '#search-toolbar-container *:has(>svg path[d="M4.963 7.628h10.36a.923.923 0 0 1 .922.923v7.025a.923.923 0 0 1-.923.924H4.964a.923.923 0 0 1-.923-.924V8.551a.923.923 0 0 1 .922-.923zm.923 1.384a.462.462 0 0 0-.461.462v5.18a.461.461 0 0 0 .461.46H14.4a.461.461 0 0 0 .462-.46v-5.18a.461.461 0 0 0-.462-.462H5.886z"])'
      );
    },
    blockFilter() {
      log.info(`【屏蔽】筛选`);
      return addBlockCSS(
        '#search-toolbar-container *:has(>span svg path[d="M9.898 8.28a.75.75 0 0 1-1.06 0l-2.83-2.828L3.18 8.28a.75.75 0 0 1-1.06-1.06l3.358-3.36a.75.75 0 0 1 1.061 0l3.359 3.36a.75.75 0 0 1 0 1.06z"])'
      );
    },
  };
  var DouYinRouterChangeData = {
    beforeURL: void 0,
    currentURL: globalThis.location.href,
  };
  var DouYinSearch = {
    init() {
      DouYinSearchBlock.init();
      Panel.execMenu("dy-search-setSearchResultType", (option) => {
        if (utils$1.isNull(option.value)) return;
        if (DouYinRouterChangeData.beforeURL == null || !DouYinRouter.isSearch(DouYinRouterChangeData.beforeURL))
          this.setSearchResultType(option.value);
      });
      Panel.execMenuOnce("dy-search-allowContextMenu", () => {
        return this.allowContextMenu();
      });
      Panel.execMenuOnce("mobileMode", (option) => {
        return this.mobileMode(option);
      });
      Panel.execMenuOnce("dy-search-disableClickToEnterFullScreen", () => {
        return this.disableClickToEnterFullScreen();
      });
      Panel.execMenuOnce("dy-search-setSearchResultFilterWithVideoStyle", (option) => {
        return this.setSearchResultFilterWithVideoStyle(option.value);
      });
    },
    setSearchResultType(value) {
      log.info(`设置搜索结果类型: ${value}`);
      const typeSelectors = {
        general: '#search-toolbar-container span[data-key="general"]',
        video: '#search-toolbar-container span[data-key="video"]',
        user: '#search-toolbar-container span[data-key="user"]',
        live: '#search-toolbar-container span[data-key="live"]',
      };
      if (!(value in typeSelectors)) throw new Error(`搜索结果类型错误：${value}`);
      domUtils.waitNode(typeSelectors[value], 1e4).then(($el) => {
        if (!$el) return;
        $el.click();
      });
    },
    mobileMode(option) {
      log.info("搜索-手机模式");
      let result = [];
      result.push(addStyle(mobile_default));
      result.push(
        addStyle(`
			@media screen and (max-width: 550px){
				div#search-body-container {
					display: flex;
				}
				div#search-body-container #component-Navigation {
					flex: 0;
				}
				div#search-body-container #douyin-right-container {
					flex: 1 auto;
				}
				div#search-body-container #douyin-right-container #search-content-area > div {
					width: 100% !important;
				}
				div#search-body-container #douyin-right-container #search-content-area > div > div > div {
					width: 100% !important;
					margin-left: 0px;
					margin-right: 0px;
					padding-left: 0px;
					padding-right: 0px;
				}
				/* 上面的搜索结果筛选 */
				#search-content-area > div >div> div:first-child > div:first-child > div:last-child{
					overflow: auto;
					text-wrap: nowrap;
					height: auto;
				}
				/* 视频右侧的TA的作品↓ */
				#searchSideCard{
					width: unset !important;
				}
				#searchSideCard > div{
					padding: 0px !important;
				}
				#searchSideCard > div:has(>div+svg),
				#searchSideCard ul[data-e2e="scroll-list"]{
					padding: 0px 10px !important;
				}
				#searchSideCard ul[data-e2e="scroll-list"] .video-playing-item > div{
					width: auto;
				}
				/* 视频右侧的TA的作品↑ */
				/* 悬浮的筛选 */
				#douyin-right-container #douyin-header{
        			background-color: var(--color-bg-b0);
				}
				xg-right-grid{
					margin: auto !important;
				}
			}
		`)
      );
      domUtils.waitNode("#relatedVideoCard").then(($relatedVideoCard) => {
        log.info("评论区展开的className：" + $relatedVideoCard.className);
        option.addStoreValue(
          addStyle(`
					html[data-vertical-screen]
						#sliderVideo[data-e2e="feed-active-video"]
						#videoSideBar:has(#relatedVideoCard[class="${$relatedVideoCard.className}"]) {
							width: 100vw !important;
					}`)
        );
      });
      return result;
    },
    disableClickToEnterFullScreen() {
      log.info("搜索-禁止点击视频区域进入全屏");
      const result1 = domUtils.on(
        document,
        "click",
        ".focusPanel",
        (event, selectorTarget) => {
          if (!DouYinRouter.isSearch()) return;
          domUtils.preventEvent(event);
          const $video = (selectorTarget.parentElement?.parentElement).querySelector("video");
          if ($video) {
            if ($video.paused) {
              $video.play();
              log.info(".focusPanel：播放视频");
            } else {
              $video.pause();
              log.info(".focusPanel：暂停视频");
            }
          } else qmsg.default.error(".focusPanel未找到 video标签", { isHTML: false });
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
      const result2 = domUtils.on(
        document,
        "click",
        "#sliderVideo video",
        (event, selectorTarget) => {
          if (!DouYinRouter.isSearch()) return;
          domUtils.preventEvent(event);
          const $video = selectorTarget;
          if ($video.paused) {
            $video.play();
            log.info("#sliderVideo video：播放视频");
          } else {
            $video.pause();
            log.info("#sliderVideo video：暂停视频");
          }
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
      return [result1.off, result2.off];
    },
    setSearchResultFilterWithVideoStyle(lineMode = "one") {
      log.info(`设置搜索结果-按视频过滤的显示样式：${lineMode}`);
      if (lineMode === "one") {
        cookieManager.update({
          name: "SEARCH_RESULT_LIST_TYPE",
          value: encodeURIComponent(`"single"`),
        });
        return addStyle(`
			@media screen and (max-width: 800px){
				.search-horizontal-new-layout ul[data-e2e="scroll-list"] li{
					width: calc(100% - 21px);
				}
			}
			`);
      } else if (lineMode === "double") {
        cookieManager.update({
          name: "SEARCH_RESULT_LIST_TYPE",
          value: encodeURIComponent(`"multi"`),
        });
        return addStyle(`	
			@media screen and (max-width: 800px){
				.search-horizontal-new-layout ul[data-e2e="scroll-list"] li{
					width: calc(50% - 21px);
				}
			}
			`);
      }
    },
    allowContextMenu() {
      log.info(`阻止屏蔽搜索框的右键菜单`);
      const listener = domUtils.on(
        document,
        "contextmenu",
        ['input[data-e2e="searchbar-input"]'],
        (evt) => {
          domUtils.preventEvent(evt, true);
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
      return [
        () => {
          listener.off();
        },
      ];
    },
  };
  var block_default$6 =
    '/* 资料右边的 下载桌面客户端，桌面快捷访问 */\r\ndiv[data-e2e="user-detail"] div:has(> div > a[href*="douyin-pc"]) {\r\n  display: none !important;\r\n}\r\n';
  var DouYinUserBlockInfo = {
    init() {
      Panel.execMenuOnce("dy-user-block-name", () => {
        return this.blockName();
      });
      Panel.execMenuOnce("dy-user-block-follow", () => {
        return this.blockFollow();
      });
      Panel.execMenuOnce("dy-user-block-fans", () => {
        return this.blockFans();
      });
      Panel.execMenuOnce("dy-user-block-likes", () => {
        return this.blockLikes();
      });
      Panel.execMenuOnce("dy-user-block-id", () => {
        return this.blockId();
      });
      Panel.execMenuOnce("dy-user-block-ip", () => {
        return this.blockIp();
      });
      Panel.execMenuOnce("dy-user-block-age", () => {
        return this.blockAge();
      });
      Panel.execMenuOnce("dy-user-block-intro", () => {
        return this.blockIntro();
      });
      Panel.execMenuOnce("dy-user-block-shareHomeButton", () => {
        return this.shareHomeButton();
      });
      Panel.execMenuOnce("dy-user-block-moreButton", () => {
        return this.moreButton();
      });
      Panel.execMenuOnce("dy-user-block-followButton", () => {
        return this.followButton();
      });
      Panel.execMenuOnce("dy-user-block-messageButton", () => {
        return this.messageButton();
      });
    },
    blockName() {
      log.info(`【屏蔽】用户名`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info"] > div:first-child');
    },
    blockFollow() {
      log.info(`【屏蔽】关注`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info"] [data-e2e="user-info-follow"]');
    },
    blockFans() {
      log.info(`【屏蔽】粉丝`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info"] [data-e2e="user-info-fans"]');
    },
    blockLikes() {
      log.info(`【屏蔽】获赞`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info"] [data-e2e="user-info-like"]');
    },
    blockId() {
      log.info(`【屏蔽】抖音号`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info"]  > p > span:nth-child(1)');
    },
    blockIp() {
      log.info(`【屏蔽】IP属地`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info"] > p > span:nth-child(2)');
    },
    blockAge() {
      log.info(`【屏蔽】年龄`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info"] > p > span:nth-child(3)');
    },
    blockIntro() {
      log.info(`【屏蔽】介绍`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info"] ');
    },
    shareHomeButton() {
      log.info(`【屏蔽】分享主页`);
      return addBlockCSS('[data-e2e="user-detail"] #frame-user-info-share-button');
    },
    moreButton() {
      log.info(`【屏蔽】更多`);
      return addBlockCSS('[data-e2e="user-detail"] #tooltip');
    },
    followButton() {
      log.info(`【屏蔽】关注`);
      return addBlockCSS('[data-e2e="user-detail"] [data-e2e="user-info-follow-btn"]');
    },
    messageButton() {
      log.info(`【屏蔽】私信`);
      return addBlockCSS(
        '[data-e2e="user-detail"] *:has(+[data-e2e="user-info-follow-btn"])',
        '[data-e2e="user-detail"] [data-e2e="user-info-follow-btn"]+*'
      );
    },
  };
  var DouYinUserBlockWork = {
    init() {
      Panel.execMoreMenuOnce(
        [
          ["dy-user-works-block-works", () => this.blockWorks()],
          ["dy-user-works-block-recommend", () => this.blockRecommend()],
          ["dy-user-works-block-likes", () => this.blockLikes()],
        ],
        () => {
          return addBlockCSS("#user-tabbar");
        }
      );
    },
    blockWorks() {
      log.info(`【屏蔽】作品`);
      return addBlockCSS("#user-tabbar #semiTabpost");
    },
    blockRecommend() {
      log.info(`【屏蔽】推荐`);
      return addBlockCSS("#user-tabbar #semiTabrecommend");
    },
    blockLikes() {
      log.info(`【屏蔽】喜欢`);
      return addBlockCSS("#user-tabbar #semiTablike");
    },
  };
  var DouYinUserBlock = {
    init() {
      DouYinUserBlockInfo.init();
      DouYinUserBlockWork.init();
    },
  };
  var music_default =
    '/* 为标题区域预留右侧空间，避免与新增下载按钮及原生菜单图标重叠 */\r\n.collect-music-player > div:nth-child(2) > div:first-child {\r\n  padding-right: 30px;\r\n  box-sizing: border-box;\r\n}\r\n\r\n.gm-user-music-download-btn {\r\n  position: absolute;\r\n  top: 12px;\r\n  right: 42px;\r\n  width: 24px;\r\n  height: 24px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  z-index: 2;\r\n  color: var(--color-text-t3, rgba(22, 24, 35, 0.6));\r\n  transition: color 0.15s ease;\r\n}\r\n\r\n.gm-user-music-download-btn:hover {\r\n  color: var(--color-text-t0, #000);\r\n}\r\n\r\n.gm-user-music-download-btn[data-loading="true"] {\r\n  opacity: 0.6;\r\n  pointer-events: none;\r\n}\r\n\r\n.gm-user-music-download-btn svg {\r\n  width: 18px;\r\n  height: 18px;\r\n  display: block;\r\n}\r\n';
  var DEFAULT_MUSIC_FILENAME_TEMPLATE = "{author}-{title}-{duration}-{downloadTime}";
  var CONTENT_TYPE_EXT_MAP = {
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
  var escapeHtml = (value) => {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  };
  var DouYinUserMusic = {
    $data: { formatCache: new Map() },
    init() {
      log.info("初始化用户收藏音乐下载功能");
      const $style = addStyle(music_default);
      const lockFn = new utils$1.LockFunction(() => {
        if (!DouYinRouter.isUser()) return;
        $$(".collect-music-player:not(:has(> .gm-user-music-download-btn))").forEach(($card) => {
          const $btn = this.createDownloadButton($card);
          $card.appendChild($btn);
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
        $style,
        () => {
          observer.disconnect();
          domUtils.remove(".gm-user-music-download-btn");
        },
      ];
    },
    createDownloadButton($card) {
      const $btn = domUtils.createElement("div", {
        className: "gm-user-music-download-btn",
        title: "左键直接下载音频，右键查看解析详情",
        innerHTML: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="1em" height="1em" aria-hidden="true">
          <path fill="currentColor" d="M28,22v6H4v-6H2v8h28V22H28z M17,19.33L17,5h-2v14.33L11.59,15.91l-1.41,1.41l6,6 l6-6l-1.41-1.41L17,19.33z"/>
        </svg>
      `,
      });
      domUtils.on($btn, "click", (event) => {
        domUtils.preventEvent(event);
        this.handleDownload($card, $btn, false);
      });
      domUtils.on($btn, "contextmenu", (event) => {
        domUtils.preventEvent(event);
        this.handleDownload($card, $btn, true);
      });
      return $btn;
    },
    getMusicInfo($card) {
      const reactFiber = utils$1.getReactInstance($card)?.reactFiber;
      if (!reactFiber) return null;
      let depth = 0;
      const maxDepth = 15;
      return (
        utils$1.queryProperty(reactFiber, (target) => {
          const props = target?.memoizedProps;
          if (props && typeof props === "object") {
            const candidate = props.musicInfo || props.itemInfo;
            if (
              candidate &&
              typeof candidate === "object" &&
              (candidate.playUrl != null || candidate.mid != null || candidate.title != null)
            )
              return {
                isFind: true,
                data: candidate,
              };
          }
          depth += 1;
          if (depth < maxDepth && typeof target?.return === "object" && target.return != null)
            return {
              isFind: false,
              data: target.return,
            };
          return {
            isFind: false,
            data: null,
          };
        }) || null
      );
    },
    parseMusicDownloadInfo(musicInfo) {
      const playUrl = musicInfo.playUrl;
      const rawUrlList = [];
      if (Array.isArray(playUrl?.urlList)) rawUrlList.push(...playUrl.urlList);
      if (Array.isArray(playUrl?.url_list)) rawUrlList.push(...playUrl.url_list);
      if (typeof playUrl?.uri === "string" && /^(https?:)?\/\//i.test(playUrl.uri.trim())) rawUrlList.push(playUrl.uri);
      const normalizedSet = new Set();
      for (const rawUrl of rawUrlList) {
        if (typeof rawUrl !== "string") continue;
        let url = rawUrl.trim();
        if (!url) continue;
        if (url.startsWith("//")) url = `https:${url}`;
        if (/^https?:\/\//i.test(url)) normalizedSet.add(url);
      }
      const urlList = Array.from(normalizedSet);
      return {
        id: String(musicInfo.idStr || musicInfo.mid || musicInfo.id || ""),
        author: musicInfo.author || musicInfo.ownerNickname || "未知作者",
        title: musicInfo.title || musicInfo.musicName || "未知音乐",
        album: musicInfo.album || "",
        duration: typeof musicInfo.duration === "number" && !Number.isNaN(musicInfo.duration) ? musicInfo.duration : 0,
        url: urlList[0] || "",
        backUrl: urlList.slice(1),
        urlList,
      };
    },
    async resolveAudioFormat(url, cacheKey) {
      try {
        const extMatch = new URL(url).pathname.match(/\.(mp3|m4a|aac|wav|flac|ogg|opus)$/i);
        if (extMatch) return extMatch[1].toLowerCase();
      } catch {}
      const key = cacheKey || url;
      const cachedFormat = this.$data.formatCache.get(key);
      if (cachedFormat) return cachedFormat;
      let format = "mp3";
      try {
        const response = await httpx.head(url, {
          fetch: true,
          allowInterceptConfig: false,
          timeout: 5e3,
        });
        if (response.status) {
          let contentType = response.data.responseFetchHeaders?.get("content-type") || "";
          if (!contentType && typeof response.data.responseHeaders === "string") {
            const headerMatch = response.data.responseHeaders.match(/^content-type:\s*([^\r\n;]+)/im);
            if (headerMatch) contentType = headerMatch[1];
          }
          const normalizedMime = contentType.split(";")[0].trim().toLowerCase();
          if (normalizedMime && CONTENT_TYPE_EXT_MAP[normalizedMime]) format = CONTENT_TYPE_EXT_MAP[normalizedMime];
        }
      } catch (error) {
        log.error("探测音频格式失败，回退默认格式 mp3", error);
      }
      this.$data.formatCache.set(key, format);
      return format;
    },
    buildFileName(info, format) {
      const configuredTemplate = Panel.getValue("dy-video-parseVideoMusic-downloadFileName");
      let fileNameTemplate =
        typeof configuredTemplate === "string" && utils$1.isNotNull(configuredTemplate)
          ? configuredTemplate
          : DEFAULT_MUSIC_FILENAME_TEMPLATE;
      const replaceMap = {
        album: info.album,
        author: info.author,
        title: info.title,
        duration: info.duration,
        downloadTime: utils$1.formatTime(void 0, "yyyy-MM-dd_HH:mm:ss"),
      };
      for (const key in replaceMap) {
        if (!Reflect.has(replaceMap, key)) continue;
        const value = replaceMap[key];
        if (value == null) continue;
        fileNameTemplate = fileNameTemplate.replace(`{${key}}`, value.toString());
      }
      fileNameTemplate = fileNameTemplate.replaceAll(
        /[:?"*<>|~/\\\u{1}-\u{1f}\u{7f}\u{80}-\u{9f}\p{Cf}\p{Cn}]|^[.\u{0}\p{Zl}\p{Zp}\p{Zs}]|[.\u{0}\p{Zl}\p{Zp}\p{Zs}]$|^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?=\.|$)/giu,
        "_"
      );
      if (!fileNameTemplate.trim()) fileNameTemplate = `music_${info.id || Date.now()}`;
      return `${fileNameTemplate}.${format}`;
    },
    downloadByUrlList(urlList, fileName) {
      if (!urlList.length) {
        qmsg.default.error("未找到可用的音频下载地址");
        return;
      }
      let targetFileName = fileName;
      if (Panel.getValue("dy-video-popupDownloadRenameFileName")) {
        const renameFileName = globalThis.prompt("请确认下载的文件名", targetFileName);
        if (typeof renameFileName === "string") {
          log.info(`重命名下载的文件名：${targetFileName} -> ${renameFileName}`);
          targetFileName = renameFileName;
        } else {
          log.info("取消下载");
          return;
        }
      }
      if (
        !(() => {
          try {
            return typeof _GM_download === "function";
          } catch (error) {
            log.error(error);
            return false;
          }
        })()
      ) {
        log.error("当前脚本环境不支持API 【GM_download】");
        window.open(urlList[0], "_blank");
        return;
      }
      let abortDownload = null;
      let isSuccessDownload = false;
      let isManualAbort = false;
      let isDownloadEnd = false;
      const downloadingQmsg = qmsg.default.loading("下载中...", {
        showClose: true,
        onClose() {
          if (!isSuccessDownload) {
            isManualAbort = true;
            if (typeof abortDownload === "function") abortDownload();
          }
        },
      });
      const startDownloadAt = (index) => {
        const url = urlList[index];
        isDownloadEnd = false;
        const result = _GM_download({
          url,
          name: targetFileName,
          headers: { Referer: window.location.href },
          onload() {
            isSuccessDownload = true;
            downloadingQmsg.close();
            qmsg.default.success(`下载 ${targetFileName} 已完成`);
          },
          onprogress(details) {
            if (typeof details === "object" && "loaded" in details && "total" in details && !isDownloadEnd) {
              if (details.total > 0) {
                const formatProgressNum = ((details.loaded / details.total) * 100).toFixed(2);
                downloadingQmsg.setText(`下载中...${formatProgressNum}%`);
                if (details.loaded === details.total) isDownloadEnd = true;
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
            if (typeof error === "object" && error != null && "error" in error && error["error"])
              qmsg.default.error(`下载 ${targetFileName} 失败或已取消 原因：${error["error"]}`, { timeout: 6e3 });
            else qmsg.default.error(`下载 ${targetFileName} 失败或已取消`);
          },
          ontimeout() {
            if (!isManualAbort && index + 1 < urlList.length) {
              log.warn(`下载超时，尝试备用地址 (${index + 2}/${urlList.length})`);
              downloadingQmsg.setText(`下载超时，尝试备用地址 (${index + 2}/${urlList.length})...`);
              startDownloadAt(index + 1);
              return;
            }
            downloadingQmsg.close();
            qmsg.default.error(`下载 ${targetFileName} 请求超时`);
          },
        });
        if (typeof result === "object" && result != null && "abort" in result) abortDownload = result.abort;
      };
      startDownloadAt(0);
    },
    showParseDialog(info, fileName, format) {
      const safeFileName = escapeHtml(fileName);
      const safeAuthor = escapeHtml(info.author);
      const safeTitle = escapeHtml(info.title);
      const safeAlbum = escapeHtml(info.album);
      const safeFormat = escapeHtml(format.toUpperCase());
      const safeUrl = escapeHtml(info.url);
      const safeDuration = escapeHtml(info.duration ? DouYinUtils.parseDuration(info.duration) : "未知时长");
      const showHTML = `
      <div class="dy-link-download-wrapper">
        <div class="dy-link-item">
          ${
            utils$1.isNotNull(info.album)
              ? `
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
              ? `
          <div class="dy-link-item-back-uri">
            <span>备用地址：</span>
            ${info.backUrl
              .map((url, index) => {
                return `<a href="${escapeHtml(url)}" data-format="${escapeHtml(format)}" data-file-name="${safeFileName}" download="${safeFileName}">地址${index + 1}</a>`;
              })
              .join("，")}
          </div>`
              : ""
          }
        </div>
      </div>
    `;
      const $dialog = __pops__.alert({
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
          clickEvent: { toClose: true },
        },
        btn: { ok: { enable: false } },
        width: window.innerWidth > 550 ? "550px" : "88vw",
        height: window.innerHeight > 420 ? "380px" : "70vh",
        drag: true,
        dragLimit: true,
        only: true,
        style: `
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
      domUtils.on(
        $dialog.$pops,
        "click",
        "a",
        (evt, $click) => {
          domUtils.preventEvent(evt);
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
    async handleDownload($card, $btn, openDialog) {
      const musicInfo = this.getMusicInfo($card);
      if (!musicInfo) {
        log.error("获取音乐卡片 React musicInfo 失败", $card);
        qmsg.default.error("获取音乐信息失败");
        return;
      }
      const downloadInfo = this.parseMusicDownloadInfo(musicInfo);
      if (!downloadInfo.urlList.length) {
        log.error("音乐卡片未包含有效的 playUrl", musicInfo);
        qmsg.default.error("未获取到音频下载地址");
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
      if (openDialog) this.showParseDialog(downloadInfo, fileName, format);
      else this.downloadByUrlList(downloadInfo.urlList, fileName);
    },
  };
  var DouYinUser = {
    init() {
      addStyle(block_default$6);
      DouYinUserBlock.init();
      domUtils.onReady(() => {
        Panel.execMenu("dy-user-addShowUserUID", () => {
          return this.addShowUserUID();
        });
        Panel.execMenuOnce("dy-user-music-download", () => {
          return DouYinUserMusic.init();
        });
      });
    },
    addShowUserUID() {
      const nodeClassName = "gm-user-uid";
      ReactUtils.waitReactPropsToSet(`[data-e2e="user-detail"] [data-e2e="user-info"]`, "reactFiber", {
        msg: "显示UID",
        check(reactInstance) {
          return typeof reactInstance?.return?.memoizedProps?.userInfo?.uid === "string";
        },
        set(reactInstance, $target) {
          const uid = reactInstance?.return?.memoizedProps?.userInfo?.uid;
          domUtils.remove($target.querySelectorAll(`.${nodeClassName}`));
          const $userUID = domUtils.createElement(
            "p",
            {
              className: nodeClassName,
              innerHTML: `
							<span>UID：${uid}</span>
						`,
            },
            {
              style:
                "color: var(--color-text-t3);margin-right: 20px;font-size: 12px;line-height: 20px;cursor: pointer;",
            }
          );
          domUtils.on($userUID, "click", (event) => {
            domUtils.preventEvent(event);
            utils$1.copy(uid);
            qmsg.default.success("复制成功");
          });
          $target.appendChild($userUID);
        },
      });
    },
  };
  var block_default$5 =
    '/* 单个视频页面右侧的 下载客户端，桌面快捷访问 */\r\ndiv[data-e2e="video-detail"] div > :has(> div:last-child > a[href*="douyin-pc-web"]) {\r\n  display: none !important;\r\n}\r\n';
  var DouYinVideo = {
    init() {
      addStyle(block_default$5);
    },
  };
  var DouYinUrlHandler = {
    getVideoUrl(videoId) {
      return "https://www.douyin.com/video/" + videoId;
    },
    getCollectionUrl(collectionId) {
      return "https://www.douyin.com/collection/" + collectionId;
    },
    getNoteUrl(noteId) {
      return "https://www.douyin.com/note/" + noteId;
    },
    getHashTagUrl(hashTagId) {
      return "https://www.douyin.com/hashtag/" + hashTagId;
    },
    getUserHomeUrl(sec_uid) {
      return "https://www.douyin.com/user/" + sec_uid;
    },
    getMusicUrl(musicId) {
      return "https://www.douyin.com/music/" + musicId;
    },
    getSearchUrl(searchText) {
      return "https://www.douyin.com/search/" + encodeURIComponent(searchText);
    },
  };
  var DouYinShortCut = {
    shortCut: new ShortCut("general-short-cut"),
    $data: {},
    init() {
      this.shortCut.initGlobalKeyboardListener(this.shorCutMapOption(), {
        capture: true,
        beforeCallBack() {
          return { onlyStopPropagation: true };
        },
      });
    },
    shorCutMapOption() {
      return {
        "shortcut-shieldLeftNavigator": {
          callback() {
            log.info("触发快捷键 ==> 【屏蔽】左侧导航栏");
            const KEY = "shieldLeftNavigator";
            const enable = Panel.getValue(KEY);
            Panel.setValue(KEY, !enable);
          },
        },
      };
    },
  };
  var DyChat = {
    init() {},
    async autoKeepTheSparkAlive() {
      if (!CommonUtil.isTopWindow()) return;
      const execTimeKey = "dy-chat-autoKeepTheSparkAlive-latestRunTimeStamp";
      const latestRunTime = Panel.getValue(execTimeKey);
      if (
        latestRunTime &&
        utils$1.formatTime(latestRunTime, "yyyy-MM-dd") === utils$1.formatTime(Date.now(), "yyyy-MM-dd")
      ) {
        log.info("自动续火花：今天已经运行过了。执行时间：" + utils$1.formatTime(latestRunTime));
        return;
      }
      if (!DouYinRouter.isChat()) {
        window.open("https://www.douyin.com/chat", "_blank");
        return;
      }
      const needRunUserList = Panel.getValue("dy-chat-autoKeepTheSparkAlive-userList", "")
        .split("\n")
        .map((it) => {
          it = it.trim();
          if (it === "") return;
          if (isNaN(parseInt(it))) return;
          return it;
        })
        .filter((it) => it != null);
      if (needRunUserList.length !== 0) {
        await domUtils.onReady();
        const getFireTip = (text) => {
          const message = `
            <div style="text-align: center;">「续火花」</div>
            ${
              text.trim().startsWith("<") || text.trim().endsWith(">")
                ? text
                : `
                <p style="text-align: left;">${text}</p>
            `
            }
        `;
          log.info(message);
          return message;
        };
        const $loading = qmsg.default.loading(getFireTip("正在获取消息列表中，请稍后..."), {
          onClose() {
            Panel.setValue(execTimeKey, Date.now());
          },
        });
        await domUtils.waitNode('.conversationConversationListwrapper [data-e2e="conversation-item"]', 6e4);
        log.info(`自动续火花`);
        const chatUserList = [];
        $$('[data-e2e="conversation-item"]').forEach(($item) => {
          const reactFiber = utils$1.getReactInstance($item).reactFiber;
          if (!reactFiber) return;
          const conversation = reactFiber?.return?.memoizedProps?.conversation;
          if (!conversation) return;
          const uid = conversation?.toParticipantUserId;
          const userId = conversation?.toParticipantSecUserId;
          const latestChatTime =
            conversation?.myLastVisibleMessage?.createdAt || conversation?.myLastMessage?.createdAt;
          chatUserList.push({
            $el: $item,
            itemInfo: conversation,
            userInfo: {
              uid,
              userId,
              latestChatTime,
              latestChatTimeStr: utils$1.formatTime(latestChatTime),
            },
          });
        });
        if (!chatUserList.length) {
          $loading.close();
          qmsg.default.error("获取消息列表失败");
          return;
        }
        const sendText = Panel.getValue("dy-chat-autoKeepTheSparkAlive-sendText", "续火花");
        let isRunCount = 0;
        let successCount = 0;
        let failCount = 0;
        for (const runUserItem of needRunUserList) {
          isRunCount++;
          const userItem = chatUserList.find((it) => it.userInfo.uid.toString() === runUserItem.toString());
          if (!userItem) {
            failCount++;
            $loading.setHTML(
              getFireTip(`
          <div style="text-align: left;">
            <p>进度：${isRunCount}/${needRunUserList.length}</p>
            <p>成功：${successCount} 失败：${failCount}</p>
            <p>用户id：${runUserItem}</p>
            <p>日志：未找到该用户，3s后执行下一个</p>
          </div>
        `)
            );
            log.error(`消息列表中未找到用户id为${runUserItem}的用户`);
            await utils$1.sleep(3e3);
            continue;
          }
          if (
            utils$1.formatTime(userItem.userInfo.latestChatTime, "yyyy-MM-dd") ===
            utils$1.formatTime(new Date(), "yyyy-MM-dd")
          ) {
            successCount++;
            $loading.setHTML(
              getFireTip(`
          <div style="text-align: left;">
            <p>进度：${isRunCount}/${needRunUserList.length}</p>
            <p>成功：${successCount} 失败：${failCount}</p>
            <p>用户id：${runUserItem}</p>
            <p>日志：该用户今日已发送消息，3s后执行下一个</p>
          </div>
        `)
            );
            await utils$1.sleep(3e3);
            continue;
          }
          $loading.setHTML(
            getFireTip(`
          <div style="text-align: left;">
            <p>进度：${isRunCount}/${needRunUserList.length}</p>
            <p>成功：${successCount} 失败：${failCount}</p>
            <p>用户id：${userItem.userInfo.uid}</p>
            <p>最后聊天时间：${userItem.userInfo.latestChatTimeStr}</p>
            <p>日志：正在等待进入聊天窗口，请稍后...</p>
          </div>
        `)
          );
          DouYinUtils.simulateClick(userItem.$el);
          if (!$(".componentsRightPanelwrapper")) {
            qmsg.default.error("获取聊天窗口失败");
            $loading.close();
            return;
          }
          await utils$1.sleep(3e3);
          $loading.setHTML(
            getFireTip(`
          <div style="text-align: left;">
            <p>进度：${isRunCount}/${needRunUserList.length}</p>
            <p>成功：${successCount} 失败：${failCount}</p>
            <p>用户id：${userItem.userInfo.uid}</p>
            <p>最后聊天时间：${userItem.userInfo.latestChatTimeStr}</p>
            <p>日志：发送消息中，请稍后...</p>
          </div>
        `)
          );
          const $editor = $(".editor-kit-container");
          if (!$editor) {
            qmsg.default.error("获取editor元素失败");
            $loading.close();
            return;
          }
          const editor = utils$1.getReactInstance($editor).reactFiber?.return?.memoizedProps?.editor;
          if (!editor) {
            qmsg.default.error("获取editor实例失败");
            $loading.close();
            return;
          }
          if (typeof editor?.setHTML !== "function") {
            qmsg.default.error("获取editor实例的setHTML函数失败");
            $loading.close();
            return;
          }
          editor?.setHTML(sendText);
          const $sendBtn = $(".messageMsgInputpublishBtn");
          if (!$sendBtn) {
            qmsg.default.error("获取发送按钮失败");
            $loading.close();
            return;
          }
          await utils$1.sleep(1e3);
          DouYinUtils.simulateClick($sendBtn);
          successCount++;
          $loading.setHTML(
            getFireTip(`
          <div style="text-align: left;">
            <p>进度：${isRunCount}/${needRunUserList.length}</p>
            <p>成功：${successCount} 失败：${failCount}</p>
            <p>用户id：${userItem.userInfo.uid}</p>
            <p>最后聊天时间：${userItem.userInfo.latestChatTimeStr}</p>
            <p>日志：已发送消息，3s后执行下一个</p>
          </div>
        `)
          );
          await utils$1.sleep(3e3);
        }
        qmsg.default.info("续火花执行完毕");
        $loading.setHTML(
          getFireTip(`
          <div style="text-align: left;">
            <p>进度：${isRunCount}/${needRunUserList.length}</p>
            <p>成功：${successCount} 失败：${failCount}</p>
            <p>日志：已全部执行完毕，5s后自动关闭该消息提示</p>
          </div>
        `)
        );
        await utils$1.sleep(5e3);
        $loading.close();
      }
    },
  };
  var DouYin = {
    init() {
      if (!(DouYinRouter.isIndex() || DouYinRouter.isLive()) || DouYinRouter.isLiveUCenter()) {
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
        } else log.warn("子router: " + window.location.href);
      } else if (window.location.hostname.startsWith("lf-zt.douyin.com")) {
      } else log.error("未适配router: " + window.location.href);
      DouYinHook.init();
    },
    removeAds() {
      cookieManager.update(
        {
          name: "JXEntranceNegative",
          value: "1",
        },
        () => {
          log.info("添加Cookie清除左侧导航栏的下面的 抖音精选");
        }
      );
      domUtils
        .waitNode(
          () =>
            domUtils.selector(
              '#douyin-navigation [data-e2e="douyin-navigation"] > div > div > div:regexp("下载抖音精选|条条都是宝藏视频")'
            ),
          1e4
        )
        .then(($el) => {
          if (!$el) return;
          domUtils.remove($el);
        });
      return [addStyle(block_default$8)];
    },
    async initialScale() {
      log.info("设置<meta>的viewport固定缩放倍率为1并移除页面原有的<meta>");
      await domUtils.onReady();
      const $meta = domUtils.createElement(
        "meta",
        {},
        {
          name: "viewport",
          content: "width=device-width,initial-scale=1,user-scalable=no,viewport-fit=cover",
        }
      );
      domUtils.remove("meta[name='viewport']");
      await domUtils.waitNode("head");
      document.head.appendChild($meta);
      return $meta;
    },
    async removeMetaAppleItunesApp() {
      const $metaList = await domUtils.waitNodeList('meta[name="apple-itunes-app"]', 1e4);
      if (!$metaList) return;
      domUtils.remove($metaList);
    },
    listenRouterChange() {
      log.info(`监听Router重载`);
      let url = window.location.href;
      return [
        domUtils.on(window, "wb_url_change", () => {
          const beforeUrl = url;
          const currentUrl = window.location.href;
          url = currentUrl;
          DouYinRouterChangeData.beforeURL = beforeUrl;
          DouYinRouterChangeData.currentURL = currentUrl;
          if (DouYinRouterChangeData.beforeURL == DouYinRouterChangeData.currentURL) return;
          log.success(`Router Change Before: ` + beforeUrl);
          log.success(`Router Change Now: ` + currentUrl);
          Panel.emitUrlChangeWithExecMenuOnceEvent({
            url: currentUrl,
            beforeUrl,
          });
          this.init();
        }).off,
      ];
    },
    navSearchClickToNewTab() {
      log.info(`新标签页打开搜索结果`);
      const listener_1 = domUtils.on(
        document,
        "click",
        [
          '[data-click="doubleClick"]:has(input[data-e2e="searchbar-input"]) button[data-e2e="searchbar-button"]',
          'a[href*="douyin.com/search/"]',
        ],
        (evt, $click) => {
          domUtils.preventEvent(evt);
          let url;
          if ($click instanceof HTMLAnchorElement) url = $click.href;
          else {
            const $doubleClick = $click.closest('[data-click="doubleClick"]');
            if (!$doubleClick) {
              qmsg.default.error("未找到搜索框元素");
              return;
            }
            const $input = $doubleClick.querySelector("input");
            let searchText = $input.value;
            if (searchText == null || searchText === "") {
              const $before = domUtils.prev($input);
              if ($before) searchText = domUtils.text($before);
              else {
                const placeholder = $input.placeholder.trim();
                if (placeholder != null && placeholder !== "" && placeholder !== "搜索你感兴趣的内容")
                  searchText = placeholder;
                else {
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
      const listener_2 = domUtils.on(
        document,
        "click",
        '[data-e2e="searchbar-button"] + div [data-text][data-index]',
        (evt, $selector) => {
          const $click = evt.composedPath()[0];
          const $icon = $click.closest(".icon[data-text]");
          if ($icon && $selector.contains($icon)) return;
          const $closeSVG = $click.closest("svg");
          if ($closeSVG && $selector.contains($closeSVG)) return;
          domUtils.preventEvent(evt);
          const searchText = $selector.getAttribute("data-text");
          if (!searchText) {
            log.error("未找到搜索建议内容", $selector);
            qmsg.default.error("未找到搜索建议内容");
            return;
          }
          console.log($click);
          const url = DouYinUrlHandler.getSearchUrl(searchText);
          window.open(url, "_blank");
          return false;
        },
        {
          capture: true,
          isComposedPath: true,
          overrideTarget: false,
        }
      );
      return [listener_1.off, listener_2.off];
    },
    leftNavigatorCollapse() {
      log.info(`收缩左侧导航栏`);
      return addStyle(`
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
  var MDouYinRouter = {
    isMDouYin() {
      return window.location.hostname === "m.douyin.com" || window.location.hostname === "www.iesdouyin.com";
    },
    isShareUser() {
      return this.isMDouYin() && window.location.pathname.startsWith("/share/user/");
    },
    isShareVideo() {
      return (
        this.isMDouYin() &&
        (window.location.pathname.startsWith("/share/video/") || window.location.pathname.startsWith("/shipin/"))
      );
    },
    isShareNote() {
      return this.isMDouYin() && window.location.pathname.startsWith("/share/note/");
    },
    isShareMusic() {
      return this.isMDouYin() && window.location.pathname.startsWith("/share/music/");
    },
    isShareChallenge() {
      return this.isMDouYin() && window.location.pathname.startsWith("/share/challenge/");
    },
  };
  var block_default$4 =
    "/* 顶部 打开看看 登录 */\r\n.adapt-login-header,\r\n/* 上面屏蔽后的空白区域 */\r\n.user-card .nav-bar-placeholder,\r\n/* 视频区域底部的【打开抖音App看更多内容】 */\r\n.select-list .img-button {\r\n  display: none !important;\r\n}\r\n";
  var MDouYinShareUser = {
    init() {
      addStyle(block_default$4);
      Panel.execMenuOnce("m-dy-share-user-coverPlayletList", () => {
        return this.coverPlayletList();
      });
      Panel.execMenuOnce("m-dy-share-user-coverPostListContainer", () => {
        return this.coverPostListContainer();
      });
    },
    coverPlayletList() {
      return [
        domUtils.on(
          document,
          "click",
          ".user-playlet-list .playlet-item",
          (event, $click) => {
            domUtils.preventEvent(event);
            const reactFiber = utils$1.getReactInstance($click)?.reactFiber;
            if (reactFiber?.key == null) {
              qmsg.default.error("获取视频合集key失败");
              return;
            }
            const index = reactFiber?.index;
            if (index == null) {
              qmsg.default.error("获取视频合集index失败");
              return;
            }
            const playletList = reactFiber?.return?.return?.pendingProps?.playletList;
            if (playletList == null) {
              qmsg.default.error("获取视频合集playletList失败");
              return;
            }
            const currentPlaylet = playletList[index];
            const url = DouYinUrlHandler.getCollectionUrl(currentPlaylet["mix_id"]);
            window.open(url, "_blank");
          },
          { capture: true }
        ).off,
      ];
    },
    coverPostListContainer() {
      return [
        domUtils.on(
          document,
          "click",
          ".post-list-container .user-post-cover",
          (event, $click) => {
            domUtils.preventEvent(event);
            const reactFiber = utils$1.getReactInstance($click)?.reactFiber;
            if (reactFiber?.return?.memoizedProps?.productionUrl) {
              const url = reactFiber?.return?.memoizedProps?.productionUrl;
              window.open(url, "_blank");
            } else qmsg.default.error("获取视频链接失败");
          },
          { capture: true }
        ).off,
      ];
    },
  };
  var block_default$3 =
    "/* 顶部 打开看看 登录 */\r\n.adapt-login-header,\r\n/* 视频描述信息区域中的 打开抖音看精彩视频 */\r\n.footer .img-button,\r\n/* 登录页面 */\r\n.login-page ,\r\n/* 底部左下角 打开抖音看精彩视频 */\r\n.footer .bottom-btn-con-new,\r\n/* 合集 打开抖音看精彩视频 */\r\n.container .end-page-info-button {\r\n  display: none !important;\r\n}\r\n";
  var beautify_default =
    ".video-container {\r\n  height: 100% !important;\r\n  margin-top: 0 !important;\r\n}\r\n.footer {\r\n  bottom: 50px !important;\r\n}\r\n.mix-info {\r\n  bottom: 0px !important;\r\n}\r\n";
  var MDouYinShareVideo = {
    init() {
      addStyle(block_default$3);
      addStyle(beautify_default);
      Panel.execMenuOnce("m-dy-share-video-coverGlobalClick", () => {
        return this.coverGlobalClick();
      });
    },
    coverGlobalClick() {
      return [
        _whitesev_domutils.default.on(
          document,
          "click",
          [".right-con", ".footer", ".mix-info"],
          (event) => {
            return _whitesev_domutils.default.preventEvent(event);
          },
          { capture: true }
        ).off,
      ];
    },
  };
  var block_default$2 =
    "/* 顶部 打开看看 登录 */\r\n.container .adapt-login-header,\r\n/* 底部中间的 App内打开 */\r\n.container .float-button-con {\r\n  display: none !important;\r\n}\r\n\r\n.gallery-container {\r\n  margin-top: 10px !important;\r\n}\r\n";
  var MDouYinShareNote = {
    init() {
      addStyle(block_default$2);
      Panel.execMenuOnce("m-dy-share-note-blockRecommend", () => {
        return this.blockRecommend();
      });
      Panel.execMenuOnce("m-dy-share-note-blockComment", () => {
        return this.blockComment();
      });
      Panel.execMenuOnce("m-dy-share-note-blockFooterToobar", () => {
        return this.blockFooterToobar();
      });
      Panel.execMenuOnce("m-dy-share-note-coverUser", () => {
        return this.coverUser();
      });
      Panel.execMenuOnce("m-dy-share-note-coverHashTag", () => {
        return this.coverHashTag();
      });
      Panel.execMenuOnce("m-dy-share-note-coverMusic", () => {
        return this.coverMusic();
      });
      Panel.execMenuOnce("m-dy-share-note-coverRecommend", () => {
        return this.coverRecommend();
      });
      Panel.execMenuOnce("m-dy-share-note-coverExcitingGraphicsAndText", () => {
        return this.coverExcitingGraphicsAndText();
      });
    },
    blockRecommend() {
      log.info("【屏蔽】相关推荐");
      return addBlockCSS(".recommend-con");
    },
    blockComment() {
      log.info("【屏蔽】评论");
      return addBlockCSS(".comment-con");
    },
    blockFooterToobar() {
      log.info("【屏蔽】底部工具栏");
      return addBlockCSS(".footer-con");
    },
    coverRecommend() {
      log.info("覆盖相关推荐的点击事件");
      return [
        domUtils.on(
          document,
          "click",
          "#masonry .card",
          (event, $click) => {
            domUtils.preventEvent(event);
            const rectFiber = utils$1.getReactInstance($click).reactFiber;
            if (!rectFiber) {
              log.error("获取reactFiber失败");
              qmsg.default.error("获取reactFiber失败");
              return;
            }
            const awemeId = rectFiber?.return?.memoizedProps.awemeId;
            const url = DouYinUrlHandler.getNoteUrl(awemeId);
            window.open(url, "_blank");
          },
          {
            capture: true,
            overrideTarget: false,
          }
        ).off,
      ];
    },
    coverUser() {
      log.info("覆盖用户点击事件");
      const callback = (event, $click) => {
        domUtils.preventEvent(event);
        const rectFiber = utils$1.getReactInstance($click).reactFiber;
        if (!rectFiber) {
          log.error("获取reactFiber失败");
          qmsg.default.error("获取reactFiber失败");
          return;
        }
        const sec_id = rectFiber?.return?.return?.memoizedProps?.video?.authorInfo?.sec_uid;
        const url = DouYinUrlHandler.getUserHomeUrl(sec_id);
        window.open(url, "_blank");
      };
      return [domUtils.on(document, "click", ".message-con__top", callback, { capture: true }).off];
    },
    coverHashTag() {
      log.info("覆盖话题点击事件");
      const callback = (event, $click) => {
        domUtils.preventEvent(event);
        const rectFiber = utils$1.getReactInstance($click).reactFiber;
        if (!rectFiber) {
          qmsg.default.error("获取reactFiber失败");
          return;
        }
        const index = rectFiber.index;
        const hashtagId =
          (rectFiber?.return?.return?.return?.return?.memoizedProps?.video?.splitStrArr)[index]["hashtagId"];
        const url = DouYinUrlHandler.getHashTagUrl(hashtagId);
        window.open(url, "_blank");
      };
      return [
        domUtils.on(document, "click", ".message-con__content__body .message-con__content__body-text", callback, {
          capture: true,
        }).off,
      ];
    },
    coverMusic() {
      log.info("覆盖音乐点击事件");
      return [
        domUtils.on(
          document,
          "click",
          ".message-con__footer",
          (event, $click) => {
            domUtils.preventEvent(event);
            const rectFiber = utils$1.getReactInstance($click).reactFiber;
            if (!rectFiber) {
              log.error("获取reactFiber失败");
              qmsg.default.error("获取reactFiber失败");
              return;
            }
            const musicId = rectFiber?.return?.return?.memoizedProps?.video?.musicId;
            const url = DouYinUrlHandler.getMusicUrl(musicId);
            window.open(url, "_blank");
          },
          { capture: true }
        ).off,
      ];
    },
    coverExcitingGraphicsAndText() {
      log.info("覆盖精彩图文点击事件");
      const result1 = domUtils.on(
        document,
        "click",
        ".container .related-list-con .related-note-item",
        (event, $click) => {
          domUtils.preventEvent(event);
          const rectFiber = utils$1.getReactInstance($click).reactFiber;
          if (!rectFiber) {
            log.error("获取reactFiber失败");
            qmsg.default.error("获取reactFiber失败");
            return;
          }
          const awemeId = (rectFiber?.return?.memoizedProps?.itemData)["awemeId"];
          const url = DouYinUrlHandler.getNoteUrl(awemeId);
          window.open(url, "_blank");
        },
        { capture: true }
      );
      const result2 = domUtils.on(document, "click", ".related-title-con", (event) => domUtils.preventEvent(event), {
        capture: true,
      });
      return [result1.off, result2.off];
    },
  };
  var block_default$1 =
    "/* 顶部 打开看看 登录 */\r\n.page-reflow-challenge .header,\r\n/* 底部的 打开抖音App看更多内容 */\r\n.page-reflow-challenge .bottom-btn__con {\r\n  display: none !important;\r\n}\r\n\r\n.page-reflow-challenge {\r\n  padding-top: 0 !important;\r\n}\r\n";
  var MDouYinShareChallenge = {
    init() {
      addStyle(block_default$1);
      Panel.onceExec("m-dy-share-challenge-coverTopJump", () => {
        return this.coverTopJump();
      });
      Panel.execMenuOnce("m-dy-share-challenge-coverVideoCard", () => {
        return this.coverVideoCard();
      });
    },
    coverTopJump() {
      log.info("阻止上面区域点击跳转至下载页面");
      domUtils.on(
        document,
        "click",
        ".challenge-body",
        (event) => {
          domUtils.preventEvent(event);
        },
        {
          capture: true,
          overrideTarget: false,
        }
      );
    },
    coverVideoCard() {
      log.info("覆盖视频卡片点击事件");
      const callback = (event, $click) => {
        domUtils.preventEvent(event);
        const rectFiber = utils$1.getReactInstance($click).reactFiber;
        if (!rectFiber) {
          log.error("获取reactFiber失败");
          qmsg.default.error("获取reactFiber失败");
          return;
        }
        const currentList = (rectFiber?.return?.return?.return?.memoizedProps.listData)[rectFiber.index];
        const url = DouYinUrlHandler.getVideoUrl(currentList["aweme_id"]);
        window.open(url, "_blank");
      };
      return [
        domUtils.on(document, "click", "#pagelet-worklist li.item", callback, {
          capture: true,
          overrideTarget: false,
        }).off,
      ];
    },
  };
  var block_default =
    "/* 顶部 打开App，发现更多内容 */\r\n.page-reflow-music .header,\r\n/* ↑屏蔽后的 顶部空白区域 */\r\n.page-reflow-music .banner-placeholder ,\r\n/* 底部 打开抖音App看更多内容 */\r\n.page-reflow-music .bottom-btn__con {\r\n  display: none !important;\r\n}\r\n";
  var MDouYinShareMusic = {
    init() {
      addStyle(block_default);
      Panel.execMenuOnce("m-dy-share-music-coverVideoCard", () => {
        return this.coverVideoCard();
      });
    },
    coverVideoCard() {
      log.info("覆盖视频卡片点击事件");
      const callback = (event, $click) => {
        domUtils.preventEvent(event);
        const rectFiber = utils$1.getReactInstance($click).reactFiber;
        if (!rectFiber) {
          log.error("获取reactFiber失败");
          qmsg.default.error("获取reactFiber失败");
          return;
        }
        const currentList = (rectFiber?.return?.return?.return?.memoizedProps.listData)[rectFiber.index];
        const url = DouYinUrlHandler.getVideoUrl(currentList["aweme_id"]);
        window.open(url, "_blank");
      };
      return [
        domUtils.on(document, "click", "#pagelet-worklist li.item", callback, {
          capture: true,
          overrideTarget: false,
        }).off,
      ];
    },
  };
  var MDouYin = {
    init() {
      if (MDouYinRouter.isShareUser()) {
        log.info("M-Router: 分享用户");
        MDouYinShareUser.init();
      } else if (MDouYinRouter.isShareVideo()) {
        log.info("M-Router: 分享视频");
        MDouYinShareVideo.init();
      } else if (MDouYinRouter.isShareNote()) {
        log.info("M-Router: 分享笔记");
        MDouYinShareNote.init();
      } else if (MDouYinRouter.isShareChallenge()) {
        log.info("M-Router: 分享话题");
        MDouYinShareChallenge.init();
      } else if (MDouYinRouter.isShareMusic()) {
        log.info("M-Router: 分享音乐");
        MDouYinShareMusic.init();
      } else log.error("未知M-router: " + window.location.hostname);
    },
  };
  var UIDialogCode = (config) => {
    const translateCallback = (text, translateMap) => {
      if (config && typeof config.translateCallback === "function") return config.translateCallback(text, translateMap);
      else {
        if (typeof translateMap === "object" && translateMap)
          for (const key in translateMap) text = text.replaceAll(`{{${key}}}`, translateMap[key]);
        return text;
      }
    };
    const exportConfig = (
      fileName = `${SCRIPT_NAME}_data-${utils$1.formatTime(Date.now(), "yyyy_MM_dd_HH_mm_ss")}.json`,
      fileData
    ) => {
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
      domUtils.on($exportToFile, "click", async (event) => {
        domUtils.preventEvent(event);
        try {
          if (typeof config?.exportFileName === "function") fileName = await config.exportFileName();
          else if (typeof config?.exportFileName === "string") fileName = config.exportFileName;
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
          text: translateCallback(config?.titleText ?? "配置"),
          position: "center",
        },
        content: {
          text: `<textarea name="config-value" id="config" readonly></textarea>`,
          html: true,
        },
        btn: {
          ok: {
            enable: config?.isEnableImport ?? false,
            type: "primary",
            text: translateCallback("导入"),
            callback() {
              config?.importCallback?.();
            },
          },
          cancel: {
            enable: config?.isEnableExport ?? true,
            text: translateCallback("导出"),
            callback() {
              exportConfig(void 0, config?.getConfigData());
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
        overflow-y: scroll;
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
    const data = config?.getConfigShowData ? config.getConfigShowData() : config?.getConfigData();
    $textarea.value = CommonUtil.toStr(data);
    return { $textarea };
  };
  var afterEnterDeepMenuCallBack = (formConfig, container) => {
    const $oneClickOpen = container.$sectionBodyContainer.querySelector(".keyboard-oneClickOpen");
    const $oneClickClose = container.$sectionBodyContainer.querySelector(".keyboard-oneClickClose");
    const clickCallBack = (isOpen) => {
      container.$sectionBodyContainer?.querySelectorAll(".pops-panel-switch").forEach(($ele) => {
        const $input = $ele.querySelector(".pops-panel-switch__input");
        const $checkbox = $ele.querySelector(".pops-panel-switch__core");
        if (isOpen) {
          if (!$input.checked) $checkbox.click();
        } else if ($input.checked) $checkbox.click();
      });
    };
    domUtils.on($oneClickOpen, "click", (event) => {
      domUtils.preventEvent(event);
      clickCallBack(true);
    });
    domUtils.on($oneClickClose, "click", (event) => {
      domUtils.preventEvent(event);
      clickCallBack(false);
    });
  };
  var AutoOpenOrClose = {
    text: (text) => {
      return `
		<p>注：开启是启用该功能、关闭是不启用|不执行该功能</p>
    <a href="javascript:;" class="keyboard-oneClickOpen">一键全部开启</a>
    <br>
    <a href="javascript:;" class="keyboard-oneClickClose">一键全部关闭</a>
    ${
      utils$1.isNull(text)
        ? ""
        : `
      <br>
      <p>${text}</p>
    `
    }
    `;
    },
    afterEnterDeepMenuCallBack,
  };
  function queryGPUInfo() {
    const isFirefox = /Firefox/.test(window.navigator.userAgent);
    const $canvas = domUtils.createElement("canvas");
    const gl = $canvas.getContext("webgl") || $canvas.getContext("experimental-webgl");
    const debugRenderInfo = isFirefox ? null : gl.getExtension("WEBGL_debug_renderer_info");
    return (
      gl.getParameter(debugRenderInfo?.UNMASKED_RENDERER_WEBGL ?? gl?.RENDERER) +
      "&nbsp;&nbsp;hardwareConcurrency=" +
      navigator.hardwareConcurrency
    );
  }
  var PanelGeneralConfig = {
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
              const $left = domUtils.createElement("div", {
                className: "pops-panel-item-left-text",
                innerHTML: `
							<p class="pops-panel-item-left-main-text">WebGL</p>
							<p class="pops-panel-item-left-desc-text"></p>
							`,
              });
              const $leftDesc = $left.querySelector(".pops-panel-item-left-desc-text");
              let gpuInfo = "";
              try {
                gpuInfo = queryGPUInfo();
              } catch (error) {
                log.error(error);
                gpuInfo = error.toString();
              }
              domUtils.html($leftDesc, gpuInfo);
              domUtils.append($li, $left);
              return $li;
            },
            void 0,
            { text: "WebGL" }
          ),
          UIButton("abTestConfig", "测试配置", "查看", void 0, false, false, "primary", () => {
            const $loading = qmsg.default.loading("获取中...");
            const keys = Object.keys(window.localStorage);
            let abTestConfigText;
            let abTestConfigKey = keys.find((it) => {
              return it.startsWith("__tea_sdk_ab_version_");
            });
            if (typeof abTestConfigKey === "string")
              abTestConfigText = JSON.stringify(utils$1.toJSON(window.localStorage.getItem(abTestConfigKey)), null, 2);
            $loading.close();
            if (typeof abTestConfigText === "string")
              UIDialogCode({
                getConfigData() {
                  return abTestConfigText;
                },
                titleText: "abTestConfig",
              });
            else qmsg.default.error("未获取到abTestConfig数据");
          }),
          {
            text: "功能",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UISwitch(
                    "伪装登录",
                    "disguiseLogin",
                    false,
                    void 0,
                    "该功能残缺，在部分区域内会失效或者导致功能异常"
                  ),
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
                views: [UISwitch("【屏蔽】顶部右侧的菜单栏", "shield-topNav-rightMenu")],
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
  var PanelVideoConfig = {
    id: "panel-config-video",
    title: "视频",
    views: [
      {
        text: "",
        type: "container",
        views: [
          {
            text: "功能",
            type: "deepMenu",
            views: [
              {
                text: "功能",
                type: "container",
                views: [
                  UISelect(
                    "清晰度",
                    "chooseVideoDefinition",
                    -2,
                    [
                      {
                        text: "超清 4K",
                        value: -2,
                      },
                      {
                        text: "超清 2K",
                        value: -1,
                      },
                      {
                        text: "高清 1080P",
                        value: 1,
                      },
                      {
                        text: "高清 720P",
                        value: 2,
                      },
                      {
                        text: "标清 540P",
                        value: 3,
                      },
                      {
                        text: "极速",
                        value: 4,
                      },
                      {
                        text: "智能",
                        value: 0,
                      },
                      {
                        text: "无",
                        value: -999,
                      },
                    ],
                    void 0,
                    "优先使用所选清晰度。当前视频不支持时选择可用的较低档位，均不可用时使用智能。"
                  ),
                  UISwitch(
                    "解锁更高画质",
                    "dy-hook-higher-quality",
                    true,
                    void 0,
                    "(不一定生效)显示超清2k、超清4k的画质选项，但是可能会造成卡顿"
                  ),
                  UISelect(
                    "沉浸模式",
                    "fullScreen",
                    false,
                    [
                      {
                        text: "无",
                        value: false,
                      },
                      {
                        text: "隐藏底部信息区域和右侧工具栏",
                        value: "bottomInfoWrap-rightToolBar",
                      },
                      {
                        text: "全部",
                        value: true,
                      },
                      {
                        text: "鼠标进入显示",
                        value: "mouseEnterShow",
                      },
                    ],
                    void 0,
                    "隐藏右侧工具栏、底部信息栏等"
                  ),
                  UISwitch(
                    "监听并关闭【长时间无操作，已暂停播放】弹窗",
                    "dy-video-waitToRemovePauseDialog",
                    true,
                    void 0,
                    "自动监听并检测弹窗"
                  ),
                  UISwitch(
                    "修改复制链接内容",
                    "dy-video-hookCopyLinkButton",
                    true,
                    void 0,
                    "分享->复制链接，复制的内容仅为链接，不包含其它"
                  ),
                  UISwitch(
                    "自动进入网页全屏",
                    "autoEnterElementFullScreen",
                    false,
                    void 0,
                    "网页加载完毕后自动点击网页全屏按钮进入全屏"
                  ),
                  UISelect("双击video动作", "dy-video-doubleClickAction", "", [
                    {
                      text: "点赞",
                      value: "",
                    },
                    {
                      text: "网页全屏",
                      value: "website-fullscreen",
                    },
                    {
                      text: "全屏",
                      value: "fullscreen",
                    },
                  ]),
                  UISwitch("移除video的bottom偏移", "dy-video-removeStyle-bottom"),
                  UISwitch("禁用右侧工具栏的transform", "dy-video-disableRightToolbarTransform"),
                  UISelect(
                    "object-fit",
                    "dy-video-object-fit",
                    "",
                    [
                      {
                        text: "默认",
                        value: "",
                      },
                      {
                        text: "fill（拉伸填满容器）",
                        value: "fill",
                      },
                      {
                        text: "contain（等比缩放至容器内（可能有留白）",
                        value: "contain",
                      },
                      {
                        text: "cover（等比填充并裁剪超出部分）",
                        value: "cover",
                      },
                      {
                        text: "none（原始尺寸）",
                        value: "none",
                      },
                      {
                        text: "scale-down（根据容器大小选择填充或拉伸）",
                        value: "scale-down",
                      },
                    ],
                    void 0,
                    "对video的object-fit属性进行覆盖"
                  ),
                  UISwitch("解除视频文案复制限制", "dy-video-allowSelectTitleText"),
                  UISwitch("收藏夹显示滚动条", "dy-video-playerCollectShowScroll"),
                  UISwitch("评论区时间可跳转", "dy-video-commentTimeJump"),
                  UISwitch("显示点赞、评论、收藏、分享的具体数量", "dy-video-showLikeCommentCollectShareCount"),
                ],
              },
              {
                type: "container",
                text: "",
                views: [
                  {
                    type: "deepMenu",
                    text: "手机模式",
                    views: [
                      {
                        type: "container",
                        text: "",
                        views: [
                          UISwitch("启用", "mobileMode", false, void 0),
                          UISwitch(
                            "自适应评论区",
                            "changeCommentToBottom",
                            true,
                            void 0,
                            "自动根据浏览器的显示调整评论区的位置"
                          ),
                          UISwitch(
                            "修复进度条",
                            "repairProgressBar",
                            false,
                            void 0,
                            "修复移动端不能点击拖拽和定位进度的问题"
                          ),
                          UISwitch(
                            "手势返回关闭评论区",
                            "dy-video-gestureBackCloseComment",
                            false,
                            void 0,
                            "浏览器手势返回时关闭评论区"
                          ),
                        ],
                      },
                    ],
                  },
                  {
                    type: "deepMenu",
                    text: "解析下载",
                    views: [
                      {
                        type: "container",
                        text: "",
                        views: [
                          UISwitch(
                            "视频解析",
                            "parseVideo",
                            true,
                            void 0,
                            "点击视频右侧工具栏的分享按钮-下载（无视<code>该视频不支持下载</code>的提示）"
                          ),
                          UISwitch(
                            "添加下载按钮",
                            "dy-video-downloader-addDownloadButton",
                            true,
                            void 0,
                            "在视频底部组件的最右边添加下载按钮"
                          ),
                          UISwitch(
                            "弹出下载重命名文件名弹窗",
                            "dy-video-popupDownloadRenameFileName",
                            false,
                            void 0,
                            "当点击下载时，如果启用该功能，则弹出下载重命名文件名弹窗，可自定义文件名"
                          ),
                          UIInput(
                            "自定义视频/图片下载文件名",
                            "dy-video-parseVideo-downloadFileName",
                            "{uid}-{nickname}-{desc}-{quality}-{downloadTime}",
                            `
                    <div class="dy-download-option-group">
                      <div>
                        <code>{uid}</code>
                        <p>：作者id</p>
                      </div>
                      <div>
                        <code>{nickname}</code>
                        <p>：作者名</p>
                      </div>
                      <div>
                        <code>{awemeId}</code>
                        <p>：视频id</p>
                      </div>
                      <div>
                        <code>{desc}</code>
                        <p>：视频描述</p>
                      </div>
                      <div>
                        <code>{originDesc}</code>
                        <p>：视频描述(不包含 #话题)</p>
                      </div>
                      <div>
                        <code>{quality}</code>
                        <p>：视频清晰度，例如：3840x2160 @60</p>
                      </div>
                      <div>
                        <code>{quality-t}</code>
                        <p>：视频清晰度，例如：4K、2K</p>
                      </div>
                      <div>
                        <code>{downloadTime}</code>
                        <p>：下载时间，格式为：YYYY-MM-DD_HH_mm_ss</p>
                      </div>
                    </div>
                    <style>
                      .dy-download-option-group{
                        display: flex;
                        flex-direction: column;
                        font-size: .8em;
                      }
                      .dy-download-option-group > div{
                        display: flex;
                      }
                      .dy-download-option-group > div > code{
                        height: fit-content;
                      }
                      .dy-download-option-group > div > p{

                      }
                    </style>
                  `
                          ),
                          UIInput(
                            "自定义音乐下载文件名",
                            "dy-video-parseVideoMusic-downloadFileName",
                            "{author}-{title}-{duration}-{downloadTime}",
                            `
                    <div class="dy-download-option-group">
                      <div>
                        <code>{album}</code>
                        <p>：专辑名</p>
                      </div>
                      <div>
                        <code>{author}</code>
                        <p>：音乐人</p>
                      </div>
                      <div>
                        <code>{title}</code>
                        <p>：音乐名称</p>
                      </div>
                      <div>
                        <code>{duration}</code>
                        <p>：播放时长</p>
                      </div>
                      <div>
                        <code>{downloadTime}</code>
                        <p>：下载时间，格式为：YYYY-MM-DD_HH_mm_ss</p>
                      </div>
                    </div>
                  `
                          ),
                        ],
                      },
                    ],
                  },
                  {
                    type: "deepMenu",
                    text: "自动隐藏控件",
                    views: [
                      {
                        type: "container",
                        text: "视频的底部",
                        views: [
                          UISelect(
                            "自动隐藏的控件",
                            "dy-video-autoHideBottomControls",
                            "",
                            [
                              {
                                text: "无",
                                value: "",
                              },
                              {
                                text: "视频信息",
                                value: "info",
                              },
                              {
                                text: "视频控件",
                                value: "controls",
                              },
                              {
                                text: "视频信息 + 视频控件",
                                value: "info-controls",
                              },
                            ],
                            void 0,
                            "鼠标移入时自动显示，鼠标移除时自动隐藏"
                          ),
                          UISlider(
                            "延迟自动隐藏的时间",
                            "dy-video-autoHideBottomControls-delayTime",
                            3e3,
                            0,
                            8e3,
                            void 0,
                            (value) => {
                              return `${value}ms`;
                            },
                            "设置首次延迟自动隐藏视频信息的时间，单位（ms）",
                            100
                          ),
                        ],
                      },
                      {
                        type: "container",
                        text: "右侧工具栏",
                        views: [
                          UISwitch(
                            "自动隐藏右侧工具栏",
                            "dy-video-rightToolBarAutoHide",
                            false,
                            void 0,
                            "鼠标移入时自动显示，鼠标移除时自动隐藏"
                          ),
                          UISlider(
                            "延迟自动隐藏的时间",
                            "dy-video-rightToolBarAutoHide-delayTime",
                            3e3,
                            0,
                            8e3,
                            void 0,
                            (value) => {
                              return `${value}ms`;
                            },
                            "设置首次延迟自动隐藏视频标题的时间，单位（ms）",
                            100
                          ),
                        ],
                      },
                    ],
                  },
                  {
                    text: "视频区域背景色",
                    type: "deepMenu",
                    views: [
                      {
                        type: "container",
                        text: "",
                        views: [
                          UISwitch("启用", "dy-video-bgColor-enable", false, void 0, "自定义视频背景色"),
                          UIOwn(
                            ($li) => {
                              const $left = domUtils.createElement("div", {
                                className: "pops-panel-item-left-text",
                                innerHTML: `
											<p class="pops-panel-item-left-main-text">视频背景颜色</p>
											<p class="pops-panel-item-left-desc-text">自定义视频背景颜色，包括评论区</p>
											`,
                              });
                              const $right = domUtils.createElement("div", {
                                className: "pops-panel-item-right",
                                innerHTML: `
											<input type="color" class="pops-color-choose" />
											`,
                              });
                              const $color = $right.querySelector(".pops-color-choose");
                              $color.value = Panel.getValue("dy-video-changeBackgroundColor");
                              const $style = domUtils.createElement("style");
                              domUtils.append(document.head, $style);
                              domUtils.on($color, ["input", "propertychange"], () => {
                                log.info("选择颜色：" + $color.value);
                                $style.innerHTML = `
												#sliderVideo > div{
													background: ${$color.value};
												}
												`;
                                Panel.setValue("dy-video-changeBackgroundColor", $color.value);
                              });
                              $li.appendChild($left);
                              $li.appendChild($right);
                              return $li;
                            },
                            { "dy-video-changeBackgroundColor": "#000000" },
                            {
                              text: "视频背景颜色",
                              desc: "自定义视频背景颜色，包括评论区",
                            }
                          ),
                        ],
                      },
                    ],
                  },
                  {
                    type: "deepMenu",
                    text: "倍速播放",
                    views: [
                      {
                        type: "container",
                        text: "",
                        views: [
                          UISwitch("启用", "dy-video-playbackrate", false, void 0, "快捷键请到<code>功能</code>中设置"),
                          UISelect(
                            "固定倍速",
                            "dy-video-playbackrate-select-value",
                            "",
                            [
                              "无",
                              0.25,
                              0.5,
                              0.75,
                              1,
                              1.25,
                              1.5,
                              1.75,
                              2,
                              2.25,
                              2.5,
                              2.75,
                              3,
                              3.25,
                              3.5,
                              3.75,
                              4,
                              5,
                              6,
                              7,
                              8,
                              9,
                              10,
                              11,
                              12,
                              13,
                              14,
                              15,
                              16,
                            ].map((it) => {
                              if (it == "无")
                                return {
                                  text: it,
                                  value: "",
                                };
                              return {
                                text: String(it),
                                value: Number(String(it)),
                              };
                            }),
                            void 0,
                            "选择视频播放的固定速度，该值与快捷键调整的倍速冲突"
                          ),
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            text: "自定义功能快捷键",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UIButtonShortCut(
                    "倍速 -> 小",
                    "视频倍速变小",
                    "dy-video-rate-low",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinVideoPlayerShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "倍速 -> 大",
                    "视频倍速变大",
                    "dy-video-rate-up",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinVideoPlayerShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "沉浸模式（全部）",
                    "可隐藏右侧工具栏、底部信息栏、左上角搜索悬浮栏等",
                    "dy-video-shortcut-immersionMode",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinVideoPlayerShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "沉浸模式（隐藏底部信息区域和右侧工具栏）",
                    "",
                    "dy-video-shortcut-immersionMode-bottomInfoWrap-rightToolBar",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinVideoPlayerShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "切换静音状态",
                    "切换video标签的muted属性",
                    "dy-video-shortcut-changeVideoMuted",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinVideoPlayerShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "视频解析",
                    "解析视频链接",
                    "dy-video-shortcut-parseVideo",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinVideoPlayerShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "倍速播放",
                    "开启/关闭倍速播放功能",
                    "dy-video-shortcut-playbackRate",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinVideoPlayerShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "下一章",
                    "如果视频存在【下一章】按钮，则可通过快捷键快捷触发",
                    "dy-video-shortcut-nextChapter",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinVideoPlayerShortCut.shortCut
                  ),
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
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch("上翻页", "dy-keyboard-hook-arrowUp-w", false, void 0, "W"),
                  UISwitch("下翻页", "dy-keyboard-hook-arrowDown-s", false, void 0, "S"),
                  UISwitch("快退", "dy-keyboard-hook-videoRewind", false, void 0, "A"),
                  UISwitch("快进", "dy-keyboard-hook-videoFastForward", false, void 0, "D"),
                ],
              },
            ],
          },
          {
            text: "过滤器",
            type: "deepMenu",
            views: [
              {
                text: '<a href="https://scriptcat.org/zh-CN/script-show-page/2534#:~:text=%E5%B1%8F%E8%94%BD%E8%A7%84%E5%88%99" target="_blank">点击查看规则</a>',
                type: "container",
                views: [
                  UISwitch("启用", "shieldVideo-exec-network-enable", true, void 0, "开启后以下功能才会生效"),
                  UISwitch(
                    "仅显示被过滤的视频",
                    "shieldVideo-only-show-filtered-video",
                    false,
                    void 0,
                    "只会显示过滤规则命中的视频"
                  ),
                  UISwitch(
                    "添加 {...} 按钮",
                    "shieldVideo-add-parseVideoInfoButton",
                    true,
                    void 0,
                    "在视频的底部的工具栏中显示 {...} 按钮，用于查看视频信息以便于进行添加过滤规则"
                  ),
                  UIButton("视频过滤规则", "可过滤视频", "自定义", void 0, false, false, "primary", () => {
                    DouYinVideoFilter.showView();
                  }),
                ],
              },
              {
                type: "container",
                text: "",
                views: [
                  UIButton("规则导入", "导入自定义的规则", "导入", void 0, false, false, "primary", () => {
                    DouYinVideoFilter.$data.videoFilterRuleStorage.importRules();
                  }),
                  UIButton("规则导出", "导出自定义的规则", "导出", void 0, false, false, "primary", () => {
                    DouYinVideoFilter.$data.videoFilterRuleStorage.exportRules(_SCRIPT_NAME_ + "-视频过滤规则.json");
                  }),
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
            text: "布局屏蔽-播放器-右侧工具栏",
            type: "deepMenu",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                text: AutoOpenOrClose.text(),
                type: "container",
                views: [
                  UISwitch(
                    "【屏蔽】切换播放<code>↑</code><code>↓</code>",
                    "shieldPlaySwitchButton",
                    false,
                    void 0,
                    "在右侧作者头像上方或者是在右侧区域"
                  ),
                  UISwitch("【屏蔽】AI抖音", "blockAIDouYin"),
                  UISwitch("【屏蔽】作者头像", "shieldAuthorAvatar"),
                  UISwitch(
                    "【屏蔽】直播小窗",
                    "blockUserLiveSmallWindow",
                    false,
                    void 0,
                    "当用户直播时出现在头像左边的小窗口"
                  ),
                  UISwitch("【屏蔽】右侧直播时闪烁的头像", "dy-video-blockUserLiveFlashingAvatar", false),
                  UISwitch("【屏蔽】点赞", "shieldLikeButton"),
                  UISwitch("【屏蔽】评论", "shieldCommentButton"),
                  UISwitch("【屏蔽】收藏", "shieldCollectionButton"),
                  UISwitch("【屏蔽】分享", "shieldSharenButton"),
                  UISwitch("【屏蔽】听抖音", "shieldListenDouYinButton"),
                  UISwitch("【屏蔽】看相关", "shieldRelatedRecommendationsButton"),
                  UISwitch("【屏蔽】更多", "shieldMoreButton", false, void 0, "<code>...</code>按钮"),
                ],
              },
            ],
          },
          {
            type: "deepMenu",
            text: "布局屏蔽-播放器-底部-视频信息",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch("【屏蔽】视频信息", "dy-video-bottom-shieldVideoInfoWrap", false),
                  UISwitch(
                    "【屏蔽】<code>点击推荐</code>或<code>共xx人推荐</code>",
                    "dy-video-blockClickRecommend",
                    false
                  ),
                  UISwitch(
                    "【屏蔽】视频标题上面的标签",
                    "dy-video-blockTitleTopTag",
                    false,
                    void 0,
                    "例如：<code>每周精选</code>、<code>抖音精选</code>、<code>游戏评分</code>、<code>购物</code>"
                  ),
                  UISwitch(
                    "【屏蔽】视频标题下面的标签",
                    "dy-video-bottom-shieldVideoUnderTitleTag",
                    false,
                    void 0,
                    "例如：<code>相关搜索</code>、<code>AI搜索</code>、<code>合集</code>、<code>汽水音乐</code>...等"
                  ),
                  UISwitch(
                    "【屏蔽】视频标签",
                    "dy-video-blockVideoTag",
                    false,
                    void 0,
                    "黄色的标签，例如：<code>#女团</code>"
                  ),
                  UISwitch("【屏蔽】及时接收作品更新提醒", "dy-video-blockClickUpdateReminder", false),
                  UISwitch(
                    "【屏蔽】作者声明",
                    "dy-video-blockAuthorDeclaration",
                    false,
                    void 0,
                    "例如：<code>作者声明：虚构演绎，仅供娱乐</code>"
                  ),
                  UISwitch("【屏蔽】识别画面", "dy-video-blockAIIdentifyTheScreen", false),
                ],
              },
            ],
          },
          {
            type: "deepMenu",
            text: "布局屏蔽-播放器-底部-播放器组件",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch("【屏蔽】播放器组件", "shieldBottomVideoToolBar", false, void 0, "整个播放器组件"),
                  UISwitch("【屏蔽】播放", "shieldBottomVideoToolBar-play", false, void 0, "播放|暂停按钮"),
                  UISwitch(
                    "【屏蔽】刷新",
                    "shieldBottomVideoToolBar-refresh",
                    false,
                    void 0,
                    "在直播画面时会存在该控件"
                  ),
                  UISwitch("【屏蔽】播放时长", "shieldBottomVideoToolBar-time"),
                  UISwitch("【屏蔽】章节要点", "shieldBottomVideoToolbar-blockChapterContainer", false),
                  UISwitch("【屏蔽】弹幕容器", "shieldBottomVideoToolbarDanmuContainer"),
                  UISwitch("【屏蔽】AI笔记", "shieldBottomVideoToolbar-aiNotes"),
                  UISwitch("【屏蔽】连播", "shieldBottomVideoToolbar-autoPlay"),
                  UISwitch("【屏蔽】清屏", "shieldBottomVideoToolbar-clearScreen"),
                  UISwitch("【屏蔽】清晰度", "shieldBottomVideoToolbar-playclarity"),
                  UISwitch("【屏蔽】倍速", "shieldBottomVideoToolbar-playback"),
                  UISwitch("【屏蔽】稍后再看", "shieldBottomVideoToolbar-watchLater"),
                  UISwitch("【屏蔽】小窗模式", "shieldBottomVideoToolbar-miniMode"),
                  UISwitch("【屏蔽】音量", "shieldBottomVideoToolbar-volume"),
                  UISwitch("【屏蔽】网页全屏", "shieldBottomVideoToolbar-pageFullScreen"),
                  UISwitch("【屏蔽】进入全屏", "shieldBottomVideoToolbar-fullScreen"),
                ],
              },
            ],
          },
          {
            type: "deepMenu",
            text: "布局屏蔽-播放器-右键菜单",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch("【屏蔽】清屏", "dy-video-player-block-right-menu-clearScreen"),
                  UISwitch("【屏蔽】评论", "dy-video-player-block-right-menu-comment"),
                  UISwitch("【屏蔽】赞", "dy-video-player-block-right-menu-like"),
                  UISwitch("【屏蔽】进入作者主页", "dy-video-player-block-right-menu-enterAuthorHomePage"),
                  UISwitch("【屏蔽】推荐给朋友", "dy-video-player-block-right-menu-recommendToFriends"),
                  UISwitch("【屏蔽】分享", "dy-video-player-block-right-menu-share"),
                  UISwitch("【屏蔽】不感兴趣", "dy-video-player-block-right-menu-notInterested"),
                  UISwitch("【屏蔽】意见反馈", "dy-video-player-block-right-menu-feedback"),
                  UISwitch("【屏蔽】举报", "dy-video-player-block-right-menu-report"),
                  UISwitch("【屏蔽】进入详情页", "dy-video-player-block-right-menu-enterDetailsPage"),
                ],
              },
              {
                type: "container",
                text: "直播视频",
                views: [
                  UISwitch("【屏蔽】不感兴趣", "dy-video-player-block-right-menu-live-not-interested"),
                  UISwitch("【屏蔽】举报", "dy-video-player-block-right-menu-live-report"),
                  UISwitch("【屏蔽】在新标签页打开直播间", "dy-video-player-block-right-menu-live-open-blank-room"),
                ],
              },
            ],
          },
          {
            type: "deepMenu",
            text: "布局屏蔽-播放器-其它",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch("【屏蔽】右侧的展开评论按钮", "shieldRightExpandCommentButton"),
                  UISwitch("【屏蔽】搜索悬浮栏", "shieldSearchFloatingBar", false, void 0, "一般出现在左上角"),
                  UISwitch(
                    "【屏蔽】网页全屏关闭按钮",
                    "shieldCloseFullScreenButton",
                    false,
                    void 0,
                    "一般开启网页全屏后出现在左上角"
                  ),
                  UISwitch(
                    "【屏蔽】购物信息",
                    "dy-video-blockShopInfo",
                    true,
                    void 0,
                    "该元素出现在视频底部的用户名、标题信息的上面"
                  ),
                  UISwitch("【屏蔽】弹幕", "dy-video-blockDanmaku"),
                  UISwitch(
                    "【屏蔽】中间的播放图标",
                    "dy-video-blockStartPlayIcon",
                    false,
                    void 0,
                    "该图标暂停视频时显示在视频中间"
                  ),
                  UISwitch("【屏蔽】ESC或Y可退出网页全屏", "dy-video-watchAndRemoveFullScreenTip", false),
                  UISwitch("【屏蔽】消息", "dy-video-blockMessage", false, void 0, "一般出现在视频的右上角"),
                ],
              },
            ],
          },
          {
            text: "布局屏蔽-评论区",
            type: "deepMenu",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text("顶部的TAB"),
                views: [
                  UISwitch("【屏蔽】详情", "dy-video-comment-blockDetails"),
                  UISwitch("【屏蔽】TA的作品", "dy-video-comment-blockTAWork"),
                  UISwitch("【屏蔽】评论", "dy-video-comment-blockComment"),
                  UISwitch("【屏蔽】合集", "dy-video-comment-blockCollection"),
                  UISwitch("【屏蔽】问AI", "dy-video-comment-blockAskAI"),
                  UISwitch("【屏蔽】相关推荐", "dy-video-comment-blockRelatedRecommend"),
                  UISwitch("【屏蔽】热点", "dy-video-comment-blockHotSpot"),
                ],
              },
              {
                type: "container",
                text: "评论下方的工具栏",
                views: [
                  UISwitch("【屏蔽】回复", "dy-video-comment-blockReply"),
                  UISwitch("【屏蔽】分享", "dy-video-comment-blockShare"),
                  UISwitch("【屏蔽】点赞", "dy-video-comment-blockLike"),
                  UISwitch("【屏蔽】不喜欢", "dy-video-comment-blockDislike"),
                ],
              },
              {
                type: "container",
                text: "其它",
                views: [
                  UISwitch("【屏蔽】底部的评论工具栏", "dy-video-shieldUserCommentToolBar"),
                  UISwitch(
                    "【屏蔽】大家都在搜",
                    "dy-video-shieldUserCommentEveryOneAllSearch",
                    false,
                    void 0,
                    "在评论区的顶部出现"
                  ),
                ],
              },
            ],
          },
          {
            type: "deepMenu",
            text: "布局屏蔽-直播",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch(
                    "【屏蔽】点击或按<code>F</code>进入直播间",
                    "dy-video-live-block-tipClickOrKeyboardFEnterLiveRoom"
                  ),
                  UISwitch("【屏蔽】小黄车", "dy-video-live-block-yellowCar"),
                  UISwitch("【屏蔽】本场高光", "dy-video-live-block-highlight"),
                ],
              },
              {
                type: "container",
                text: "播放器组件",
                views: [UISwitch("【屏蔽】刷新", "dy-video-live-block-playComponents-refresh")],
              },
            ],
          },
        ],
      },
    ],
  };
  var PanelSearchConfig = {
    id: "panel-config-search",
    title: "搜索",
    views: [
      {
        text: "",
        type: "container",
        views: [
          {
            text: "功能",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UISelect("搜索结果类型", "dy-search-setSearchResultType", "", [
                    {
                      text: "无",
                      value: "",
                    },
                    {
                      text: "综合",
                      value: "general",
                    },
                    {
                      text: "视频",
                      value: "video",
                    },
                    {
                      text: "用户",
                      value: "user",
                    },
                    {
                      text: "直播",
                      value: "live",
                    },
                  ]),
                  UISwitch("阻止屏蔽搜索框的右键菜单", "dy-search-allowContextMenu", false),
                  UISwitch(
                    "禁止点击视频区域进入全屏",
                    "dy-search-disableClickToEnterFullScreen",
                    false,
                    void 0,
                    "禁止点击视频区域时会触发自动进入全屏功能"
                  ),
                  UISelect(
                    "自动进入网页全屏",
                    "search-autoEnterElementFullScreen",
                    0,
                    () => [
                      {
                        text: `跟随主设置（${PopsPanelStorageApi.get("autoEnterElementFullScreen") ? "是" : "否"}）`,
                        value: -1,
                      },
                      {
                        text: "是",
                        value: 1,
                      },
                      {
                        text: "否",
                        value: 0,
                      },
                    ],
                    void 0,
                    ["视频", "功能", "自动进入网页全屏"].map((it) => `<code>${it}</code>`).join("-")
                  ),
                  UISelect(
                    "搜索结果-视频-显示样式",
                    "dy-search-setSearchResultFilterWithVideoStyle",
                    "",
                    [
                      {
                        text: "无",
                        value: "",
                      },
                      {
                        text: "单列",
                        value: "one",
                      },
                      {
                        text: "双列",
                        value: "double",
                      },
                    ],
                    void 0,
                    "当屏幕宽度<=<code>800px</code>时，该功能才会生效"
                  ),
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
            text: "布局屏蔽",
            type: "deepMenu",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                text: AutoOpenOrClose.text(),
                type: "container",
                views: [
                  UISwitch(
                    "【屏蔽】相关搜索",
                    "douyin-search-shieldReleatedSearches",
                    false,
                    void 0,
                    "屏蔽右边的相关搜索"
                  ),
                  UISwitch("【屏蔽】AI问一问", "douyin-search-blockAIAsk", false, void 0, "相关搜索上面的问一问"),
                  UISwitch(
                    "【屏蔽】问问AI",
                    "douyin-search-blockAskAI",
                    false,
                    void 0,
                    "为你找到以下结果，问问AI智能总结内容"
                  ),
                  UISwitch("【屏蔽】AI为你生成回答", "dy-search-blockAIAssistant"),
                  UISwitch("【屏蔽】用户直播时闪烁的头像", "dy-search-blockUserLiveFlashingAvatar"),
                  UISwitch("【屏蔽】关键词选项", "dy-search-blockKeywordsOptions"),
                  UISwitch("【屏蔽】侧边栏", "dy-search-blockSideBar"),
                ],
              },
              {
                type: "container",
                text: "",
                views: [
                  UISwitch("【屏蔽】多列", "dy-search-blockColumn"),
                  UISwitch("【屏蔽】单列", "dy-search-blockSingleColumn"),
                  UISwitch("【屏蔽】筛选", "dy-search-blockFilter"),
                ],
              },
            ],
          },
          {
            text: "布局屏蔽-左侧导航栏",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UISelect(
                    "【屏蔽】左侧导航栏",
                    "search-shieldLeftNavigator",
                    -1,
                    () => [
                      {
                        text: `跟随主设置（${PopsPanelStorageApi.get("shieldLeftNavigator") ? "是" : "否"}）`,
                        value: -1,
                      },
                      {
                        text: "是",
                        value: 1,
                      },
                      {
                        text: "否",
                        value: 0,
                      },
                    ],
                    void 0,
                    ["通用", "布局屏蔽-左侧导航栏", "【屏蔽】左侧导航栏"].map((it) => `<code>${it}</code>`).join("-")
                  ),
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  var PanelLiveConfig = {
    id: "panel-config-live",
    title: "直播",
    views: [
      {
        text: "",
        type: "container",
        views: [
          {
            text: "功能",
            type: "deepMenu",
            views: [
              {
                text: "功能",
                type: "container",
                views: [
                  UISelect(
                    "清晰度",
                    "live-chooseQuality",
                    "origin",
                    (() => {
                      return Object.keys(VideoQualityMap).map((key) => {
                        return {
                          value: key,
                          text: VideoQualityMap[key].label,
                        };
                      });
                    })(),
                    void 0,
                    "自行选择清晰度"
                  ),
                  UISwitch(
                    "自动进入网页全屏",
                    "live-autoEnterElementFullScreen",
                    false,
                    void 0,
                    "网页加载完毕后自动点击网页全屏按钮进入全屏"
                  ),
                  UISwitch(
                    "监听并关闭【长时间无操作，已暂停播放】弹窗",
                    "live-waitToRemovePauseDialog",
                    true,
                    void 0,
                    "自动监听并检测弹窗"
                  ),
                  UISwitch("禁止自动播放", "live-pauseVideo", false),
                  UISwitch("自动关闭聊天室", "dy-live-autoCloseChatRoom", false, void 0, "自动点击关闭聊天室按钮"),
                  UISwitch("禁用鼠标滚轮切换直播间", "live-prevent-wheel-switchLiveRoom"),
                  UISelect("双击video动作", "dy-live-doubleClickAction", "", [
                    {
                      text: "点赞（默认）",
                      value: "",
                    },
                    {
                      text: "网页全屏",
                      value: "website-fullscreen",
                    },
                    {
                      text: "全屏",
                      value: "fullscreen",
                    },
                  ]),
                  UISelect("单击video动作", "dy-live-oneClickAction", "", [
                    {
                      text: "无（默认）",
                      value: "",
                    },
                    {
                      text: "切换播放状态",
                      value: "switch-video-play-state",
                    },
                  ]),
                  UISwitch("显示直播间在线观众具体人数", "dy-live-showLiveRoomAudienceCount", false),
                ],
              },
              {
                text: "视频区域背景色",
                type: "container",
                views: [
                  UISwitch("启用", "live-bgColor-enable", false, void 0, "自定义视频背景色"),
                  UIOwn(
                    ($li) => {
                      const $left = domUtils.createElement("div", {
                        className: "pops-panel-item-left-text",
                        innerHTML: `
											<p class="pops-panel-item-left-main-text">视频背景颜色</p>
											<p class="pops-panel-item-left-desc-text">自定义视频背景颜色</p>
											`,
                      });
                      const $right = domUtils.createElement("div", {
                        className: "pops-panel-item-right",
                        innerHTML: `
											<input type="color" class="pops-color-choose" />
											`,
                      });
                      const $color = $right.querySelector(".pops-color-choose");
                      $color.value = Panel.getValue("live-changeBackgroundColor");
                      domUtils.on($color, ["input", "propertychange"], () => {
                        log.info("选择颜色：" + $color.value);
                        Panel.setValue("live-changeBackgroundColor", $color.value);
                      });
                      $li.appendChild($left);
                      $li.appendChild($right);
                      return $li;
                    },
                    { "live-changeBackgroundColor": "#000000" },
                    {
                      text: "视频背景颜色",
                      desc: "自定义视频背景颜色",
                    }
                  ),
                ],
              },
            ],
          },
          {
            text: "自定义功能快捷键",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UIButtonShortCut(
                    "【屏蔽】顶栏信息",
                    "",
                    "live-shieldTopToolBarInfo",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinLiveShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "【屏蔽】小黄车",
                    "",
                    "dy-live-shortcut-shielYellowCar",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinLiveShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "【屏蔽】聊天室",
                    "",
                    "dy-live-block-chatroom",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinLiveShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "【屏蔽】礼物特效",
                    "",
                    "dy-live-shieldGiftEffects",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinLiveShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "【屏蔽】底部的礼物栏",
                    "",
                    "dy-live-shortcut-shieldGiftColumn",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinLiveShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "切换静音状态",
                    "切换video标签的muted属性",
                    "dy-live-shortcut-changeVideoMuted",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinLiveShortCut.shortCut
                  ),
                  UIButtonShortCut(
                    "切换播放状态",
                    "可快捷进行<code>播放</code>/<code>暂停</code>",
                    "dy-live-shortcut-switchPlayState",
                    void 0,
                    "点击录入快捷键",
                    void 0,
                    DouYinLiveShortCut.shortCut
                  ),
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
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch("三屏画面", "dy-live-threeScreen", false, void 0, "S"),
                  UISwitch("刷新", "dy-live-refresh", false, void 0, "R"),
                  UISwitch("屏幕旋转", "dy-live-screenRotation", false, void 0, "D"),
                  UISwitch("开启小窗模式", "dy-live-enableSmallWindowMode", false, void 0, "U"),
                  UISwitch("切换直播间", "dy-live-switchLiveRoom", false, void 0, "↑↓"),
                  UISwitch("快捷键送礼", "dy-live-quickGift", false, void 0, "E"),
                ],
              },
            ],
          },
          {
            type: "deepMenu",
            text: "聊天室消息过滤器",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: "",
                views: [
                  UISwitch("启用", "live-danmu-shield-rule-enable"),
                  UISwitch("【屏蔽】送礼信息", "live-danmu-shield-gift"),
                  UISwitch("【屏蔽】福袋口令", "live-danmu-shield-lucky-bag"),
                  UISwitch("【屏蔽】emoji|图片|表情包", "live-message-shield-method-emoji-chat"),
                  UISwitch(
                    "【屏蔽】信息播报",
                    "live-message-shield-room-message",
                    false,
                    void 0,
                    "如：xxx 为主播加了 xx分、恭喜xxx等"
                  ),
                ],
              },
              {
                type: "container",
                text: "",
                views: [
                  UIOwn(($li) => {
                    const $textareaWrapper = domUtils.createElement(
                      "div",
                      {
                        className: "pops-panel-textarea",
                        innerHTML: `<textarea placeholder="请输入屏蔽规则，每行一个\n例如：屏蔽包含'主播'的消息\n主播" style="height:350px;"></textarea>`,
                      },
                      { style: "width: 100%;" }
                    );
                    const textarea = $textareaWrapper.querySelector("textarea");
                    textarea.value = DouYinLiveMessageFilter.get();
                    domUtils.on(
                      textarea,
                      ["input", "propertychange"],
                      utils$1.debounce(function () {
                        DouYinLiveMessageFilter.set(textarea.value);
                        DouYinLiveMessageFilter.initRule();
                      }, 1e3)
                    );
                    $li.appendChild($textareaWrapper);
                    return $li;
                  }),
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
            text: "布局屏蔽-视频区域内",
            type: "deepMenu",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                text: AutoOpenOrClose.text(),
                type: "container",
                views: [
                  UISwitch(
                    "【屏蔽】顶栏信息",
                    "live-shieldTopToolBarInfo",
                    false,
                    void 0,
                    "包括直播作者、右侧的礼物展馆"
                  ),
                  UISwitch("【屏蔽】底部的礼物栏", "live-shieldGiftColumn"),
                  UISwitch("【屏蔽】礼物特效", "live-shieldGiftEffects"),
                  UISwitch("【屏蔽】福袋", "live-shieldLucky"),
                  UISwitch("【屏蔽】小黄车", "live-shielYellowCar"),
                  UISwitch(
                    "【屏蔽】点亮展馆帮主播集星",
                    "live-block-exhibition-banner-dylive-tooltip",
                    false,
                    void 0,
                    "礼物展馆下面的悬浮提示"
                  ),
                ],
              },
              {
                type: "container",
                text: "弹幕",
                views: [
                  UISwitch("【屏蔽】弹幕", "live-shieldDanmuku"),
                  UISwitch("【屏蔽】送礼信息", "dy-live-danmaku-block-gift"),
                  UISwitch("【屏蔽】福袋口令", "dy-live-danmaku-block-lucky-bag"),
                ],
              },
              {
                type: "container",
                text: "右键菜单",
                views: [
                  UISwitch(
                    "【屏蔽】下载客户端",
                    "dy-live-blockVideoRightMenu-downloadClient",
                    true,
                    void 0,
                    "屏蔽右键菜单项"
                  ),
                ],
              },
            ],
          },
          {
            type: "deepMenu",
            text: "布局屏蔽-播放器-底部-播放器组件",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text(),
                views: [UISwitch("【屏蔽】播放器组件", "dy-live-player-block", false, void 0, "整个播放器组件")],
              },
              {
                type: "container",
                text: "",
                views: [
                  UISwitch("【屏蔽】播放", "dy-live-player-block-play", false, void 0, "播放|暂停按钮"),
                  UISwitch("【屏蔽】刷新", "dy-live-player-block-refresh"),
                ],
              },
              {
                type: "container",
                text: "",
                views: [
                  UISwitch("【屏蔽】清晰度", "dy-live-player-block-playclarity"),
                  UISwitch("【屏蔽】三屏画面", "dy-live-player-block-threeScreen"),
                  UISwitch("【屏蔽】屏幕旋转", "dy-live-player-block-rotate"),
                  UISwitch("【屏蔽】弹幕开关", "dy-live-player-block-danmukuSwitch"),
                  UISwitch("【屏蔽】礼物设置", "dy-live-player-block-giftSetting"),
                  UISwitch("【屏蔽】音量", "dy-live-player-block-volume"),
                  UISwitch("【屏蔽】小窗模式", "dy-live-player-block-miniMode"),
                  UISwitch("【屏蔽】网页全屏", "dy-live-player-block-pageFullScreen"),
                  UISwitch("【屏蔽】进入全屏", "dy-live-player-block-fullScreen"),
                ],
              },
            ],
          },
          {
            text: "布局屏蔽-聊天室",
            type: "deepMenu",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                text: AutoOpenOrClose.text(),
                type: "container",
                views: [
                  UISwitch("【屏蔽】聊天室", "live-shieldChatRoom"),
                  UISwitch("【屏蔽】副屏", "live-shieldDoubleScreen", false, void 0, "直播副屏，显示在贵宾席的上面"),
                  UISwitch("【屏蔽】贵宾席", "live-shielChatRoomVipSeats"),
                  UISwitch("【屏蔽】用户等级图标", "dy-live-shieldUserLevelIcon"),
                  UISwitch("【屏蔽】VIP图标", "dy-live-shieldUserVIPIcon"),
                  UISwitch("【屏蔽】粉丝牌", "dy-live-shieldUserFansIcon"),
                  UISwitch(
                    "【屏蔽】信息播报",
                    "dy-live-shieldMessage",
                    false,
                    void 0,
                    "顶部左右滚动播报（xxx进入/加入了直播间），底部滚动播报（xxx来了，xxx给主播点赞）"
                  ),
                  UISwitch(
                    "【屏蔽】底部遮挡区域",
                    "dy-live-blockBottomArea",
                    true,
                    void 0,
                    "该元素会遮挡部分聊天信息，导致显示不全"
                  ),
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  var PanelUserConfig = {
    id: "panel-config-user",
    title: "用户",
    views: [
      {
        type: "container",
        text: "",
        views: [
          {
            type: "deepMenu",
            text: "功能",
            views: [
              {
                text: "功能",
                type: "container",
                views: [
                  UISwitch("显示UID", "dy-user-addShowUserUID", true, void 0, "在用户信息区域下方显示当前用户的uid"),
                  UISwitch(
                    "收藏音乐下载",
                    "dy-user-music-download",
                    true,
                    void 0,
                    "在用户主页「收藏-音乐」列表的每条音乐卡片右上角添加下载按钮（左键直接下载，右键打开解析弹窗）"
                  ),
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
          {
            type: "deepMenu",
            text: "布局屏蔽-用户信息",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch("【屏蔽】用户名", "dy-user-block-name"),
                  UISwitch("【屏蔽】关注", "dy-user-block-follow"),
                  UISwitch("【屏蔽】粉丝", "dy-user-block-fans"),
                  UISwitch("【屏蔽】获赞", "dy-user-block-likes"),
                  UISwitch("【屏蔽】抖音号", "dy-user-block-id"),
                  UISwitch("【屏蔽】IP属地", "dy-user-block-ip"),
                  UISwitch("【屏蔽】年龄", "dy-user-block-age"),
                  UISwitch("【屏蔽】介绍", "dy-user-block-intro"),
                ],
              },
              {
                type: "container",
                text: "",
                views: [
                  UISwitch("【屏蔽】分享主页", "dy-user-block-shareHomeButton"),
                  UISwitch("【屏蔽】...", "dy-user-block-moreButton"),
                  UISwitch("【屏蔽】关注", "dy-user-block-followButton"),
                  UISwitch("【屏蔽】私信", "dy-user-block-messageButton"),
                ],
              },
            ],
          },
          {
            type: "deepMenu",
            text: "布局屏蔽-作品",
            afterEnterDeepMenuCallBack: AutoOpenOrClose.afterEnterDeepMenuCallBack,
            views: [
              {
                type: "container",
                text: AutoOpenOrClose.text(),
                views: [
                  UISwitch("【屏蔽】作品", "dy-user-works-block-works"),
                  UISwitch("【屏蔽】推荐", "dy-user-works-block-recommend"),
                  UISwitch("【屏蔽】喜欢", "dy-user-works-block-likes"),
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  var MPanelShareUserConfig = {
    id: "m-panel-config-share-user",
    title: "主页",
    headerTitle: "/share/user<br />主页",
    views: [
      {
        text: "",
        type: "container",
        views: [
          {
            text: "覆盖点击事件",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UISwitch("视频合集", "m-dy-share-user-coverPlayletList", true, void 0, "正确跳转视频合集页面"),
                  UISwitch("视频列表", "m-dy-share-user-coverPostListContainer", true, void 0, "正确跳转视频页面"),
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  var MPanelShareNoteConfig = {
    id: "m-panel-config-share-note",
    title: "笔记",
    headerTitle: "/share/note<br />笔记",
    views: [
      {
        text: "",
        type: "container",
        views: [
          {
            text: "覆盖点击事件",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UISwitch(
                    "精彩图文",
                    "m-dy-share-note-coverExcitingGraphicsAndText",
                    true,
                    void 0,
                    "正确跳转笔记页面"
                  ),
                  UISwitch("用户", "m-dy-share-note-coverUser", true, void 0, "正确跳转用户主页"),
                  UISwitch("话题", "m-dy-share-note-coverHashTag", true, void 0, "正确跳转相关话题"),
                  UISwitch("音乐", "m-dy-share-note-coverMusic", true, void 0, "正确跳转相关音乐"),
                  UISwitch("相关推荐", "m-dy-share-note-coverRecommend", true, void 0, "正确跳转笔记页面"),
                ],
              },
            ],
          },
          {
            text: "屏蔽元素",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UISwitch("【屏蔽】评论", "m-dy-share-note-blockComment", false),
                  UISwitch("【屏蔽】相关推荐", "m-dy-share-note-blockRecommend", false),
                  UISwitch("【屏蔽】底部工具栏", "m-dy-share-note-blockFooterToobar", false),
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  var MPanelShareChallengeConfig = {
    id: "m-panel-config-share-challenge",
    title: "话题",
    headerTitle: "/share/challenge<br />话题",
    views: [
      {
        text: "",
        type: "container",
        views: [
          {
            text: "覆盖点击事件",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [
                  UISwitch("顶部区域", "m-dy-share-challenge-coverTopJump", true, void 0, "阻止跳转至下载页面"),
                  UISwitch("视频卡片", "m-dy-share-challenge-coverVideoCard", true, void 0, "正确跳转视频页面"),
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  var MPanelShareVideoConfig = {
    id: "m-panel-config-share-video",
    title: "视频",
    headerTitle: "/share/video<br />视频",
    views: [
      {
        text: "",
        type: "container",
        views: [
          {
            text: "覆盖点击事件",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [UISwitch("全局点击", "m-dy-share-video-coverGlobalClick", true, void 0, "阻止跳转至下载页")],
              },
            ],
          },
        ],
      },
    ],
  };
  var MPanelShareMusicConfig = {
    id: "m-panel-config-share-music",
    title: "音乐",
    headerTitle: "/share/music<br />音乐",
    views: [
      {
        text: "",
        type: "container",
        views: [
          {
            text: "覆盖点击事件",
            type: "deepMenu",
            views: [
              {
                text: "",
                type: "container",
                views: [UISwitch("视频卡片", "m-dy-share-music-coverVideoCard", true, void 0, "正确跳转视频页面")],
              },
            ],
          },
        ],
      },
    ],
  };
  var PanelRecommendConfig = {
    id: "panel-config-recommend",
    title: "推荐",
    views: [
      {
        text: "功能",
        type: "container",
        views: [
          UISwitch("禁止自动播放", "dy-recommend-pauseVideo", false),
          UISelect(
            "自动连播",
            "dy-recommend-automaticContinuousPlayback",
            false,
            [
              {
                text: "无",
                value: false,
              },
              {
                text: "顺序",
                value: true,
              },
              {
                text: "顺序+合集",
                value: "Sequence+Collection",
              },
            ],
            void 0,
            "注意：请勿和推荐页面自带的<code>连播</code>功能同时使用"
          ),
          UISwitch("禁用视频满意评价", "dy-recommend-disableVideoSatisfaction"),
          UISwitch(
            "[beta] 随机用户画像",
            "dy-hook-recommend-no-user-profile",
            void 0,
            void 0,
            "用随机的用户画像去拉取推荐视频"
          ),
        ],
      },
    ],
  };
  var PanelFollowrConfig = {
    id: "panel-config-follow",
    title: "关注",
    views: [
      {
        text: "布局屏蔽-关注列表",
        type: "container",
        views: [UISwitch("【屏蔽】用户直播时闪烁的头像", "dy-follow-blockUserLiveFlashingAvatar")],
      },
    ],
  };
  var PanelHotConfig = {
    id: "panel-config-hot",
    title: "热点榜",
    views: [
      {
        text: "布局屏蔽",
        type: "container",
        views: [UISwitch("【屏蔽】右侧抖音热榜", "dy-hot-blockRightHotList")],
      },
    ],
  };
  var PanelChatConfig = {
    id: "panel-config-chat",
    title: "聊天",
    views: [
      {
        type: "container",
        text: "续火花",
        views: [
          UISwitch("启用", "dy-chat-autoKeepTheSparkAlive", false),
          UIButton(
            "最后执行时间",
            "自动执行续火花的时间，可点击按钮进行时间重置",
            () => {
              const timeStamp = Panel.getValue("dy-chat-autoKeepTheSparkAlive-latestRunTimeStamp");
              if (timeStamp) return utils$1.formatTime(timeStamp);
              return "无";
            },
            void 0,
            false,
            false,
            "primary",
            () => {
              if (confirm("是否要重置最后执行时间？")) {
                Panel.deleteValue("dy-chat-autoKeepTheSparkAlive-latestRunTimeStamp");
                qmsg.default.success("重置成功");
              }
            }
          ),
          UIInput(
            "",
            "dy-chat-autoKeepTheSparkAlive-sendText",
            "续火花",
            "用于发送消息的内容",
            void 0,
            "请输入发送消息的内容"
          ),
          UITextArea("用户列表", "dy-chat-autoKeepTheSparkAlive-userList", "", "用户uid，每行一个（注意：不是抖音号）"),
        ],
        afterAddToUListCallBack(viewConfig, container) {
          const $style = document.createElement("style");
          $style.textContent = `
            [data-key="dy-chat-autoKeepTheSparkAlive-userList"] .pops-panel-textarea textarea{
                height: 150px;
            }
          `;
          container.target?.appendChild($style);
        },
      },
    ],
  };
  PanelContent.addContentConfig([
    PanelGeneralConfig,
    PanelVideoConfig,
    PanelRecommendConfig,
    PanelSearchConfig,
    PanelLiveConfig,
    PanelFollowrConfig,
    PanelUserConfig,
    PanelChatConfig,
    PanelHotConfig,
  ]);
  PanelContent.addContentConfig([
    MPanelShareUserConfig,
    MPanelShareNoteConfig,
    MPanelShareChallengeConfig,
    MPanelShareVideoConfig,
    MPanelShareMusicConfig,
  ]);
  PanelMenu.addMenuOption({
    key: "show_pops_m_panel_setting",
    text: "⚙ 移动端设置",
    autoReload: false,
    isStoreValue: false,
    showText(text) {
      return text;
    },
    callback: () => {
      Panel.showPanel(PanelContent.getConfig(1), `${Panel.$data.scriptName}-移动端设置`);
    },
  });
  Panel.init();
  if (MDouYinRouter.isMDouYin()) MDouYin.init();
  else DouYin.init();
})(DOMUtils, pops, Utils, Qmsg);
