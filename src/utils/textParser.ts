export const parseUnit = (
  value: string | number,
  defaultUnit: string = "px"
) => {
  if (typeof value === "number") return { value: value, unit: defaultUnit };
  const match = String(value).match(/^(-?\d*\.?\d+)(.*)$/);

  if (!match) {
    return { value: 0, unit: defaultUnit };
  }

  return {
    value: parseFloat(match[1]), 
    unit: match[2] || defaultUnit,
  };
};
