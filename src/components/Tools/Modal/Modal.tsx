import { useState } from "react";
import { useNode, useEditor } from "@craftjs/core";
import { Modal as AntModal } from "antd";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useModal } from "../../../contexts/ModalContext";
import { ModalSettings } from "./ModalSetting";

export const Modal = ({
  title = "Modal Title",
  width,
  elementId,
  zIndex,
  background,
  borderRadius,
  borderWidth,
  borderStyle,
  borderColor,
  headerBg,
  titleColor,
  fontFamily,
  children, // Chứa Container Body và Container Footer
}: any) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const { activeModalId, closeModal } = useModal();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const radiusString = borderRadius
    ? `${borderRadius.topLeft}px ${borderRadius.topRight}px ${borderRadius.bottomRight}px ${borderRadius.bottomLeft}px`
    : "8px";

  const isOpen = activeModalId === elementId;

  // --- EDIT MODE ---
  if (enabled) {
    return (
      <div
        ref={(ref) => {
          if (ref) connect(drag(ref));
        }}
        id={elementId || undefined}
        className="relative overflow-hidden flex flex-col my-2"
        style={{
          width: width || "700px",
          zIndex: zIndex || 10,
          backgroundColor: background || "#ffffff",
          borderRadius: radiusString,
          borderWidth: `${borderWidth || 1}px`,
          borderStyle: borderStyle || "solid",
          borderColor: borderColor || "#d9d9d9",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          minHeight: "200px",
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b shrink-0"
          style={{
            backgroundColor: headerBg || background || "#ffffff",
            borderBottomColor: borderColor || "#f0f0f0",
          }}
        >
          <div className="flex items-center gap-3">
            <span
              style={{
                color: titleColor,
                fontFamily: fontFamily,
                fontWeight: 600,
              }}
            >
              {title}
            </span>
            {elementId && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 rounded">
                #{elementId}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-black/5 rounded transition-colors"
          >
            {isCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
        </div>

        {/* NỘI DUNG CHÍNH (Hiển thị các Container con) */}
        {!isCollapsed && <div className="flex flex-col">{children}</div>}

        {isCollapsed && (
          <div className="p-4 text-center text-gray-400 italic">
            Nội dung đang ẩn (Click mũi tên để hiện)
          </div>
        )}
      </div>
    );
  }

  // --- PREVIEW MODE ---
  return (
    <AntModal
      title={
        <span style={{ color: titleColor, fontFamily: fontFamily }}>
          {title}
        </span>
      }
      open={isOpen}
      onCancel={closeModal}
      width={width}
      zIndex={zIndex || 1000}
      footer={null} // Tắt footer mặc định
      styles={{
        container: {
          backgroundColor: background,
          borderRadius: radiusString,
          border: `${borderWidth}px ${borderStyle} ${borderColor}`,
          overflow: "hidden",
          padding: 0,
        },
        header: {
          backgroundColor: headerBg || background || "#ffffff",
          borderBottom: `1px solid ${borderColor || "#f0f0f0"}`,
          padding: "16px 24px",
        },
        body: {
          padding: 0, // Xóa padding để Container bên trong tự xử lý
        },
      }}
    >
      <div className="flex flex-col">{children}</div>
    </AntModal>
  );
};

// --- CẤU HÌNH CRAFT ---
Modal.craft = {
  displayName: "Popup / Modal",
  props: {
    title: "Tiêu đề Modal",
    width: "700px",
    background: "#fff",
    headerBg: "#fff",
    titleColor: "#000000",
    fontFamily: "inherit",
    borderColor: "#e5e7eb",
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: { topLeft: 8, topRight: 8, bottomLeft: 8, bottomRight: 8 },
    zIndex: 1000,
  },
  custom: {
    displayName: "Modal",
  },
  related: {
    settings: ModalSettings,
  },
  isCanvas: true,
};
