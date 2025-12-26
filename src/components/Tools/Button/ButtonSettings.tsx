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

import { getFontWeightOptions } from "../../../helper/getFontWeight";
// fonts
import { fontsList } from "../../../assets/data";

export const ButtonSettings = () => {
  const {
    actions: { setProp },
    text,
    fontSize,
    fontFamily,
    fontWeight,
    background,
    color,
    textAlign,
    borderRadius,
    borderWidth,
    borderStyle,
    borderColor,
    elementActions,
    zIndex,
    boxShadow,
    backgroundType,
    gradientColor1,
    gradientColor2,
    gradientAngle,
  } = useNode((node) => ({
    text: node.data.props.text,
    fontSize: node.data.props.fontSize,
    fontFamily: node.data.props.fontFamily,
    fontWeight: node.data.props.fontWeight,
    background: node.data.props.background,
    color: node.data.props.color,
    textAlign: node.data.props.textAlign,
    verticalAlign: node.data.props.verticalAlign,
    borderRadius: node.data.props.borderRadius,
    borderWidth: node.data.props.borderWidth,
    borderStyle: node.data.props.borderStyle,
    borderColor: node.data.props.borderColor,
    width: node.data.props.width,
    height: node.data.props.height,
    elementActions: node.data.props.actions,
    zIndex: node.data.props.zIndex,
    boxShadow: node.data.props.boxShadow,
    backgroundType: node.data.props.backgroundType,
    gradientColor1: node.data.props.gradientColor1,
    gradientColor2: node.data.props.gradientColor2,
    gradientAngle: node.data.props.gradientAngle,
  }));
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
          <TextAlignSetting
            value={textAlign}
            onChange={(val: string) =>
              setProp((props: any) => (props.textAlign = val))
            }
          />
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
              onChange={(val) =>
                setProp((props: any) => (props.fontFamily = val))
              }
            />
            <SliderSetting
              label="Font Size"
              value={fontSize}
              onChange={(val) =>
                setProp((props: any) => (props.fontSize = val))
              }
              min={10}
              max={50}
              defaultValue={16}
            />
            <SelectSetting
              label="Font Weight"
              value={fontWeight}
              options={fontWeightOptions}
              onChange={(val) =>
                setProp((props: any) => (props.fontWeight = val))
              }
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
                        onChange={(val) =>
                          setProp((props: any) => (props.color = val))
                        }
                      />

                      <ColorSetting
                        label="Background Color"
                        value={background}
                        onChange={(val) =>
                          setProp((props: any) => (props.background = val))
                        }
                      />
                      <div className="mb-4">
                        <Segmented
                          block
                          options={[
                            { label: "Màu đơn", value: "solid" },
                            { label: "Gradient", value: "gradient" },
                          ]}
                          value={backgroundType || "solid"}
                          onChange={(val) =>
                            setProp((p: any) => (p.backgroundType = val))
                          }
                        />

                        {backgroundType === "gradient" ? (
                          <div className="space-y-3 p-3 bg-gray-50 rounded border border-gray-200">
                            {/* Gradient Controls */}
                            <ColorSetting
                              label="Màu bắt đầu (Start)"
                              value={gradientColor1 || "#3b82f6"}
                              onChange={(val) =>
                                setProp((p: any) => (p.gradientColor1 = val))
                              }
                            />

                            <ColorSetting
                              label="Màu kết thúc (End)"
                              value={gradientColor2 || "#9333ea"}
                              onChange={(val) =>
                                setProp((p: any) => (p.gradientColor2 = val))
                              }
                            />

                            <SliderSetting
                              label="Góc xoay (Angle)"
                              value={gradientAngle || 90}
                              min={0}
                              max={360}
                              unit="deg"
                              showUnitSelector={false}
                              onChange={(val) =>
                                setProp((p: any) => (p.gradientAngle = val))
                              }
                            />
                          </div>
                        ) : (
                          /* Solid Control */
                          <ColorSetting
                            label="Màu nền"
                            value={background || "#3b82f6"}
                            onChange={(val) =>
                              setProp((p: any) => (p.background = val))
                            }
                          />
                        )}
                      </div>

                      <BoxShadowSetting
                        label="Box Shadow"
                        value={boxShadow || "none"}
                        onChange={(val) =>
                          setProp((props: any) => (props.boxShadow = val))
                        }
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
              onChange={(val) =>
                setProp((props: any) => (props.borderWidth = val))
              }
            />
            <SelectSetting
              label="Border Style"
              value={borderStyle}
              options={[
                {
                  value: "solid",
                  label: (
                    <div className="flex justify-center items-center w-full min-w-[100px] h-full">
                      <span className="w-full h-[1px] border border-solid border-[#000000]"></span>
                    </div>
                  ),
                },
                {
                  value: "dashed",
                  label: (
                    <div className="flex justify-center items-center w-full min-w-[100px] h-full">
                      <span className="w-full h-[1px] border border-dashed border-[#000000]"></span>
                    </div>
                  ),
                },
                {
                  value: "dotted",
                  label: (
                    <div className="flex justify-center items-center w-full min-w-[100px] h-full">
                      <span className="w-full h-[1px] border border-dotted border-[#000000]"></span>
                    </div>
                  ),
                },
                {
                  value: "double",
                  label: (
                    <div className="flex justify-center items-center w-full min-w-[100px] h-full">
                      <span className="w-full h-[1px] border border-double border-[#000000]"></span>
                    </div>
                  ),
                },
              ]}
              onChange={(val) =>
                setProp((props: any) => (props.borderStyle = val))
              }
            />
            <ColorSetting
              label="Border Color"
              value={borderColor}
              onChange={(val) =>
                setProp((props: any) => (props.borderColor = val))
              }
            />
            <RadiusSetting
              label="Border Radius"
              values={borderRadius}
              onChange={(val) =>
                setProp((props: any) => (props.borderRadius = val))
              }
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
