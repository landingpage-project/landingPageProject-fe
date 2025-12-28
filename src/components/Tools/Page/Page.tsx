import { useEditor, useNode } from "@craftjs/core";
import { useDevice } from "../../../contexts/DeviceContext";

export const Page = ({
  children,
  background = "#ffffff",
  padding = 0,
}: any) => {
  const {
    connectors: { connect },
  } = useNode();
  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));
  const { device } = useDevice();

  return (
    <div
      ref={(ref) => {
        // Page thường là gốc nên không cần drag, chỉ cần connect
        if (ref) connect(ref);
      }}
      className={`min-h-screen h-full w-full relative flex flex-col ${
        device === "mobile"
          ? `rounded-[22px] ${enabled ? "overflow-visible" : "overflow-hidden"}`
          : ""
      }`}
      style={{
        backgroundColor: background,
        padding: `${padding}px`,
      }}
    >
      {children}

      {enabled && (
        <div
          className="pointer-events-none w-full flex-shrink-0" // flex-shrink-0 để không bị co lại
          style={{
            flex: "1",
            height: "auto",
            minHeight: "300px",
            marginTop: "0px",
            backgroundImage: `
            linear-gradient(45deg, #e5e7eb 25%, transparent 25%), 
            linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), 
            linear-gradient(45deg, transparent 75%, #e5e7eb 75%), 
            linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)
          `,
            backgroundSize: "20px 20px",
            backgroundColor: "#f3f4f6",
            borderTop: "2px dashed #9ca3af",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#6b7280",
            fontWeight: 500,
          }}
        >
          <span>⚠️ Vùng này sẽ không hiển thị khi xuất ra (Footer Offset)</span>
        </div>
      )}
    </div>
  );
};

Page.craft = {
  displayName: "Page",
  props: {
    background: "#ffffff",
    padding: 0,
  },
  isCanvas: true,
  rules: {
    canDrag: () => false, // page gốc không cho phép kéo
  },
};
