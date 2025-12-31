import { useNode, useEditor } from "@craftjs/core";
import ContentEditableComponent from "../../Settings/ContentEditable";

import { useDropAutoPosition } from "../../../hooks/useDropAutoPosition";
import { useFontLoader } from "../../../hooks/useFontLoader";

import { TitleSettings } from "./TitleSettings";
import type React from "react";
import { useDevice } from "../../../contexts/DeviceContext";

import { useActionHandler } from "../../../hooks/useActionHandler";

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
    top,
    left,
    width,
    zIndex,
    textShadow,
    actions,
  } = activeProps;

  const {
    id,
    connectors: { connect, drag },
    actions: { setProp },
  } = useNode();
  useDropAutoPosition(isNew);
  useFontLoader(fontFamily);

  const { enabled, actions: editorActions } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const mode = enabled ? "edit" : "preview";
  const onSelect = () => {
    if (enabled) editorActions.selectNode(id);
  };

  const { style: actionStyle, ...events } = useActionHandler(
    actions || [],
    mode,
    onSelect
  );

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
    ...actionStyle, // Merge cursor style
  };

  const commonClasses = `border border-transparent ${
    enabled ? "hover:border-blue-500" : ""
  } transition-colors`;

  const titleElement = (
    <ContentEditableComponent
      connect={connect}
      drag={drag}
      tagName={`h${level}`}
      html={text}
      onChange={(val) => setProp((props: any) => (props.text = val))}
      id={elementId || undefined}
      style={style as React.CSSProperties}
      className={commonClasses}
      {...events}
    />
  );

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
    width: "200px",
    height: "auto",
    zIndex: 10,
    lineHeight: "1.2em",
    letterSpacing: "0px",
    textShadow: "none",
    textStroke: { width: 0, color: "transparent" },
    actions: [],
    mobile: {},
  },
  related: { settings: TitleSettings },
};
