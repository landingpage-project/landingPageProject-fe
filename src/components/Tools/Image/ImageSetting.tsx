import { useNode } from "@craftjs/core";
import { Square, Sliders } from "lucide-react";

import {
  InputSetting,
  SelectSetting,
  LayerSettings,
  ImageUploadSetting,
  RadiusSetting,
  ActionsSetting,
  SliderSetting,
  BoxShadowSetting,
  SettingsTabWrapper,
  SettingsSection,
  ColorSetting,
} from "../../Settings/Controls";

export const ImageSettings = () => {
  const {
    actions: { setProp },
    src,
    alt,
    borderRadius,
    objectFit,
    width,
    height,
    zIndex,
    elementActions,
    boxShadow,
    opacity,
    borderWidth,
    borderStyle,
    borderColor,
  } = useNode((node) => ({
    src: node.data.props.src,
    alt: node.data.props.alt,
    borderRadius: node.data.props.borderRadius,
    objectFit: node.data.props.objectFit,
    width: node.data.props.width,
    height: node.data.props.height,
    zIndex: node.data.props.zIndex,
    elementActions: node.data.props.actions,
    boxShadow: node.data.props.boxShadow,
    opacity: node.data.props.opacity,
    caption: node.data.props.caption, // new prop
    borderWidth: node.data.props.borderWidth,
    borderStyle: node.data.props.borderStyle,
    borderColor: node.data.props.borderColor,
  }));

  return (
    <SettingsTabWrapper
      content={
        <div className="space-y-5">
          {/* Image Source */}
          <ImageUploadSetting
            label="Upload Image"
            value={src}
            onChange={(val) => setProp((props: any) => (props.src = val))}
          />
          <InputSetting
            label="Or enter URL"
            value={src}
            placeholder="https://example.com/image.jpg"
            onChange={(val) => setProp((props: any) => (props.src = val))}
          />

          <InputSetting
            label="Alt text"
            value={alt}
            placeholder="Image description"
            onChange={(val) => setProp((props: any) => (props.alt = val))}
          />

          <InputSetting
            label="Caption"
            value={useNode((node) => node.data.props.caption).caption}
            placeholder="Image caption"
            onChange={(val) => setProp((props: any) => (props.caption = val))}
          />
        </div>
      }
      style={
        <div className="space-y-5">
          {/* Size & Dimensions */}
          <SettingsSection
            title="Size & Dimensions"
            icon={<Square size={14} />}
            defaultExpanded={true}
          >
            <InputSetting
              label="Width"
              value={width}
              onChange={(val) => setProp((props: any) => (props.width = val))}
            />
            <InputSetting
              label="Height"
              value={height}
              onChange={(val) => setProp((props: any) => (props.height = val))}
            />
            <p className="text-xs text-gray-500 italic">TODO: Max-Width</p>
            <SelectSetting
              label="Object Fit"
              value={objectFit}
              options={[
                { value: "cover", label: "Cover" },
                { value: "contain", label: "Contain" },
                { value: "fill", label: "Fill" },
                { value: "none", label: "None" },
              ]}
              onChange={(val) =>
                setProp((props: any) => (props.objectFit = val))
              }
            />
          </SettingsSection>

          {/* Opacity (Normal/Hover) */}
          <SettingsSection
            title="Opacity"
            icon={<Sliders size={14} />}
            defaultExpanded={false}
          >
            <SliderSetting
              label="Opacity (Normal)"
              value={opacity}
              min={0}
              max={100}
              defaultValue={100}
              onChange={(val) => setProp((props: any) => (props.opacity = val))}
            />
            <p className="text-xs text-gray-500 italic">
              TODO: Opacity on Hover
            </p>
          </SettingsSection>

          {/* CSS Filters */}
          <SettingsSection
            title="CSS Filters"
            icon={<Sliders size={14} />}
            defaultExpanded={false}
          >
            <p className="text-xs text-gray-500 italic">TODO: Blur (0-10px)</p>
            <p className="text-xs text-gray-500 italic">
              TODO: Brightness (0-200%)
            </p>
            <p className="text-xs text-gray-500 italic">
              TODO: Contrast (0-200%)
            </p>
            <p className="text-xs text-gray-500 italic">
              TODO: Saturation (0-200%)
            </p>
            <p className="text-xs text-gray-500 italic">
              TODO: Hue Rotate (0-360deg)
            </p>
          </SettingsSection>

          {/* Border & Radius */}
          <SettingsSection
            title="Border & Radius"
            icon={<Square size={14} />}
            defaultExpanded={false}
          >
            <RadiusSetting
              label="Border Radius"
              values={borderRadius}
              onChange={(val) =>
                setProp((props: any) => (props.borderRadius = val))
              }
            />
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
          </SettingsSection>

          {/* Box Shadow */}
          <BoxShadowSetting
            label="Box Shadow"
            value={boxShadow || "none"}
            onChange={(val) => setProp((props: any) => (props.boxShadow = val))}
          />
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
