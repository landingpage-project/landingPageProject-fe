import { ColorSetting } from "../Controls/ColorSetting";
import { RadiusSetting } from "../Controls/RadiusSetting";
import { SliderSetting } from "../Controls/SliderSetting";
import { Ban } from "lucide-react";
import { SelectSetting } from "../Controls/SelectSetting";

type BorderSettingProps = {
  borderWidth: number;
  borderStyle: string;
  borderColor: string;
  borderRadius?: { tl: number; tr: number; bl: number; br: number };
  onBorderWidthChange: (value: number) => void;
  onBorderStyleChange: (value: string) => void;
  onBorderColorChange: (value: string) => void;
  onBorderRadiusChange?: (value: {
    tl: number;
    tr: number;
    bl: number;
    br: number;
  }) => void;
};

export const BorderSetting = ({
  borderWidth,
  borderStyle,
  borderColor,
  borderRadius,
  onBorderWidthChange,
  onBorderStyleChange,
  onBorderColorChange,
  onBorderRadiusChange,
}: BorderSettingProps) => {
  const borderStyleOptions = [
    "none",
    "solid",
    "dashed",
    "dotted",
    "double",
  ].map((style) => ({
    value: style,
    label: (
      <div className="flex items-center gap-2 w-full h-full">
        <span className="text-xs capitalize w-12 text-gray-500">{style}</span>

        <div className="flex-1 flex items-center h-4">
          {style === "none" ? (
            <Ban size={12} className="text-gray-300" />
          ) : (
            <div
              style={{
                width: "100%",
                height: "0px",
                borderBottomWidth: style === "double" ? "3px" : "2px",
                borderStyle: style,
                borderColor: "#9ca3af", // gray-400
              }}
            />
          )}
        </div>
      </div>
    ),
  }));

  return (
    <div className="space-y-4">
      {/* kiểu viền */}
      <SelectSetting
        label="Kiểu viền"
        value={borderStyle}
        onChange={onBorderStyleChange}
        options={borderStyleOptions}
      />

      {/* độ dày viền */}
      {borderStyle !== "none" && (
        <>
          <SliderSetting
            label="Độ dày"
            value={borderWidth}
            min={1}
            max={20}
            onChange={onBorderWidthChange}
          />
          <ColorSetting
            label="Màu viền"
            value={borderColor}
            onChange={onBorderColorChange}
          />
        </>
      )}

      {/* Bo góc */}
      {borderRadius && onBorderRadiusChange && (
        <RadiusSetting
          // Bạn nên sửa RadiusSetting để nó nhận prop label cho đồng bộ
          label="Bo góc"
          values={borderRadius}
          onChange={onBorderRadiusChange}
        />
      )}
    </div>
  );
};
