import { message } from "antd";
import { parseText } from "./textParser";

export type ActionType =
  | "navigate"
  | "scroll"
  | "openModal"
  | "closeModal"
  | "custom";
export type EventType = "onClick" | "onHover" | "onDoubleClick";

export interface Action {
  id: string;
  event: EventType;
  actionType: ActionType;
  target: string;
  label?: string;
  openInNewTab?: boolean;
  smoothScroll?: boolean;
  delay?: number;
}

export const executeAction = (action: Action, data?: any) => {
  const realTarget = parseText(action.target, data);

  const run = () => {
    switch (action.actionType) {
      case "navigate":
        if (!action.target) return;
        if (action.openInNewTab) {
          window.open(realTarget, "_blank");
        } else {
          window.location.href = realTarget;
        }
        break;

      case "scroll":
        if (!action.target) return;
        try {
          const element = document.querySelector(realTarget);
          if (element) {
            element.scrollIntoView({
              behavior: action.smoothScroll ? "smooth" : "auto",
              block: "start",
            });
          } else {
            console.warn(`Không tìm thấy phần tử: ${realTarget}`);
            message.warning(`Không tìm thấy section: ${realTarget}`);
          }
        } catch (e) {
          console.error("Lỗi scroll:", e);
        }
        break;

      case "openModal":
        if (!action.target) return;
        const modalId = realTarget.startsWith("#")
          ? realTarget.substring(1)
          : realTarget;
        const modalEvent = new CustomEvent("openModal", {
          detail: { modalId },
        });
        window.dispatchEvent(modalEvent);
        break;

      case "closeModal":
        const closeModalEvent = new CustomEvent("closeModal");
        window.dispatchEvent(closeModalEvent);
        break;

      case "custom":
        try {
          // Nguy hiểm: Chỉ dùng nếu bạn tin tưởng người nhập code (Admin)
          // new Function giúp chạy string như code JS
          // eslint-disable-next-line no-new-func
          const func = new Function(action.target);
          func();
        } catch (error) {
          console.error("Lỗi chạy custom script:", error);
          message.error("Lỗi kịch bản Custom JS");
        }
        break;
    }
  };

  // Xử lý Delay (nếu có)
  if (action.delay && action.delay > 0) {
    setTimeout(run, action.delay);
  } else {
    run();
  }
};
