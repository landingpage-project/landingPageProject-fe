import { useNode } from "@craftjs/core";

import { useDevice } from "../contexts/DeviceContext";

export const useResponsiveProp = (prop: string) => {
  const { device } = useDevice();

  const {
    actions: { setProp },
    propValue,
  } = useNode((node) => {
    const props = node.data.props;
    const value =
      device === "mobile" && props.mobile && props.mobile[prop] !== undefined
        ? props.mobile[prop]
        : props[prop];
    return {
      propValue: value,
    };
  });

  // hàm set value
  const setValue = (value: any) => {
    setProp((props: any) => {
      if (device === "mobile") {
        if (!props.mobile) props.mobile = {};
        props.mobile[prop] = value;
      } else {
        props[prop] = value;
      }
    }, 500);
  };

  return {
    device,
    propValue,
    setValue,
  };
};
