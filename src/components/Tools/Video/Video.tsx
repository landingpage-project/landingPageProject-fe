import { useNode, useEditor } from "@craftjs/core";
import { Video as VideoIcon } from "lucide-react";

import { useDropAutoPosition } from "../../../hooks/useDropAutoPosition";
import { useState } from "react";
import { VideoSettings } from "./VideoSettings";
import { useActionHandler } from "../../../hooks/useActionHandler";

export const Video = ({
  isNew = false,
  url,
  aspectRatio,
  autoplay,
  mute,
  loop,
  controls,
  overlayImage,
  width,
  height,
  borderRadius,
  boxShadow,
  elementId,
  top,
  left,
  zIndex,
  actions,
}: any) => {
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

  const embedUrl = getEmbedUrl(url);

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
            {url.endsWith(".mp4") || url.endsWith(".webm") ? (
              <video
                src={url}
                autoPlay={autoplay}
                muted={mute}
                loop={loop}
                controls={controls}
                className="w-full h-full"
              />
            ) : (
              <iframe
                src={embedUrl}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </>
        )}

        {!url && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100">
            <VideoIcon size={48} className="text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Enter video URL in settings</p>
          </div>
        )}
      </div>
    </div>
  );
};

Video.craft = {
  props: {
    isNew: false,
    url: "",
    aspectRatio: "16/9",
    autoplay: false,
    mute: true,
    loop: false,
    controls: true,
    overlayImage: "",
    width: "640px",
    height: "auto",
    borderRadius: { tl: 0, tr: 0, bl: 0, br: 0 },
    boxShadow: "none",
    zIndex: 10,
    actions: [],
  },
  related: { settings: VideoSettings },
};
