import { useNode } from "@craftjs/core";
import { Divider, Typography } from "antd";
import {
  Square,
  Maximize,
  Palette,
  Settings as SettingsIcon,
} from "lucide-react";

import {
  InputSetting,
  ColorSetting,
  BorderSetting,
  LayerSettings,
} from "../../Settings/Controls";

const { Text } = Typography;

export const ModalSettings = () => {
  const {
    actions: { setProp },
    title,
    width,
    background,
    headerBg,
    titleColor,
    fontFamily,
    borderRadius,
    borderWidth,
    borderStyle,
    borderColor,
    zIndex,
  } = useNode((node) => ({
    title: node.data.props.title,
    width: node.data.props.width,
    background: node.data.props.background,
    headerBg: node.data.props.headerBg,
    titleColor: node.data.props.titleColor,
    fontFamily: node.data.props.fontFamily,
    borderRadius: node.data.props.borderRadius,
    borderWidth: node.data.props.borderWidth,
    borderStyle: node.data.props.borderStyle,
    borderColor: node.data.props.borderColor,
    zIndex: node.data.props.zIndex,
  }));

  return (
    <div className="space-y-4">
      {/* 1. CONTENT */}
      <div>
        <div className="flex items-center gap-2">
          <Square size={14} className="text-blue-500" />
          <Text strong className="text-xs uppercase text-gray-600">
            Content
          </Text>
        </div>
        <Divider className="my-2" />
        <InputSetting
          label="Title"
          value={title}
          onChange={(val) => setProp((props: any) => (props.title = val))}
        />
      </div>

      {/* 2. SIZE */}
      <div>
        <div className="flex items-center gap-2">
          <Maximize size={14} className="text-green-500" />
          <Text strong className="text-xs uppercase text-gray-600">
            Size
          </Text>
        </div>
        <Divider className="my-2" />
        <InputSetting
          label="Width (px or %)"
          value={width}
          onChange={(val) => setProp((props: any) => (props.width = val))}
          placeholder="520"
        />
      </div>

      {/* 3. HEADER */}
      <div>
        <div className="flex items-center gap-2">
          <Square size={14} className="text-purple-500" />
          <Text strong className="text-xs uppercase text-gray-600">
            Header
          </Text>
        </div>
        <Divider className="my-2" />
        <ColorSetting
          label="Header Background"
          value={headerBg}
          onChange={(val) => setProp((props: any) => (props.headerBg = val))}
        />
        <ColorSetting
          label="Title Color"
          value={titleColor}
          onChange={(val) => setProp((props: any) => (props.titleColor = val))}
        />
        <InputSetting
          label="Font Family"
          value={fontFamily}
          onChange={(val) => setProp((props: any) => (props.fontFamily = val))}
          placeholder="inherit, Arial, etc."
        />
      </div>

      {/* 4. BACKGROUND */}
      <div>
        <div className="flex items-center gap-2">
          <Palette size={14} className="text-pink-500" />
          <Text strong className="text-xs uppercase text-gray-600">
            Background
          </Text>
        </div>
        <Divider className="my-2" />
        <ColorSetting
          label="Modal Background"
          value={background}
          onChange={(val) => setProp((props: any) => (props.background = val))}
        />
      </div>

      {/* 5. BORDER & STYLE */}
      <div>
        <div className="flex items-center gap-2">
          <Palette size={14} className="text-teal-500" />
          <Text strong className="text-xs uppercase text-gray-600">
            Border & Style
          </Text>
        </div>
        <Divider className="my-2" />
        <BorderSetting
          borderWidth={borderWidth}
          borderStyle={borderStyle}
          borderColor={borderColor}
          borderRadius={borderRadius}
          onBorderWidthChange={(val) =>
            setProp((props: any) => (props.borderWidth = val))
          }
          onBorderStyleChange={(val) =>
            setProp((props: any) => (props.borderStyle = val))
          }
          onBorderColorChange={(val) =>
            setProp((props: any) => (props.borderColor = val))
          }
          onBorderRadiusChange={(val) =>
            setProp((props: any) => (props.borderRadius = val))
          }
        />
      </div>

      {/* 6. ADVANCED */}
      <div>
        <div className="flex items-center gap-2">
          <SettingsIcon size={14} className="text-gray-500" />
          <Text strong className="text-xs uppercase text-gray-600">
            Advanced
          </Text>
        </div>
        <Divider className="my-2" />
        <LayerSettings zIndex={zIndex} />
      </div>
    </div>
  );
};
