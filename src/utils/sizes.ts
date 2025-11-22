import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

// width percentage
export const wp = (percent:number) => {
  return (width * percent) / 104;
};

// height percentage
export const hp = (percent:number) => {
  return (height * percent) / 100;
};

export { width, height };
