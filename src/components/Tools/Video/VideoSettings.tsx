import { useNode } from "@craftjs/core";
import { Checkbox } from "antd";
import { Square } from "lucide-react";

import {
  InputSetting,
  LayerSettings,
  RadiusSetting,
  ActionsSetting,
  SettingsTabWrapper,
  SettingsSection,
  SelectSetting,
  ImageUploadSetting,
} from "../../Settings/Controls";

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
    url: node.data.props.url,
    aspectRatio: node.data.props.aspectRatio,
    autoplay: node.data.props.autoplay,
    mute: node.data.props.mute,
    loop: node.data.props.loop,
    controls: node.data.props.controls,
    overlayImage: node.data.props.overlayImage,
    width: node.data.props.width,
    height: node.data.props.height,
    borderRadius: node.data.props.borderRadius,
    boxShadow: node.data.props.boxShadow,
    zIndex: node.data.props.zIndex,
    elementActions: node.data.props.actions,
  }));

  return (
    <SettingsTabWrapper
      content={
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
            onChange={(val) => setProp((props: any) => (props.url = val))}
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
                  setProp((props: any) => (props.autoplay = e.target.checked))
                }
              >
                <span className="text-xs">
                  Autoplay{" "}
                  <span className="text-gray-400">(requires Mute)</span>
                </span>
              </Checkbox>

              <Checkbox
                checked={mute}
                onChange={(e) =>
                  setProp((props: any) => (props.mute = e.target.checked))
                }
              >
                <span className="text-xs">Mute (Tắt tiếng)</span>
              </Checkbox>

              <Checkbox
                checked={loop}
                onChange={(e) =>
                  setProp((props: any) => (props.loop = e.target.checked))
                }
              >
                <span className="text-xs">Loop (Lặp lại)</span>
              </Checkbox>

              <Checkbox
                checked={controls}
                onChange={(e) =>
                  setProp((props: any) => (props.controls = e.target.checked))
                }
              >
                <span className="text-xs">Show Player Controls</span>
              </Checkbox>
            </div>
          </div>
        </div>
      }
      style={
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
              setProp((props: any) => (props.aspectRatio = val))
            }
          />

          {/* Image Overlay (Lazy Load) */}
          <SettingsSection
            title="Image Overlay (Lazy Load)"
            icon={<Square size={14} />}
            defaultExpanded={true}
          >
            <p className="text-xs text-gray-500 mb-3">
              Đặt ảnh bìa riêng. Video chỉ load khi click vào ảnh → Tối ưu tốc
              độ trang!
            </p>
            <ImageUploadSetting
              label="Cover Image"
              value={overlayImage}
              onChange={(val) =>
                setProp((props: any) => (props.overlayImage = val))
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
              onChange={(val) => setProp((props: any) => (props.width = val))}
            />
            <InputSetting
              label="Height"
              value={height}
              onChange={(val) => setProp((props: any) => (props.height = val))}
            />
            <RadiusSetting
              label="Border Radius"
              values={borderRadius}
              onChange={(val) =>
                setProp((props: any) => (props.borderRadius = val))
              }
            />
            <InputSetting
              label="Box Shadow"
              value={boxShadow || ""}
              placeholder="0 4px 6px rgba(0,0,0,0.1)"
              onChange={(val) =>
                setProp((props: any) => (props.boxShadow = val))
              }
            />
          </SettingsSection>
        </div>
      }
      advanced={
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
            onChange={(val) => setProp((props: any) => (props.actions = val))}
          />
        </div>
      }
    />
  );
};
