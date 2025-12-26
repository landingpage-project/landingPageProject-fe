import { useNode } from "@craftjs/core";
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
import { getFontWeightOptions } from "../../../helper/getFontWeight";
import { fontsList } from "../../../assets/data";
import { parseUnit } from "../../../utils/textParser";
import { getUnitConfig } from "../../../utils/unitConfig";
import { TextShadowSetting } from "../../Settings/Controls/TextShadowSetting";
import { TextStrokeSetting } from "../../Settings/Controls/StrokeSetting";

export const TitleSettings = () => {
  const {
    actions: { setProp },
    text,
    level,
    fontSize,
    color,
    fontWeight,
    fontFamily,
    textDecoration,
    letterSpacing,
    lineHeight,
    textAlign,
    verticalAlign,
    textShadow,
    href,
    zIndex,
    textStroke,
  } = useNode((node) => ({
    text: node.data.props.text,
    level: node.data.props.level,
    fontSize: node.data.props.fontSize,
    color: node.data.props.color,
    fontWeight: node.data.props.fontWeight,
    fontFamily: node.data.props.fontFamily,
    textAlign: node.data.props.textAlign,
    verticalAlign: node.data.props.verticalAlign,
    textShadow: node.data.props.textShadow,
    href: node.data.props.href,
    zIndex: node.data.props.zIndex,
    textDecoration: node.data.props.textDecoration,
    lineHeight: node.data.props.lineHeight,
    letterSpacing: node.data.props.letterSpacing,
    textStroke: node.data.props.textStroke,
  }));

  const textDecorationOptions = [
    {
      value: "none",
      label: "None (Mặc định)",
    },
    {
      value: "underline",
      label: <span>Underline</span>,
    },
    {
      value: "line-through",
      label: <span>Line-through</span>,
    },
    {
      value: "overline",
      label: <span>Overline</span>,
    },
  ];

  // tách unit ra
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

  // font weight options
  const fontWeightOptions = getFontWeightOptions(fontFamily);
  return (
    <SettingsTabWrapper
      content={
        <div className="space-y-5">
          {/* Title Content (Textarea) */}
          <InputSetting
            label="Title"
            value={text}
            type="textarea"
            rows={3}
            onChange={(val) => setProp((props: any) => (props.text = val))}
          />

          {/* Link URL */}
          <InputSetting
            label="Link URL"
            value={href || ""}
            placeholder="https://example.com"
            onChange={(val) => setProp((props: any) => (props.href = val))}
          />

          {/* HTML Tag (H1-H6, important for SEO) */}
          <SelectSetting
            label="HTML Tag"
            value={level}
            options={[
              { value: 1, label: "H1 (Main heading)" },
              { value: 2, label: "H2 (Subheading)" },
              { value: 3, label: "H3" },
              { value: 4, label: "H4" },
              { value: 5, label: "H5" },
              { value: 6, label: "H6" },
            ]}
            onChange={(val) =>
              setProp((props: any) => (props.level = parseInt(val)))
            }
          />

          {/* Alignment */}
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
        </div>
      }
      style={
        <div className="space-y-5">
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
              availableUnits={["px", "em", "rem", "%", "vh", "vw"]}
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
              label="Text Decoration"
              value={textDecoration}
              options={textDecorationOptions}
              onChange={(val) =>
                setProp((props: any) => (props.textDecoration = val))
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
          </SettingsSection>

          {/* Text Shadow (Accordion) - Placeholder for future */}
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

          {/* Stroke (Accordion) - Optional, placeholder for future */}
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
