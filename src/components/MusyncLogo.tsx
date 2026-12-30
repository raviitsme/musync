import { Image } from "react-native";

export function MusyncLogo({ size = 64 }: { size?: number }) {
  return (
    <Image
      source={require("@/assets/images/musync-logo.png")}
      resizeMode="contain"
      style={{ width: size, height: size }}
    />
  );
}
