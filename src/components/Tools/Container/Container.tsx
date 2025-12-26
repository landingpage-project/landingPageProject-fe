import { useNode } from "@craftjs/core";
import {
  ColorSetting,
  SliderSetting,
  InputSetting,
} from "../../Settings/Controls";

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
        padding: `${padding}px`,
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

export const ContainerSettings = () => {
  const {
    background,
    padding,
    width,
    height,
    actions: { setProp },
  } = useNode((node) => ({
    background: node.data.props.background,
    padding: node.data.props.padding,
    width: node.data.props.width,
    height: node.data.props.height,
  }));

  return (
    <div className="space-y-4">
      <ColorSetting
        label="Màu nền"
        value={background}
        onChange={(val) => setProp((props: any) => (props.background = val))}
      />

      {width !== "100%" && (
        <div>
          <div className="text-xs font-bold text-gray-500 mb-2 uppercase">
            Size
          </div>
          <InputSetting
            label="Width"
            value={width}
            onChange={(val) => setProp((p: any) => (p.width = val))}
          />
          <InputSetting
            label="Height"
            value={height}
            onChange={(val) => setProp((p: any) => (p.height = val))}
          />
        </div>
      )}

      <SliderSetting
        label="Padding"
        value={padding}
        onChange={(val) => setProp((props: any) => (props.padding = val))}
      />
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
