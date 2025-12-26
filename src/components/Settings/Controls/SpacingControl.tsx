import { InputNumber, Tooltip, Typography } from "antd";
import { Link2, Link2Off } from "lucide-react";
import { useState, useEffect } from "react";

const { Text } = Typography;

// Định nghĩa kiểu dữ liệu cho 4 phía
export type SpacingValues = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

interface SpacingControlProps {
  label?: string;
  values: SpacingValues;
  onChange: (newValues: SpacingValues) => void;
  min?: number;
  max?: number;
}

export const SpacingControl = ({
  label = "Padding",
  values,
  onChange,
  min = 0,
  max = 1000,
}: SpacingControlProps) => {
  // kiểm tra 4 phía có bằng nhau không
  const isUniform =
    values.top === values.right &&
    values.right === values.bottom &&
    values.bottom === values.left;

  const [isLinked, setIsLinked] = useState(isUniform);

  useEffect(() => {
    if (!isUniform && isLinked) {
      setIsLinked(false);
    }
  }, [values]);

  // Handle link
  const handleCommonChange = (val: number | null) => {
    const value = val || 0;
    onChange({ top: value, right: value, bottom: value, left: value });
  };

  // Handle unlink
  const handleIndividualChange = (
    key: keyof SpacingValues,
    val: number | null
  ) => {
    const newValues = { ...values, [key]: val || 0 };
    onChange(newValues);
  };

  // Toggle Link
  const toggleLink = () => {
    const newLinkState = !isLinked;
    setIsLinked(newLinkState);
    if (newLinkState) {
      handleCommonChange(values.top);
    }
  };

  // Render input
  const renderInput = (
    key: keyof SpacingValues | "all",
    label: string,
    val: number,
    handler: (v: number | null) => void
  ) => (
    <div className="flex-1 flex flex-col items-center">
      <InputNumber
        value={val}
        onChange={handler}
        min={min}
        max={max}
        className="w-full text-center text-xs px-0 spacing-input"
        size="small"
        controls={false} // Tắt nút tăng giảm mặc định cho gọn
        placeholder="0"
      />
      <span className="text-[9px] text-gray-400 mt-1 uppercase font-medium tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <div className="mb-4">
      {/* HEADER  */}
      <div className="flex justify-between items-center mb-1.5">
        <Text className="text-xs font-semibold text-gray-700 min-w-[80px] flex-shrink-0">
          {label}
        </Text>

        <Tooltip title={isLinked ? "Hủy liên kết giá trị" : "Liên kết giá trị"}>
          <button
            onClick={toggleLink}
            className={`p-1 rounded transition-colors ${
              isLinked
                ? "bg-blue-100 text-blue-600"
                : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
            }`}
          >
            {isLinked ? <Link2 size={14} /> : <Link2Off size={14} />}
          </button>
        </Tooltip>
      </div>

      {/* BODY */}
      <div className="flex gap-1">
        {isLinked ? (
          // CASE 1: LINKED
          <>
            {renderInput("all", "Top", values.top, handleCommonChange)}
            {renderInput("all", "Right", values.right, handleCommonChange)}
            {renderInput("all", "Bottom", values.bottom, handleCommonChange)}
            {renderInput("all", "Left", values.left, handleCommonChange)}
          </>
        ) : (
          // CASE 2: UNLINKED (4 ô riêng biệt)
          <>
            {renderInput("top", "Top", values.top, (v) =>
              handleIndividualChange("top", v)
            )}
            {renderInput("right", "Right", values.right, (v) =>
              handleIndividualChange("right", v)
            )}
            {renderInput("bottom", "Bottom", values.bottom, (v) =>
              handleIndividualChange("bottom", v)
            )}
            {renderInput("left", "Left", values.left, (v) =>
              handleIndividualChange("left", v)
            )}
          </>
        )}
      </div>
    </div>
  );
};
