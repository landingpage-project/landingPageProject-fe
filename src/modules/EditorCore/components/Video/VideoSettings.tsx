import { useNode } from "@craftjs/core";
import { Checkbox } from "antd";
import { Square } from "lucide-react";

import {
  InputSetting,
  LayerSettings,
  RadiusSetting,
  ActionsSetting,
  SettingsSection,
  SelectSetting,
  ImageUploadSetting,
  SettingsTabWrapper,
} from "../../settings/Controls";

export const VideoSettings = () => {
  const {
    actions: { setProp },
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
    zIndex,
    elementActions,
  } = useNode((node) => ({
    url: node.data.props.content?.url,
    aspectRatio: node.data.props.layout?.aspectRatio,
    autoplay: node.data.props.content?.autoplay,
    mute: node.data.props.content?.mute,
    loop: node.data.props.content?.loop,
    controls: node.data.props.content?.controls,
    overlayImage: node.data.props.content?.overlayImage,
    width: node.data.props.layout?.width,
    height: node.data.props.layout?.height,
    borderRadius: node.data.props.style?.default?.borderRadius,
    boxShadow: node.data.props.style?.default?.boxShadow,
    zIndex: node.data.props.style?.default?.zIndex,
    elementActions: node.data.props.content?.actions,
  }));

  // CONTENT TAB
  const contentTab = (
    <div className="space-y-5">
      {/* Source Type */}
      <p className="text-xs text-gray-500 italic">
        TODO: Source Type (YouTube / Vimeo / Self Hosted)
      </p>

      {/* Video URL */}
      <InputSetting
        label="Video URL"
        value={url}
        placeholder="https://www.youtube.com/watch?v=..."
        onChange={(val) =>
          setProp((props: any) => {
            if (!props.content) props.content = {};
            props.content.url = val;
          })
        }
      />

      {/* Video Options */}
      <div className="space-y-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-xs font-semibold text-gray-700 uppercase">
          Video Options
        </p>

        <div className="space-y-2">
          <Checkbox
            checked={autoplay}
            onChange={(e) =>
              setProp((props: any) => {
                if (!props.content) props.content = {};
                props.content.autoplay = e.target.checked;
              })
            }
          >
            <span className="text-xs">
              Autoplay <span className="text-gray-400">(requires Mute)</span>
            </span>
          </Checkbox>

          <Checkbox
            checked={mute}
            onChange={(e) =>
              setProp((props: any) => {
                if (!props.content) props.content = {};
                props.content.mute = e.target.checked;
              })
            }
          >
            <span className="text-xs">Mute (Tắt tiếng)</span>
          </Checkbox>

          <Checkbox
            checked={loop}
            onChange={(e) =>
              setProp((props: any) => {
                if (!props.content) props.content = {};
                props.content.loop = e.target.checked;
              })
            }
          >
            <span className="text-xs">Loop (Lặp lại)</span>
          </Checkbox>

          <Checkbox
            checked={controls}
            onChange={(e) =>
              setProp((props: any) => {
                if (!props.content) props.content = {};
                props.content.controls = e.target.checked;
              })
            }
          >
            <span className="text-xs">Show Player Controls</span>
          </Checkbox>
        </div>
      </div>
    </div>
  );

  // STYLE TAB
  const styleTab = (
    <div className="space-y-5">
      {/* Aspect Ratio */}
      <SelectSetting
        label="Aspect Ratio"
        value={aspectRatio}
        options={[
          { value: "16/9", label: "16:9 (Standard)" },
          { value: "4/3", label: "4:3 (Classic)" },
          { value: "1/1", label: "1:1 (Square)" },
          { value: "21/9", label: "21:9 (Cinematic)" },
          { value: "9/16", label: "9:16 (Vertical)" },
        ]}
        onChange={(val) =>
          setProp((props: any) => {
            if (!props.layout) props.layout = {};
            props.layout.aspectRatio = val;
          })
        }
      />

      {/* Image Overlay (Lazy Load) */}
      <SettingsSection
        title="Image Overlay (Lazy Load)"
        icon={<Square size={14} />}
        defaultExpanded={true}
      >
        <p className="text-xs text-gray-500 mb-3">
          Đặt ảnh bìa riêng. Video chỉ load khi click vào ảnh → Tối ưu tốc độ
          trang!
        </p>
        <ImageUploadSetting
          label="Cover Image"
          value={overlayImage}
          onChange={(val) =>
            setProp((props: any) => {
              if (!props.content) props.content = {};
              props.content.overlayImage = val;
            })
          }
        />
        <p className="text-xs text-gray-500 italic mt-2">
          TODO: Custom Play Icon style
        </p>
      </SettingsSection>

      {/* Appearance */}
      <SettingsSection
        title="Appearance"
        icon={<Square size={14} />}
        defaultExpanded={false}
      >
        <InputSetting
          label="Width"
          value={width}
          onChange={(val) =>
            setProp((props: any) => {
              if (!props.layout) props.layout = {};
              props.layout.width = val;
            })
          }
        />
        <InputSetting
          label="Height"
          value={height}
          onChange={(val) =>
            setProp((props: any) => {
              if (!props.layout) props.layout = {};
              props.layout.height = val;
            })
          }
        />
        <RadiusSetting
          label="Border Radius"
          values={borderRadius}
          onChange={(val) =>
            setProp((props: any) => {
              if (!props.style) props.style = {};
              if (!props.style.default) props.style.default = {};
              props.style.default.borderRadius = val;
            })
          }
        />
        <InputSetting
          label="Box Shadow"
          value={boxShadow || ""}
          placeholder="0 4px 6px rgba(0,0,0,0.1)"
          onChange={(val) =>
            setProp((props: any) => {
              if (!props.style) props.style = {};
              if (!props.style.default) props.style.default = {};
              props.style.default.boxShadow = val;
            })
          }
        />
      </SettingsSection>
    </div>
  );

  // ADVANCED TAB
  const advancedTab = (
    <div className="space-y-5">
      <p className="text-xs text-gray-500 italic">
        TODO: Margin (SpacingControl)
      </p>
      <p className="text-xs text-gray-500 italic">
        TODO: Padding (SpacingControl)
      </p>

      <LayerSettings zIndex={zIndex} />
      <ActionsSetting
        value={elementActions}
        onChange={(val) =>
          setProp((props: any) => {
            if (!props.content) props.content = {};
            props.content.actions = val;
          })
        }
      />
    </div>
  );

  return (
    <SettingsTabWrapper
      content={contentTab}
      style={styleTab}
      advanced={advancedTab}
    />
  );
};
