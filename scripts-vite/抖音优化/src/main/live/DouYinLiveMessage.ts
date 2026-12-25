import { addStyle, log, utils } from "@/env";
import { DouYinRouter } from "@/router/DouYinRouter";
import { DouYinLiveMessageFilter } from "./DouYinLiveMessageFilter";

export const DouYinLiveMessage = {
  /**
   * 消息过滤
   */
  filterMessage() {
    log.info("消息过滤");
    const lockFn = new utils.LockFunction(() => {
      if (!DouYinRouter.isLive()) return;
      DouYinLiveMessageFilter.change();
    });
    DouYinLiveMessageFilter.init();
    const observer = utils.mutationObserver(document.body, {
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
      addStyle(/*css*/ `
				/* 修复一下聊天室屏蔽了某些聊天导致上下抖动不停 */
				.webcast-chatroom___list > div{
					height: 100% !important;
				}
			`),
      () => observer.disconnect(),
    ];
  },
  /**
   * 执行消息过滤
   * @returns {boolean}
   * + true 过滤
   * + false 不过滤
   */
  execFilter(messageInst: any, method: string) {
    return DouYinLiveMessageFilter.checkMessageFilter(messageInst, method);
  },
  /**
   * 定时裁剪直播间聊天区早期消息 DOM 节点，防止长时间挂机内存泄漏
   */
  trimChatRoomNodes(maxNodes = 80) {
    log.info(`启用直播间聊天室消息 DOM 裁剪（最多保留 ${maxNodes} 条）`);
    const timerId = window.setInterval(() => {
      if (!DouYinRouter.isLive()) return;
      const $chatroom = document.querySelector("#chatroom");
      if (!$chatroom) return;
      const items = $chatroom.querySelectorAll("[data-index]");
      if (items.length <= maxNodes) return;
      const removeCount = items.length - maxNodes;
      for (let i = 0; i < removeCount; i++) {
        items[i].remove();
      }
    }, 5000);
    return [
      () => {
        window.clearInterval(timerId);
      },
    ];
  },
};
