import { InputNumber, Tooltip, Typography } from "antd";
import { Link2, Link2Off } from "lucide-react";
import { useState, useEffect } from "react";

const { Text } = Typography;

interface RadiusSettingProps {
  label?: string; // Thêm prop label
  values: {
    tl: number;
    tr: number;
    bl: number;
    br: number;
  };
  onChange: (newValues: {
    tl: number;
    tr: number;
    bl: number;
    br: number;
  }) => void;
}

export const RadiusSetting = ({
  label,
  values,
  onChange,
}: RadiusSettingProps) => {
  const [isLinked, setIsLinked] = useState(
    values.tl === values.tr &&
      values.tr === values.br &&
      values.br === values.bl
  );

  // Auto detect link mode khi values thay đổi từ bên ngoài (Undo/Redo)
  useEffect(() => {
    if (
      values.tl !== values.tr ||
      values.tr !== values.br ||
      values.br !== values.bl
    ) {
      setIsLinked(false);
    }
  }, [values]);

  const handleCommonChange = (val: number | null) => {
    const value = val || 0;
    onChange({ tl: value, tr: value, bl: value, br: value });
  };

  const handleIndividualChange = (
    key: keyof typeof values,
    val: number | null
  ) => {
    const newValues = { ...values, [key]: val || 0 };
    onChange(newValues);
  };

  const toggleLink = () => {
    const newLinkState = !isLinked;
    setIsLinked(newLinkState);
    if (newLinkState) {
      handleCommonChange(values.tl);
    }
  };

  // Render input helper
  const renderInput = (
    key: keyof typeof values | "all",
    label: string,
    val: number,
    handler: (v: number | null) => void
  ) => (
    <div className="flex-1 flex flex-col items-center">
      <InputNumber
        value={val}
        onChange={handler}
        className="w-full text-center text-xs px-0"
        size="small"
        controls={false}
        placeholder="0"
      />
      <span className="text-[9px] text-gray-400 mt-1 uppercase font-medium tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        {label && (
          <Text className="text-xs font-semibold text-gray-700 min-w-[80px] flex-shrink-0">
            {label}
          </Text>
        )}

        <Tooltip title={isLinked ? "Hủy liên kết" : "Liên kết các góc"}>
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

      <div className="flex gap-1">
        {isLinked ? (
          /* CASE 1: LINKED */
          <>
            {renderInput("all", "TL", values.tl, handleCommonChange)}
            {renderInput("all", "TR", values.tr, handleCommonChange)}
            {renderInput("all", "BR", values.br, handleCommonChange)}
            {renderInput("all", "BL", values.bl, handleCommonChange)}
          </>
        ) : (
          /* CASE 2: UNLINKED (4 ô riêng biệt) */
          <>
            {renderInput("tl", "TL", values.tl, (v) =>
              handleIndividualChange("tl", v)
            )}
            {renderInput("tr", "TR", values.tr, (v) =>
              handleIndividualChange("tr", v)
            )}
            {renderInput("br", "BR", values.br, (v) =>
              handleIndividualChange("br", v)
            )}
            {renderInput("bl", "BL", values.bl, (v) =>
              handleIndividualChange("bl", v)
            )}
          </>
        )}
      </div>
    </div>
  );
};
