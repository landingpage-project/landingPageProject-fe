import { useNode } from "@craftjs/core";
import { Palette, Square } from "lucide-react";

import {
  ColorSetting,
  LayerSettings,
  ImageUploadSetting,
  SettingsTabWrapper,
  SettingsSection,
  SliderSetting,
} from "../../Settings/Controls";

export const SectionSettings = () => {
  const {
    background,
    imageUrl,
    padding,
    height,
    actions: { setProp },
    zIndex,
  } = useNode((node) => ({
    background: node.data.props.background,
    imageUrl: node.data.props.imageUrl,
    padding: node.data.props.padding,
    height: node.data.props.height,
    zIndex: node.data.props.zIndex,
  }));

  return (
    <SettingsTabWrapper
      content={
        <div className="space-y-5">
          <ImageUploadSetting
            label="Background Image"
            value={imageUrl || ""}
            onChange={(val) => setProp((props: any) => (props.imageUrl = val))}
          />
        </div>
      }
      style={
        <div className="space-y-5">
          <SettingsSection
            title="Layout & Spacing"
            icon={<Square size={14} />}
            defaultExpanded={true}
          >
            <SliderSetting
              label="Padding"
              value={padding}
              min={0}
              max={200}
              defaultValue={20}
              onChange={(val) => setProp((props: any) => (props.padding = val))}
            />
            <SliderSetting
              label="Height"
              value={height}
              min={0}
              max={1000}
              defaultValue={0}
              onChange={(val) => setProp((props: any) => (props.height = val))}
            />
          </SettingsSection>

          <SettingsSection
            title="Background & Colors"
            icon={<Palette size={14} />}
            defaultExpanded={false}
          >
            <ColorSetting
              label="Background Color"
              value={background}
              onChange={(val) =>
                setProp((props: any) => (props.background = val))
              }
            />
          </SettingsSection>
        </div>
      }
      advanced={
        <div className="space-y-5">
          <LayerSettings zIndex={zIndex} />
        </div>
      }
    />
  );
};
