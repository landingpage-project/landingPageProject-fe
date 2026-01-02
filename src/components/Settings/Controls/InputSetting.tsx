import { Input, Typography } from "antd";
import { forwardRef } from "react";
import TextArea from "antd/es/input/TextArea";

const { Text } = Typography;

type InputSettingProps = {
  label?: React.ReactNode;
  value?: string;
  placeholder?: string;
  addonBefore?: string;
  onChange: (value: string) => void;
  type?: "text" | "textarea";
  rows?: number; // Số dòng mặc định cho textarea
  prefix?: React.ReactNode; // Icon đầu
  suffix?: React.ReactNode; // Icon cuối
  addonAfter?: React.ReactNode;
  disabled?: boolean;
  ref?: React.RefObject<any>;
  layout?: "horizontal" | "vertical";
  css?: React.CSSProperties;
};

export const InputSetting = forwardRef(
  (
    {
      label,
      value,
      placeholder,
      onChange,
      type = "text",
      rows = 3,
      prefix,
      suffix,
      addonAfter,
      disabled = false,
      layout = "horizontal",
    }: InputSettingProps,
    ref: any
  ) => {
    return (
      <div
        className={`mb-3 ${
          type === "textarea" || layout === "vertical"
            ? "block"
            : "flex items-center justify-between"
        }`}
      >
        {label && (
          <Text className="text-xs font-semibold text-gray-700 min-w-[80px] flex-shrink-0 mb-1">
            {label}
          </Text>
        )}

        <div className="flex-1">
          {type === "textarea" ? (
            <TextArea
              ref={ref}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              rows={rows}
              size="small"
              disabled={disabled}
              className="text-xs"
            />
          ) : (
            <Input
              value={value}
              ref={ref}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              prefix={prefix}
              suffix={suffix}
              addonAfter={addonAfter}
              size="small"
              disabled={disabled}
              className="text-xs"
            />
          )}
        </div>
      </div>
    );
  }
);
