import { useNode } from "@craftjs/core";
import { getFontWeightOptions } from "../../../helper/getFontWeight";
import { Switch } from "antd";
import { PenTool, Sparkles, Type } from "lucide-react";

import {
  ColorSetting,
  SliderSetting,
  InputSetting,
  SelectSetting,
  TextAlignSetting,
  LayerSettings,
  VerticalAlignSetting,
  SettingsTabWrapper,
  SettingsSection,
} from "../../Settings/Controls";
import { fontsList } from "../../../assets/data";
import { parseUnit } from "../../../utils/textParser";
import { getUnitConfig } from "../../../utils/unitConfig";
import { TextShadowSetting } from "../../Settings/Controls/TextShadowSetting";
import { TextStrokeSetting } from "../../Settings/Controls/StrokeSetting";

export const TextSettings = () => {
  const {
    actions: { setProp },
    text,
    fontSize,
    color,
    fontWeight,
    fontFamily,
    textAlign,
    verticalAlign,
    zIndex,
    lineHeight,
    letterSpacing,
    textTransform,
    textShadow,
    fontStyle,
    textStroke,
    dropCap,
    dropCapColor,
    dropCapFont,
    dropCapSize,
    dropCapSpacing,
  } = useNode((node) => ({
    text: node.data.props.text,
    fontSize: node.data.props.fontSize,
    color: node.data.props.color,
    fontWeight: node.data.props.fontWeight,
    fontFamily: node.data.props.fontFamily,
    textAlign: node.data.props.textAlign,
    verticalAlign: node.data.props.verticalAlign,
    zIndex: node.data.props.zIndex,
    lineHeight: node.data.props.lineHeight,
    letterSpacing: node.data.props.letterSpacing,
    textTransform: node.data.props.textTransform,
    fontStyle: node.data.props.fontStyle,
    textShadow: node.data.props.textShadow,
    textStroke: node.data.props.textStroke,
    dropCap: node.data.props.dropCap,
    dropCapColor: node.data.props.dropCapColor,
    dropCapFont: node.data.props.dropCapFont,
    dropCapSize: node.data.props.dropCapSize,
    dropCapSpacing: node.data.props.dropCapSpacing,
  }));

  const fontSizeData = parseUnit(fontSize || "32px");
  const lineHeightData = parseUnit(lineHeight || "1.2em");
  const letterSpacingData = parseUnit(letterSpacing || "0px");

  // lấy config
  const currentFsConfig = getUnitConfig("size", fontSizeData.unit as any);
  const currentLhConfig = getUnitConfig(
    "lineHeight",
    lineHeightData.unit as any
  );
  const currentLsConfig = getUnitConfig(
    "letterSpacing",
    letterSpacingData.unit as any
  );

  const fontWeightOptions = getFontWeightOptions(fontFamily);

  return (
    <SettingsTabWrapper
      content={
        <div className="space-y-5">
          {/* Text Editor (Textarea) */}
          <InputSetting
            label="Text Content"
            value={text}
            type="textarea"
            rows={6}
            onChange={(val) => setProp((props: any) => (props.text = val))}
          />
        </div>
      }
      style={
        <div className="space-y-5">
          {/* Alignment - Note: For Text, alignment is in Style tab (unlike Title) */}
          <TextAlignSetting
            value={textAlign}
            onChange={(val: string) =>
              setProp((props: any) => (props.textAlign = val))
            }
          />

          <VerticalAlignSetting
            value={verticalAlign}
            onChange={(val: string) =>
              setProp((props: any) => (props.verticalAlign = val))
            }
          />

          {/* Text Color */}
          <ColorSetting
            label="Text Color"
            value={color}
            onChange={(val) => setProp((props: any) => (props.color = val))}
          />

          {/* Typography (Accordion) */}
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
              value={fontSizeData.value}
              onChange={(val) => {
                setProp(
                  (p: any) => (p.fontSize = `${val}${fontSizeData.unit}`)
                );
              }}
              min={currentFsConfig.min}
              max={currentFsConfig.max}
              step={currentFsConfig.step}
              defaultValue={fontSizeData.value}
              unit={fontSizeData.unit as any}
              showUnitSelector={true}
              availableUnits={["px", "em", "rem"]}
              onUnitChange={(newUnit) => {
                const newRange = getUnitConfig("size", newUnit as any);
                const newValue = newRange.min;
                setProp((p: any) => (p.fontSize = `${newValue}${newUnit}`));
              }}
            />
            <SelectSetting
              label="Font Weight"
              value={fontWeight}
              options={fontWeightOptions}
              onChange={(val) =>
                setProp((props: any) => (props.fontWeight = val))
              }
            />
            <SelectSetting
              label="Font Style"
              value={fontStyle}
              options={[
                {
                  label: <span style={{ fontStyle: "normal" }}>Normal</span>,
                  value: "normal",
                },
                {
                  label: <span style={{ fontStyle: "italic" }}>Italic</span>,
                  value: "italic",
                },
                {
                  label: <span style={{ fontStyle: "oblique" }}>Oblique</span>,
                  value: "oblique",
                },
              ]}
              onChange={(val) =>
                setProp((props: any) => (props.fontStyle = val))
              }
            />
            <SliderSetting
              label="Line Height"
              value={lineHeightData.value}
              onChange={(val) => {
                setProp(
                  (p: any) => (p.lineHeight = `${val}${lineHeightData.unit}`)
                );
              }}
              min={currentLhConfig.min}
              max={currentLhConfig.max}
              step={currentLhConfig.step}
              defaultValue={lineHeightData.value}
              unit={lineHeightData.unit as any}
              showUnitSelector={true}
              availableUnits={["px", "em", "rem"]}
              onUnitChange={(newUnit) => {
                const newRange = getUnitConfig("lineHeight", newUnit as any);
                const newValue = newRange.min;
                setProp((p: any) => (p.lineHeight = `${newValue}${newUnit}`));
              }}
            />

            <SliderSetting
              label="Letter Spacing"
              value={letterSpacingData.value}
              onChange={(val) => {
                setProp(
                  (p: any) =>
                    (p.letterSpacing = `${val}${letterSpacingData.unit}`)
                );
              }}
              min={currentLsConfig.min}
              max={currentLsConfig.max}
              step={currentLsConfig.step}
              defaultValue={letterSpacingData.value}
              unit={letterSpacingData.unit as any}
              showUnitSelector={true}
              availableUnits={["px", "em"]}
              onUnitChange={(newUnit) => {
                const newRange = getUnitConfig("letterSpacing", newUnit as any);
                const newValue = newRange.min;
                setProp(
                  (p: any) => (p.letterSpacing = `${newValue}${newUnit}`)
                );
              }}
            />
            <SelectSetting
              label="Text Transform"
              value={textTransform}
              type="font"
              options={[
                { label: "None", value: "none" },
                { label: "Uppercase", value: "uppercase" },
                { label: "Lowercase", value: "lowercase" },
                { label: "Capitalize", value: "capitalize" },
              ]}
              onChange={(val) =>
                setProp((props: any) => (props.textTransform = val))
              }
            />
          </SettingsSection>

          {/* Drop Cap Style (Only when Drop Cap is enabled) */}
          <SettingsSection
            title="Drop Cap Style"
            icon={<Sparkles size={14} />}
            defaultExpanded={false}
          >
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-semibold text-gray-600">
                Kích hoạt
              </span>
              <Switch
                size="small"
                checked={dropCap}
                onChange={(val) => setProp((p: any) => (p.dropCap = val))}
              />
            </div>

            {dropCap && (
              <>
                <ColorSetting
                  label="Drop Cap Color"
                  value={dropCapColor || color}
                  onChange={(val) =>
                    setProp((p: any) => (p.dropCapColor = val))
                  }
                />
                <SelectSetting
                  label="Drop Cap Font"
                  type="font"
                  value={dropCapFont || fontFamily}
                  options={fontsList}
                  onChange={(val) => setProp((p: any) => (p.dropCapFont = val))}
                />
                <SliderSetting
                  label="Drop Cap Size"
                  value={dropCapSize || parseInt(fontSize) * 3}
                  onChange={(val) => setProp((p: any) => (p.dropCapSize = val))}
                  min={20}
                  max={200}
                  defaultValue={48}
                />
                <SliderSetting
                  label="Drop Cap Spacing"
                  value={dropCapSpacing || 8}
                  onChange={(val) =>
                    setProp((p: any) => (p.dropCapSpacing = val))
                  }
                  min={0}
                  max={30}
                  defaultValue={8}
                  unit="px"
                />
              </>
            )}
          </SettingsSection>

          {/* Text Shadow */}
          <SettingsSection
            title="Text Shadow"
            icon={<Sparkles size={14} />}
            defaultExpanded={false}
          >
            <TextShadowSetting
              label="Text Shadow"
              value={textShadow || "none"}
              onChange={(val) => setProp((p: any) => (p.textShadow = val))}
            />
          </SettingsSection>

          {/* Stroke (Optional) */}
          <SettingsSection
            title="Stroke"
            icon={<PenTool size={14} />}
            defaultExpanded={false}
          >
            <TextStrokeSetting
              label="Text Stroke"
              value={textStroke}
              onChange={(val) => setProp((p: any) => (p.textStroke = val))}
            />
          </SettingsSection>
        </div>
      }
      advanced={
        <div className="space-y-5">
          {/* Z-Index / ID / Classes */}
          <LayerSettings zIndex={zIndex} />
        </div>
      }
    />
  );
};
