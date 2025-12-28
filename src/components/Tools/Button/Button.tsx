import { useNode, useEditor } from "@craftjs/core";

import { useDropAutoPosition } from "../../../hooks/useDropAutoPosition";
import { useFontLoader } from "../../../hooks/useFontLoader";
import { useActionHandler } from "../../../hooks/useActionHandler";
import ContentEditableComponent from "../../Settings/ContentEditable";
import { ButtonSettings } from "./ButtonSettings";
import { useDevice } from "../../../contexts/DeviceContext";

export const Button = (props: any) => {
  const { device } = useDevice();
  const { mobile, ...rest } = props;
  const activeProps =
    device === "mobile" && mobile ? { ...rest, ...mobile } : rest;

  const {
    isNew = false,
    text,
    background,
    color,
    fontSize,
    fontFamily,
    fontWeight,
    width,
    height,
    borderRadius,
    borderWidth,
    borderStyle,
    borderColor,
    textAlign,
    verticalAlign,
    elementId,
    actions,
    top,
    left,
    zIndex,
    boxShadow,
    backgroundType,
    gradientColor1,
    gradientColor2,
    gradientAngle,
  } = activeProps;

  const {
    id,
    actions: { setProp },
    connectors: { connect, drag },
  } = useNode();

  const { enabled, actions: editorActions } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const mode = enabled ? "edit" : "preview";
  const onSelect = () => {
    editorActions.selectNode(id);
  };
  const actionHandlers = useActionHandler(actions, mode, onSelect);

  useDropAutoPosition(isNew);
  useFontLoader(fontFamily);

  const style = {
    position: "relative",
    background:
      backgroundType === "gradient"
        ? `linear-gradient(${gradientAngle}deg, ${gradientColor1}, ${gradientColor2})`
        : background,
    color,
    fontSize: `${fontSize}px`,
    fontFamily: fontFamily || "inherit",
    fontWeight,
    width: width || "auto",
    height: height || "auto",
    borderRadius:
      typeof borderRadius === "object"
        ? `${borderRadius.tl}px ${borderRadius.tr}px ${borderRadius.br}px ${borderRadius.bl}px`
        : `${borderRadius}px`,
    border: `${borderWidth}px ${borderStyle} ${borderColor}`,
    alignItems: verticalAlign,
    justifyContent: textAlign,

    top:
      device === "mobile" && (!mobile || mobile.top === undefined)
        ? "auto"
        : top,
    left:
      device === "mobile" && (!mobile || mobile.left === undefined)
        ? "auto"
        : left,
    boxShadow,
    zIndex: zIndex || 10,
    backgroundType,
    gradientColor1,
    gradientColor2,
    gradientAngle,
  };

  return (
    <ContentEditableComponent
      connect={connect}
      drag={drag}
      tagName="p"
      className="px-6 py-2 shadow-md font-medium hover:opacity-90 inline-block"
      html={text}
      onChange={(val) => setProp((props: any) => (props.text = val))}
      id={elementId || undefined}
      {...actionHandlers}
      style={style as React.CSSProperties}
    />
  );
};

Button.craft = {
  props: {
    isNew: false,
    text: "Click Me",
    background: "#3b82f6",
    color: "#ffffff",
    fontSize: 16,
    fontFamily: "Inter, sans-serif",
    fontWeight: "Medium",
    width: "130px",
    height: "50px",
    borderRadius: { tl: 6, tr: 6, bl: 6, br: 6 },
    borderWidth: 0,
    borderStyle: "solid",
    borderColor: "#000000",
    actions: [],
    verticalAlign: "center",
    textAlign: "center",
    zIndex: 10,
    boxShadow: "none",
    backgroundType: "solid",
    gradientColor1: "#3b82f6",
    gradientColor2: "#9333ea",
    gradientAngle: 90,
    mobile: {},
  },
  related: { settings: ButtonSettings },
};
