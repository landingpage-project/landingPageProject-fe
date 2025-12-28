import { useNode } from "@craftjs/core";
import ContentEditableComponent from "../../Settings/ContentEditable";

import { useDropAutoPosition } from "../../../hooks/useDropAutoPosition";
import { useFontLoader } from "../../../hooks/useFontLoader";

import { TitleSettings } from "./TitleSettings";
import type React from "react";
import { useDevice } from "../../../contexts/DeviceContext";

export const Title = (props: any) => {
  const { device } = useDevice();
  const { mobile, ...rest } = props;
  const activeProps =
    device === "mobile" && mobile ? { ...rest, ...mobile } : rest;

  const {
    isNew = false,
    text,
    level,
    fontSize,
    color,
    fontWeight,
    fontFamily,
    textDecoration,
    textStroke,
    lineHeight,
    letterSpacing,
    textAlign,
    verticalAlign,
    elementId,
    href,
    top,
    left,
    width,
    zIndex,
    textShadow,
  } = activeProps;

  const {
    connectors: { connect, drag },
    actions: { setProp },
  } = useNode();
  useDropAutoPosition(isNew);
  useFontLoader(fontFamily);

  const style = {
    fontSize,
    width,
    color,
    fontWeight,
    fontFamily: fontFamily || "inherit",
    textDecoration,
    textShadow,
    lineHeight,
    letterSpacing,
    justifyContent: textAlign,
    alignItems: verticalAlign,
    margin: 0,
    top:
      device === "mobile" && (!mobile || mobile.top === undefined)
        ? "auto"
        : top,
    left:
      device === "mobile" && (!mobile || mobile.left === undefined)
        ? "auto"
        : left,
    zIndex: zIndex || 10,
    WebkitTextStrokeWidth: textStroke?.width ? `${textStroke.width}px` : "0px",
    WebkitTextStrokeColor: textStroke?.color || "transparent",
    position: "relative",
  };

  const titleElement = (
    <ContentEditableComponent
      connect={connect}
      drag={drag}
      tagName={`h${level}`}
      html={text}
      onChange={(val) => setProp((props: any) => (props.text = val))}
      id={elementId || undefined}
      style={style as React.CSSProperties}
    />
  );

  // Wrap with link if href is provided
  if (href) {
    return (
      <a
        href={href}
        style={{
          textDecoration: "none",
          color: "inherit",
          display: "inline-block",
        }}
      >
        {titleElement}
      </a>
    );
  }

  return titleElement;
};

Title.craft = {
  props: {
    isNew: false,
    text: "Tiêu đề",
    level: 2,
    fontSize: "32px",
    color: "#000000",
    fontWeight: "Bold",
    fontFamily: "Inter, sans-serif",
    textDecoration: "none",
    textAlign: "left",
    verticalAlign: "center",
    href: "",
    width: "200px",
    height: "auto",
    zIndex: 10,
    lineHeight: "1.2em",
    letterSpacing: "0px",
    textShadow: "none",
    textStroke: { width: 0, color: "transparent" },
    mobile: {},
  },
  related: { settings: TitleSettings },
};
