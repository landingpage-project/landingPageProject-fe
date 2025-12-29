import type React from "react";
import { useNode } from "@craftjs/core";
import styled, { css } from "styled-components";

import { useDropAutoPosition } from "../../../hooks/useDropAutoPosition";
import { useFontLoader } from "../../../hooks/useFontLoader";
import { TextSettings } from "./TextSettings";
import ContentEditableComponent from "../../Settings/ContentEditable";
import { useDevice } from "../../../contexts/DeviceContext";

const StyledContentEditable = styled(ContentEditableComponent)<{
  $dropCap?: boolean;
  $dcColor?: string;
  $dcFont?: string;
  $dcSize?: string; // Restore missing prop
  $dcSpacing?: string;
}>`
  /* CSS cơ bản cho văn bản */
  width: 100%;

  /* LOGIC DROP CAP */
  ${(p) =>
    p.$dropCap &&
    css`
      /* Chọn chữ cái đầu tiên của block text */
      &::first-letter {
        font-weight: bold;
        line-height: 0.8;

        color: ${p.$dcColor || "inherit"};
        font-family: ${p.$dcFont || "inherit"};

        font-size: ${p.$dcSize || "3em"};
        margin-right: ${p.$dcSpacing || "10px"};
      }
    `}
`;

export const Text = (props: any) => {
  const { device } = useDevice();
  const { mobile, ...rest } = props;
  const activeProps =
    device === "mobile" && mobile ? { ...rest, ...mobile } : rest;

  const text = props.text;

  const {
    isNew = false,
    fontSize,
    color,
    fontWeight,
    fontFamily,
    textAlign,
    verticalAlign,
    elementId,
    top,
    left,
    width,
    zIndex,
    lineHeight,
    letterSpacing,
    textTransform,
    fontStyle,
    textShadow,
    textStroke,
    dropCap,
    dropCapColor,
    dropCapFont,
    dropCapSize,
    dropCapSpacing,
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
    display: "block",
    textAlign: textAlign,
    justifyContent: textAlign,
    alignItems: verticalAlign,
    fontStyle,
    margin: 0,
    lineHeight,
    letterSpacing,
    textTransform,
    top:
      device === "mobile" && (!mobile || mobile.top === undefined)
        ? "auto"
        : top,
    left:
      device === "mobile" && (!mobile || mobile.left === undefined)
        ? "auto"
        : left,
    zIndex: zIndex || 10,
    textShadow,
    WebkitTextStrokeWidth: textStroke?.width ? `${textStroke.width}px` : "0px",
    WebkitTextStrokeColor: textStroke?.color || "transparent",
    position: "relative",
  };

  return (
    <>
      <StyledContentEditable
        connect={connect}
        drag={drag}
        tagName="p"
        html={text}
        onChange={(e: any) =>
          setProp((props: any) => (props.text = e.target.value))
        }
        id={elementId || undefined}
        style={style as React.CSSProperties}
        $dropCap={dropCap}
        $dcColor={dropCapColor || color}
        $dcFont={dropCapFont || fontFamily}
        $dcSize={
          dropCapSize
            ? `${dropCapSize}px`
            : fontSize
            ? `${parseInt(fontSize) * 3}px`
            : "3em"
        }
        $dcSpacing={dropCapSpacing ? `${dropCapSpacing}px` : "8px"}
      />
    </>
  );
};

Text.craft = {
  props: {
    isNew: false,
    text: "This is a text paragraph. You can edit this content.",
    fontSize: "16px",
    color: "#000000",
    fontWeight: "Normal",
    fontFamily: "Inter, sans-serif",
    textAlign: "left",
    verticalAlign: "center",
    width: "300px",
    height: "auto",
    zIndex: 10,
    textTransform: "none",
    fontStyle: "Normal",
    textShadow: "none",
    textStroke: { width: 0, color: "transparent" },
    dropCap: false,
    dropCapColor: "",
    dropCapFont: "",
    dropCapSize: 48,
    dropCapSpacing: 8,
    mobile: {},
  },
  related: { settings: TextSettings },
};
