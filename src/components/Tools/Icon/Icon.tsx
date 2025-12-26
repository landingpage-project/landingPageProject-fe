import { useNode } from "@craftjs/core";
import * as Icons from "lucide-react";

import { useDropAutoPosition } from "../../../hooks/useDropAutoPosition";
import { IconSettings } from "./IconSettings";

export const Icon = ({
  isNew = false,
  iconName,
  viewMode = "default", // default, stacked, framed
  shape = "circle", // circle, square
  size,
  primaryColor,
  secondaryColor,
  padding,
  rotation,
  radius,
  strokeWidth,
  width,
  height,
  top,
  left,
  elementId,
  zIndex,
  textAlign,
}: any) => {
  const {
    connectors: { connect, drag },
  } = useNode();
  useDropAutoPosition(isNew);
  const IconComponent = (Icons as any)[iconName] || Icons.Star;

  // Calculate styles based on view mode
  const getContainerStyle = () => {
    const baseStyle: any = {
      top,
      left,
      width,
      height,
      padding: `${padding}px`,
      zIndex: zIndex || 10,
      transform: `rotate(${rotation || 0}deg)`,
      justifyContent:
        textAlign === "left"
          ? "flex-start"
          : textAlign === "right"
          ? "flex-end"
          : "center", // Handle alignment
    };

    if (viewMode === "stacked") {
      // Solid background
      baseStyle.backgroundColor = primaryColor;
      baseStyle.borderRadius =
        shape === "circle"
          ? "50%"
          : typeof radius === "object"
          ? `${radius?.tl || 0}px ${radius?.tr || 0}px ${radius?.br || 0}px ${
              radius?.bl || 0
            }px`
          : `${radius}px`;
    } else if (viewMode === "framed") {
      // Hollow frame with border
      baseStyle.backgroundColor = "transparent";
      baseStyle.border = `2px solid ${primaryColor}`;
      baseStyle.borderRadius =
        shape === "circle"
          ? "50%"
          : typeof radius === "object"
          ? `${radius?.tl || 0}px ${radius?.tr || 0}px ${radius?.br || 0}px ${
              radius?.bl || 0
            }px`
          : `${radius}px`;
    } else {
      // Default: no background
      baseStyle.backgroundColor = "transparent";
    }

    return baseStyle;
  };

  const getIconColor = () => {
    if (viewMode === "stacked") {
      // Secondary color for icon on solid background
      return secondaryColor;
    } else {
      // Primary color for icon
      return primaryColor;
    }
  };

  return (
    <div
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      id={elementId || undefined}
      className="inline-flex items-center cursor-move absolute" // Removed justify-center
      style={getContainerStyle()}
    >
      <IconComponent
        size={size}
        color={getIconColor()}
        fill="none"
        strokeWidth={strokeWidth}
      />
    </div>
  );
};

Icon.craft = {
  props: {
    isNew: false,
    iconName: "Star",
    viewMode: "default", // default, stacked, framed
    shape: "circle", // circle, square
    size: 32,
    primaryColor: "#3b82f6",
    secondaryColor: "#ffffff",
    padding: 8,
    rotation: 0,
    radius: { tl: 8, tr: 8, bl: 8, br: 8 },
    strokeWidth: 2,
    width: "60px",
    height: "60px",
    zIndex: 10,
    actions: [],
    textAlign: "center",
  },
  related: { settings: IconSettings },
};
