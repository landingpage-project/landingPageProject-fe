import { useNode } from "@craftjs/core";
import { Palette, Square, RotateCw } from "lucide-react";

import {
  ColorSetting,
  SliderSetting,
  SelectSetting,
  RadiusSetting,
  SettingsTabWrapper,
  SettingsSection,
  ActionsSetting,
  TextAlignSetting,
  LayerSettings,
} from "../../Settings/Controls";
import { commonIcons } from "../../../assets/data";

export const IconSettings = () => {
  const {
    actions: { setProp },
    iconName,
    viewMode,
    shape,
    size,
    primaryColor,
    secondaryColor,
    padding,
    rotation,
    radius,
    strokeWidth,
    width,
    height,
    zIndex,
    elementActions, // Alias for actions prop
    textAlign,
  } = useNode((node) => ({
    iconName: node.data.props.iconName,
    viewMode: node.data.props.viewMode,
    shape: node.data.props.shape,
    size: node.data.props.size,
    primaryColor: node.data.props.primaryColor,
    secondaryColor: node.data.props.secondaryColor,
    padding: node.data.props.padding,
    rotation: node.data.props.rotation,
    radius: node.data.props.radius,
    strokeWidth: node.data.props.strokeWidth,
    width: node.data.props.width,
    height: node.data.props.height,
    zIndex: node.data.props.zIndex,
    elementActions: node.data.props.actions, // Map actions prop
    textAlign: node.data.props.textAlign,
  }));

  return (
    <SettingsTabWrapper
      content={
        <div className="space-y-5">
          {/* Icon Selection */}
          <SelectSetting
            label="Choose Icon"
            value={iconName}
            options={commonIcons}
            onChange={(val) => setProp((props: any) => (props.iconName = val))}
          />

          {/* View Mode */}
          <SelectSetting
            label="View Mode"
            value={viewMode}
            options={[
              { value: "default", label: "Default (Icon only)" },
              { value: "stacked", label: "Stacked (Solid background)" },
              { value: "framed", label: "Framed (Border only)" },
            ]}
            onChange={(val) => setProp((props: any) => (props.viewMode = val))}
          />

          {/* Shape (for Stacked/Framed only) */}
          {(viewMode === "stacked" || viewMode === "framed") && (
            <SelectSetting
              label="Shape"
              value={shape}
              options={[
                { value: "circle", label: "Circle" },
                { value: "square", label: "Square" },
              ]}
              onChange={(val) => setProp((props: any) => (props.shape = val))}
            />
          )}

          <TextAlignSetting
            value={textAlign}
            onChange={(val: string) =>
              setProp((props: any) => (props.textAlign = val))
            }
          />

          <ActionsSetting
            value={elementActions}
            onChange={(val) => setProp((props: any) => (props.actions = val))}
          />
        </div>
      }
      style={
        <div className="space-y-5">
          {/* Colors Section */}
          <SettingsSection
            title="Colors"
            icon={<Palette size={14} />}
            defaultExpanded={true}
          >
            <ColorSetting
              label={
                viewMode === "stacked"
                  ? "Background Color"
                  : viewMode === "framed"
                  ? "Border Color"
                  : "Icon Color"
              }
              value={primaryColor}
              onChange={(val) =>
                setProp((props: any) => (props.primaryColor = val))
              }
            />

            {viewMode === "stacked" && (
              <ColorSetting
                label="Icon Color"
                value={secondaryColor}
                onChange={(val) =>
                  setProp((props: any) => (props.secondaryColor = val))
                }
              />
            )}
            {viewMode === "framed" && (
              <ColorSetting
                label="Icon Color"
                value={primaryColor}
                onChange={(val) =>
                  setProp((props: any) => (props.primaryColor = val))
                }
              />
            )}
          </SettingsSection>

          {/* Size & Transform Section */}
          <SettingsSection
            title="Size & Transform"
            icon={<RotateCw size={14} />}
            defaultExpanded={true}
          >
            <SliderSetting
              label="Icon Size"
              value={size}
              min={16}
              max={128}
              defaultValue={32}
              onChange={(val) => setProp((props: any) => (props.size = val))}
            />
            <SliderSetting
              label="Stroke Width"
              value={strokeWidth}
              min={1}
              max={4}
              step={0.5}
              defaultValue={2}
              onChange={(val) =>
                setProp((props: any) => (props.strokeWidth = val))
              }
            />
            <SliderSetting
              label="Container Width"
              value={parseInt(width)}
              min={20}
              max={200}
              defaultValue={60}
              onChange={(val) =>
                setProp((props: any) => (props.width = `${val}px`))
              }
            />
            <SliderSetting
              label="Container Height"
              value={parseInt(height)}
              min={20}
              max={200}
              defaultValue={60}
              onChange={(val) =>
                setProp((props: any) => (props.height = `${val}px`))
              }
            />
            <SliderSetting
              label="Padding"
              value={padding}
              min={0}
              max={50}
              defaultValue={8}
              onChange={(val) => setProp((props: any) => (props.padding = val))}
            />
            <SliderSetting
              label="Rotation"
              value={rotation || 0}
              min={0}
              max={360}
              defaultValue={0}
              onChange={(val) =>
                setProp((props: any) => (props.rotation = val))
              }
            />
          </SettingsSection>

          {/* Border Radius (for Square shape only) */}
          {(viewMode === "stacked" || viewMode === "framed") &&
            shape === "square" && (
              <SettingsSection
                title="Border Radius"
                icon={<Square size={14} />}
                defaultExpanded={false}
              >
                <RadiusSetting
                  label="Corner Radius"
                  values={radius}
                  onChange={(val) =>
                    setProp((props: any) => (props.radius = val))
                  }
                />
              </SettingsSection>
            )}

          <p className="text-xs text-gray-500 italic">
            TODO: Hover Animation (Grow, Shrink, Rotate, etc.)
          </p>
        </div>
      }
      advanced={
        <div className="space-y-5">
          <p className="text-xs text-gray-500 italic">
            TODO: Margin (SpacingControl)
          </p>
          <p className="text-xs text-gray-500 italic">
            TODO: Padding (SpacingControl)
          </p>
          <p className="text-xs text-gray-500 italic">TODO: Background</p>

          {/* Z-Index / ID / Classes */}
          <LayerSettings zIndex={zIndex} />
        </div>
      }
    />
  );
};
