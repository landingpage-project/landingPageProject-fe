import { useState } from "react";
import { useNode, useEditor } from "@craftjs/core";
import { Video as VideoIcon } from "lucide-react";

import { VideoSettings } from "./VideoSettings";
import { useDropAutoPosition } from "../../hooks/useDropAutoPosition";
import { useActionHandler } from "../../hooks/useActionHandler";
import { useDevice } from "../../contexts/DeviceContext";
import { resolveStyles } from "../../utils/styleResolver";
import { useData } from "../../contexts/DataContext";
import { parseText } from "../../utils/textParser";

export const Video = (props: any) => {
  const { device } = useDevice();
  const activeProps = resolveStyles(props, device, false);

  const {
    isNew = false,
    url,
    aspectRatio,
    autoplay,
    mute,
    loop,
    controls,
    overlayImage,
    width,
    borderRadius,
    boxShadow,
    elementId,
    top,
    left,
    zIndex,
    actions,
  } = activeProps;
  const {
    id,
    connectors: { connect, drag },
  } = useNode();
  useDropAutoPosition(isNew);

  // Layout mode check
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

  const [isPlaying, setIsPlaying] = useState(false);
  const userData = useData();
  const displayUrl = parseText(url, userData);

  const getEmbedUrl = (url: string) => {
    if (!url) return "";

    // YouTube
    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      const videoId = url.includes("youtu.be")
        ? url.split("youtu.be/")[1]
        : url.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=${
        autoplay ? 1 : 0
      }&mute=${mute ? 1 : 0}&loop=${loop ? 1 : 0}&controls=${controls ? 1 : 0}`;
    }

    // Vimeo
    if (url.includes("vimeo.com")) {
      const videoId = url.split("vimeo.com/")[1];
      return `https://player.vimeo.com/video/${videoId}?autoplay=${
        autoplay ? 1 : 0
      }&muted=${mute ? 1 : 0}&loop=${loop ? 1 : 0}&controls=${
        controls ? 1 : 0
      }`;
    }

    // Self-hosted
    return url;
  };

  const embedUrl = getEmbedUrl(displayUrl);

  return (
    <div
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      id={elementId || undefined}
      className={`absolute cursor-move ${
        enabled
          ? "hover:border-blue-500 hover:border-dashed border border-transparent"
          : ""
      }`}
      style={{
        top,
        left,
        width: width || "100%",
        aspectRatio: aspectRatio || "16/9",
        zIndex: zIndex || 10,
        ...actionStyle,
      }}
      {...events}
    >
      <div
        className="relative w-full h-full overflow-hidden"
        style={{
          borderTopLeftRadius: `${borderRadius?.tl || 0}px`,
          borderTopRightRadius: `${borderRadius?.tr || 0}px`,
          borderBottomRightRadius: `${borderRadius?.br || 0}px`,
          borderBottomLeftRadius: `${borderRadius?.bl || 0}px`,
          boxShadow: boxShadow !== "none" ? boxShadow : undefined,
        }}
      >
        {enabled && (
          <div className="absolute inset-0 w-full h-full z-[9999] bg-transparent" />
        )}
        {overlayImage && !isPlaying ? (
          // Image Overlay with Play Button (Lazy Load)
          <div
            className="relative w-full h-full cursor-pointer group"
            onClick={() => setIsPlaying(true)}
          >
            <img
              src={overlayImage}
              alt="Video thumbnail"
              className="w-full h-full object-cover"
            />
            {/* Play Icon Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-all">
              <div className="w-20 h-20 rounded-full bg-white/90 group-hover:bg-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <svg
                  className="w-10 h-10 text-blue-600 ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          // Video Player
          <>
            {displayUrl.endsWith(".mp4") || displayUrl.endsWith(".webm") ? (
              <video
                src={displayUrl}
                autoPlay={autoplay}
                muted={mute}
                loop={loop}
                controls={controls}
                className={`w-full h-full ${
                  enabled ? "pointer-events-none" : ""
                }`}
              />
            ) : (
              <iframe
                src={embedUrl}
                className={`w-full h-full border-0 ${
                  enabled ? "pointer-events-none" : ""
                }`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </>
        )}

        {!displayUrl && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-white">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/50 flex items-center justify-center mb-3">
              <VideoIcon
                size={32}
                className="text-white ml-1"
                fill="currentColor"
              />
            </div>
            <p className="text-sm font-medium text-gray-300">Video Player</p>
          </div>
        )}
      </div>
    </div>
  );
};

Video.craft = {
  props: {
    content: {
      url: "",
      autoplay: false,
      mute: true,
      loop: false,
      controls: true,
      overlayImage: "",
      actions: [],
      isNew: false,
    },
    layout: {
      width: "640px",
      height: "auto",
      aspectRatio: "16/9",
    },
    style: {
      default: {
        borderRadius: { tl: 0, tr: 0, bl: 0, br: 0 },
        boxShadow: "none",
        zIndex: 10,
      },
    },
  },
  related: { settings: VideoSettings },
};
