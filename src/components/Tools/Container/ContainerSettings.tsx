import { useNode } from "@craftjs/core";
import { useResponsiveProp } from "../../../hooks/useResponsiveProp";

import {
  ColorSetting,
  InputSetting,
  SpacingControl,
} from "../../Settings/Controls";

export const ContainerSettings = () => {
  const {
    actions: { setProp },
  } = useNode((node) => ({}));

  const { propValue: background, setValue: setBackground } =
    useResponsiveProp("background");
  const { propValue: padding, setValue: setPadding } =
    useResponsiveProp("padding");
  const { propValue: width, setValue: setWidth } = useResponsiveProp("width");
  const { propValue: height, setValue: setHeight } =
    useResponsiveProp("height");

  const paddingValue =
    typeof padding === "object"
      ? padding
      : { top: padding, right: padding, bottom: padding, left: padding };

  return (
    <div className="space-y-4">
      <ColorSetting
        label="Màu nền"
        value={background}
        onChange={(val) => setBackground(val)}
      />

      {width !== "100%" && (
        <div>
          <div className="text-xs font-bold text-gray-500 mb-2 uppercase">
            Size
          </div>
          <InputSetting
            label="Width"
            value={width}
            onChange={(val) => setWidth(val)}
          />
          <InputSetting
            label="Height"
            value={height}
            onChange={(val) => setHeight(val)}
          />
        </div>
      )}

      <SpacingControl
        label="Padding"
        values={paddingValue}
        onChange={(val) => setPadding(val)}
      />
    </div>
  );
};
