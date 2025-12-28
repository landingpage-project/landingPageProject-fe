import { useNode } from "@craftjs/core";
import { Tabs, Segmented } from "antd";
import { Type, Palette, Square } from "lucide-react";
import {
  ColorSetting,
  SliderSetting,
  InputSetting,
  TextAlignSetting,
  LayerSettings,
  SelectSetting,
  ActionsSetting,
  SettingsTabWrapper,
  SettingsSection,
  RadiusSetting,
  BoxShadowSetting,
} from "../../Settings/Controls";

import { useResponsiveProp } from "../../../hooks/useResponsiveProp";
import { getFontWeightOptions } from "../../../helper/getFontWeight";
// fonts
import { fontsList } from "../../../assets/data";

export const ButtonSettings = () => {
  // Shared props via useNode
  const {
    actions: { setProp },
    text,
    elementActions,
  } = useNode((node) => ({
    elementActions: node.data.props.actions,
    text: node.data.props.text,
  }));

  // ------ Responsive props  ----- //
  const { propValue: fontSize, setValue: setFontSize } =
    useResponsiveProp("fontSize");
  const { propValue: fontFamily, setValue: setFontFamily } =
    useResponsiveProp("fontFamily");
  const { propValue: fontWeight, setValue: setFontWeight } =
    useResponsiveProp("fontWeight");
  const { propValue: color, setValue: setColor } = useResponsiveProp("color");
  const { propValue: background, setValue: setBackground } =
    useResponsiveProp("background");
  const { propValue: textAlign, setValue: setTextAlign } =
    useResponsiveProp("textAlign");
  const { propValue: borderWidth, setValue: setBorderWidth } =
    useResponsiveProp("borderWidth");
  const { propValue: borderStyle, setValue: setBorderStyle } =
    useResponsiveProp("borderStyle");
  const { propValue: borderColor, setValue: setBorderColor } =
    useResponsiveProp("borderColor");
  const { propValue: borderRadius, setValue: setBorderRadius } =
    useResponsiveProp("borderRadius");
  const { propValue: boxShadow, setValue: setBoxShadow } =
    useResponsiveProp("boxShadow");
  const { propValue: zIndex } = useResponsiveProp("zIndex");

  // Background Gradient props
  const { propValue: backgroundType, setValue: setBackgroundType } =
    useResponsiveProp("backgroundType");
  const { propValue: gradientColor1, setValue: setGradientColor1 } =
    useResponsiveProp("gradientColor1");
  const { propValue: gradientColor2, setValue: setGradientColor2 } =
    useResponsiveProp("gradientColor2");
  const { propValue: gradientAngle, setValue: setGradientAngle } =
    useResponsiveProp("gradientAngle");

  const fontWeightOptions = getFontWeightOptions(fontFamily);

  return (
    <SettingsTabWrapper
      content={
        <div className="space-y-5">
          <InputSetting
            label="Text"
            value={text}
            onChange={(val) => setProp((props: any) => (props.text = val))}
          />
          <TextAlignSetting value={textAlign} onChange={setTextAlign} />
        </div>
      }
      style={
        <div className="space-y-5">
          {/* Typography Section */}
          <SettingsSection
            title="Typography"
            icon={<Type size={14} />}
            defaultExpanded={true}
          >
            <SelectSetting
              label="Font Family"
              value={fontFamily}
              type="font"
              options={fontsList}
              onChange={setFontFamily}
            />
            <SliderSetting
              label="Font Size"
              value={fontSize}
              onChange={setFontSize}
              min={10}
              max={50}
              defaultValue={16}
            />
            <SelectSetting
              label="Font Weight"
              value={fontWeight}
              options={fontWeightOptions}
              onChange={setFontWeight}
            />
          </SettingsSection>

          {/* Normal/Hover States Section */}
          <SettingsSection
            title="Colors"
            icon={<Palette size={14} />}
            defaultExpanded={true}
          >
            <Tabs
              defaultActiveKey="normal"
              size="small"
              items={[
                {
                  key: "normal",
                  label: "Normal",
                  children: (
                    <div className="space-y-4 pt-2">
                      <ColorSetting
                        label="Text Color"
                        value={color}
                        onChange={setColor}
                      />

                      <ColorSetting
                        label="Background Color"
                        value={background}
                        onChange={setBackground}
                      />
                      <div className="mb-4">
                        <Segmented
                          block
                          options={[
                            { label: "Màu đơn", value: "solid" },
                            { label: "Gradient", value: "gradient" },
                          ]}
                          value={backgroundType || "solid"}
                          onChange={setBackgroundType}
                        />

                        {backgroundType === "gradient" ? (
                          <div className="space-y-3 p-3 bg-gray-50 rounded border border-gray-200">
                            {/* Gradient Controls */}
                            <ColorSetting
                              label="Màu bắt đầu (Start)"
                              value={gradientColor1 || "#3b82f6"}
                              onChange={setGradientColor1}
                            />

                            <ColorSetting
                              label="Màu kết thúc (End)"
                              value={gradientColor2 || "#9333ea"}
                              onChange={setGradientColor2}
                            />

                            <SliderSetting
                              label="Góc xoay (Angle)"
                              value={gradientAngle || 90}
                              min={0}
                              max={360}
                              unit="deg"
                              showUnitSelector={false}
                              onChange={setGradientAngle}
                            />
                          </div>
                        ) : (
                          /* Solid Control */
                          <ColorSetting
                            label="Màu nền"
                            value={background || "#3b82f6"}
                            onChange={setBackground}
                          />
                        )}
                      </div>

                      <BoxShadowSetting
                        label="Box Shadow"
                        value={boxShadow || "none"}
                        onChange={setBoxShadow}
                      />
                    </div>
                  ),
                },
                {
                  key: "hover",
                  label: "Hover",
                  children: (
                    <div className="space-y-4 pt-2">
                      <p className="text-xs text-gray-500 italic">
                        TODO: Hover Text Color
                      </p>
                      <p className="text-xs text-gray-500 italic">
                        TODO: Hover Background (Color/Gradient)
                      </p>
                      <p className="text-xs text-gray-500 italic">
                        TODO: Hover Border Color
                      </p>
                      <p className="text-xs text-gray-500 italic">
                        TODO: Hover Box Shadow
                      </p>
                      <p className="text-xs text-gray-400 mt-3">
                        Note: CSS :hover pseudo-class cần implement riêng
                      </p>
                    </div>
                  ),
                },
              ]}
            />
          </SettingsSection>

          {/* Border Type & Radius */}
          <SettingsSection
            title="Border & Radius"
            icon={<Square size={14} />}
            defaultExpanded={false}
          >
            <SliderSetting
              label="Border Width"
              value={borderWidth}
              min={0}
              max={10}
              defaultValue={0}
              onChange={setBorderWidth}
            />
            <SelectSetting
              label="Border Style"
              value={borderStyle}
              options={[
                {
                  value: "solid",
                  label: (
                    <div className="flex justify-center items-center w-full min-w-[100px] h-6">
                      <div className="w-full border-b-2 border-solid border-black"></div>
                    </div>
                  ),
                },
                {
                  value: "dashed",
                  label: (
                    <div className="flex justify-center items-center w-full min-w-[100px] h-6">
                      <div className="w-full border-b-2 border-dashed border-black"></div>
                    </div>
                  ),
                },
                {
                  value: "dotted",
                  label: (
                    <div className="flex justify-center items-center w-full min-w-[100px] h-6">
                      <div className="w-full border-b-[3px] border-dotted border-black"></div>
                    </div>
                  ),
                },
                {
                  value: "double",
                  label: (
                    <div className="flex justify-center items-center w-full min-w-[100px] h-6">
                      <div className="w-full border-b-4 border-double border-black"></div>
                    </div>
                  ),
                },
              ]}
              onChange={setBorderStyle}
            />
            <ColorSetting
              label="Border Color"
              value={borderColor}
              onChange={setBorderColor}
            />
            <RadiusSetting
              label="Border Radius"
              values={borderRadius}
              onChange={setBorderRadius}
            />
          </SettingsSection>
        </div>
      }
      advanced={
        <div className="space-y-5">
          {/* Z-Index / ID / Classes */}
          <LayerSettings zIndex={zIndex} />

          {/* Actions */}
          <ActionsSetting
            value={elementActions}
            onChange={(val) => setProp((props: any) => (props.actions = val))}
          />
        </div>
      }
    />
  );
};
