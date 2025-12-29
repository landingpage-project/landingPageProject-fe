import { useNode } from "@craftjs/core";

import {
  ColorSetting,
  InputSetting,
  SpacingControl,
} from "../../Settings/Controls";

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

  const paddingValue =
    typeof padding === "object"
      ? padding
      : { top: padding, right: padding, bottom: padding, left: padding };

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

      <SpacingControl
        label="Padding"
        values={paddingValue}
        onChange={(val) => setProp((props: any) => (props.padding = val))}
      />
    </div>
  );
};
