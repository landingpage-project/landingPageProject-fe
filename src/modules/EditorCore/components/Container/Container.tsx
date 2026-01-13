import { useEditor, useNode } from "@craftjs/core";
import { ContainerSettings } from "./ContainerSettings";

import { resolveStyles } from "../../utils/styleResolver";
import { useDevice } from "../../contexts/DeviceContext";

export const Container = (props: any) => {
  const { device } = useDevice();
  const activeProps = resolveStyles(props, device, false);

  const {
    children,
    background,
    padding,
    width,
    height,
    display,
    flexDirection,
    justifyContent,
    alignItems,
    gap,
    left,
    top,
    position,
    ...rest
  } = activeProps;
  const {
    connectors: { connect, drag },
  } = useNode();

  const { enabled } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  return (
    <div
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      className={`border border-dashed border-transparent ${
        enabled ? "hover:border-blue-400" : ""
      }`}
      style={{
        display: display || "block", // Mặc định là block nếu không set
        flexDirection,
        justifyContent,
        alignItems,
        gap,
        background,
        padding:
          typeof padding === "object"
            ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px`
            : `${padding}px`,
        width: width || "100%",
        height: height || "auto",
        position: position || "relative",
        left,
        top,
        ...rest.style,
      }}
    >
      {children}
    </div>
  );
};

Container.craft = {
  props: {
    content: {},
    layout: {
      width: "100%",
      height: "100px",
      mobile: {},
    },
    style: {
      default: {
        background: "transparent",
        padding: 20,
        display: "block", // Mặc định là xếp dọc (block)
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "stretch",
        gap: 0,
      },
      hover: {},
      active: {},
    },
  },
  related: { settings: ContainerSettings },
  displayName: "Container",
};
