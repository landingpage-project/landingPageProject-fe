import { useNode } from "@craftjs/core";
import { ContainerSettings } from "./ContainerSettings";

export const Container = ({
  children,
  background,
  padding,
  width,
  height,
  ...props
}: any) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  return (
    <div
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      className="border border-dashed border-transparent hover:border-blue-400"
      style={{
        background,
        padding:
          typeof padding === "object"
            ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px`
            : `${padding}px`,
        width: width || "100%",
        height: height || "auto",

        position: "relative",
        ...props.style,
      }}
    >
      {children}
    </div>
  );
};

Container.craft = {
  props: {
    background: "transparent",
    padding: 20,
    width: "100%",
    height: "100px", // Mặc định là auto để co giãn theo nội dung
  },
  related: { settings: ContainerSettings },
  displayName: "Container",
};
