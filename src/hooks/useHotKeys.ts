import { useEffect } from "react";
import { useEditor } from "@craftjs/core";
import { message } from "antd";

import { useClipboard } from "./useClipboard";
import { isLastSection } from "../utils/editorCheck";

const useHotKeys = () => {
  const { selected, actions, query } = useEditor((state) => {
    return {
      selected: state.events.selected,
    };
  });

  // actions
  const { copy, cut, paste } = useClipboard();

  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      // Kiểm tra xem user có đang focus vào input/textarea không
      const target = e.target as HTMLElement;
      const isTyping =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      const firstSelectedId =
        selected.size > 0 ? selected.values().next().value : null;

      // 1. Xóa component
      if (e.key === "Delete" || e.key === "Backspace") {
        if (isTyping) {
          return;
        }

        if (firstSelectedId) {
          const node = query.node(firstSelectedId).get();
          if (
            // kiểm tra Section có chứa ảnh nền không
            (node.data.name === "Section" ||
              node.data.displayName === "Section") &&
            node.data.props.imageUrl
          ) {
            e.preventDefault();
            actions.setProp(firstSelectedId, (props: any) => {
              if (props.imageUrl) props.imageUrl = "";
            });
            return;
          } else if (isLastSection(query, firstSelectedId)) {
            // kiểm tra xem có thể xóa section cuối cùng không
            message.error("Không thể xóa Section duy nhất còn lại!");
            e.preventDefault();
            return;
          } else if (
            // kiểm tra Shape có chứa ảnh không
            (node.data.name === "Shape" || node.data.displayName === "Shape") &&
            node.data.props.imageUrl
          ) {
            e.preventDefault();
            actions.setProp(firstSelectedId, (props: any) => {
              props.imageUrl = "";
            });
            return;
          } else if (
            // kiểm tra Image có chứa ảnh không
            (node.data.name === "Image" || node.data.displayName === "Image") &&
            node.data.props.src
          ) {
            e.preventDefault();
            actions.setProp(firstSelectedId, (props: any) => {
              props.src = "";
            });
            return;
          } else if (
            // kiểm tra Video có chứa video không
            (node.data.name === "Video" || node.data.displayName === "Video") &&
            node.data.props.url
          ) {
            e.preventDefault();
            actions.setProp(firstSelectedId, (props: any) => {
              props.url = "";
            });
            return;
          } else {
            // xóa component
            e.preventDefault();
            selected.forEach((id) => actions.delete(id));
          }
        }
      }

      // 2. Undo / Redo / Copy / Paste
      const isCtrl = e.ctrlKey || e.metaKey;

      if (isCtrl) {
        switch (e.key.toLowerCase()) {
          case "z":
            e.preventDefault();
            if (query.history.canUndo()) {
              actions.history.undo();
            }
            break;

          case "y":
            e.preventDefault();
            if (query.history.canRedo()) {
              actions.history.redo();
            }
            break;

          case "c":
            // Chỉ copy element nếu KHÔNG đang typing
            if (!isTyping) {
              e.preventDefault();
              if (selected.size > 0) {
                copy();
              }
            }
            // Nếu đang typing, để browser xử lý copy text bình thường
            break;

          case "x":
            // Chỉ cut element nếu KHÔNG đang typing
            if (!isTyping) {
              e.preventDefault();
              if (selected.size > 0) {
                cut();
              }
            }
            // Nếu đang typing, để browser xử lý cut text bình thường
            break;

          case "v":
            // Chỉ paste element nếu KHÔNG đang typing
            if (!isTyping) {
              e.preventDefault();
              if (firstSelectedId) {
                paste(firstSelectedId);
              }
            }
            // Nếu đang typing, để browser xử lý paste text bình thường
            break;
        }
      }
    };

    // Gắn sự kiện vào window
    window.addEventListener("keydown", handleKeyDown);

    // Dọn dẹp sự kiện khi unmount
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected, actions, query]);
};

export const EditorEvents = () => {
  useHotKeys();
  return null;
};
