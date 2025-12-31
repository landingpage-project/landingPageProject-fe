import React, { useRef } from "react";
import { Popover, Button, List, Typography } from "antd";
import { Braces } from "lucide-react";

import { SYSTEM_VARIABLES } from "../../../assets/data";
import { InputSetting } from "./InputSetting";

const { Text } = Typography;

type VariableInputSettingProps = React.ComponentProps<typeof InputSetting> & {
  label: string;
  onVariableSelect?: (variable: string) => void;
  labelStyle?: React.CSSProperties;
};

export const VariableInputSetting = (props: VariableInputSettingProps) => {
  const { label, value, onChange, placeholder, labelStyle, ...rest } = props;

  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement>(null);

  const handleInsertVariables = (variable: string) => {
    const input = inputRef.current;

    if (input) {
      const start = input.selectionStart || 0;
      const end = input.selectionEnd || 0;
      const currentVal = (value as string) || "";
      const newValue =
        currentVal.substring(0, start) + variable + currentVal.substring(end);
      onChange?.(newValue);

      // Focus lại và chỉnh con trỏ
      setTimeout(() => {
        input.focus();
        const newPos = start + variable.length;
        input.setSelectionRange(newPos, newPos);
      }, 0);
    } else {
      // Fallback nếu không bắt được ref
      const newValue = ((value as string) || "") + variable;
      onChange?.(newValue);
    }
  };

  const variableContent = (
    <List
      size="small"
      dataSource={SYSTEM_VARIABLES}
      renderItem={(item) => (
        <List.Item
          className="cursor-pointer hover:bg-gray-100 transition-colors p-2 rounded"
          onClick={() => {
            handleInsertVariables(item.value);
          }}
        >
          <div className="flex flex-col">
            <span className="font-medium text-xs">{item.label}</span>
            <span className="text-xs text-gray-500">{item.value}</span>
          </div>
        </List.Item>
      )}
      style={{ maxHeight: "200px", overflowY: "auto", minWidth: "200px" }}
    />
  );

  const labelWithPopover = (
    <div className="flex justify-between items-center w-full">
      <Text
        className={`text-xs font-semibold text-gray-700 min-w-[80px] flex-shrink-0 mb-1`}
        style={labelStyle}
      >
        {label}
      </Text>
      <Popover
        content={variableContent}
        title="Dynamic Variables"
        trigger="click"
        placement="bottomRight"
      >
        <Button
          size="small"
          type="text"
          icon={<Braces size={14} />}
          className="flex items-center justify-center text-gray-500 hover:text-blue-500"
          title="Chèn biến"
        />
      </Popover>
    </div>
  );

  return (
    <InputSetting
      {...rest}
      label={labelWithPopover}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      ref={inputRef}
    />
  );
};
