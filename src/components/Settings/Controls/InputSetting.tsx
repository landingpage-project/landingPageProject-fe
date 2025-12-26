import { Input, Typography } from "antd";
import TextArea from "antd/es/input/TextArea";

const { Text } = Typography;

type InputSettingProps = {
  label?: string;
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
};

export const InputSetting = ({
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
}: InputSettingProps) => {
  return (
    <div
      className={`mb-3 ${
        type === "textarea" ? "block" : "flex items-center justify-between"
      }`}
    >
      {label && (
        <Text className="text-xs font-semibold text-gray-700 min-w-[80px] flex-shrink-0">
          {label}
        </Text>
      )}

      <div className="flex-1">
        {type === "textarea" ? (
          <TextArea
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
};
