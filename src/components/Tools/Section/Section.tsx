import { useEditor, useNode } from "@craftjs/core";

import { SectionSettings } from "./SectionSetting";
import { useEffect } from "react";

export const Section = ({
  children,
  background,
  imageUrl,
  padding,
  height,
  elementId,
  zIndex,
}: any) => {
  const {
    connectors: { connect },
  } = useNode();
  const { enabled,query } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  useEffect(()=>{
    const jstonState = query.serialize()

    console.log(JSON.parse(jstonState));
  },[query])

  return (
    <div className="relative">
      <div
        ref={(ref) => {
          if (ref) connect(ref);
        }}
        id={elementId || undefined}
        className={`${
          enabled ? "border border-dashed border-primary" : ""
        } !w-full`}
        style={{
          background: imageUrl
            ? `url(${imageUrl}) center/cover no-repeat`
            : background,
          padding: `${padding}px`,
          height: height ? `${height}px` : "auto",
          minHeight: "200px",
          overflow: "hidden",
          position: "relative",
          zIndex: zIndex || 10,
        }}
      >
        {children}
      </div>
      {!children && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 text-2xl font-bold text-gray-400">
          SECTION
        </div>
      )}
    </div>
  );
};


Section.craft = {
  props: {
    background: "#f9fafb",
    imageUrl: "",
    padding: 20,
    height: 400,
    zIndex: 10,
  },
  related: { settings: SectionSettings },
};
