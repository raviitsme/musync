import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";

type MuSyncBackdropProps = {
  dotTop?: number;
  dotRight?: number;
  showDot?: boolean;
};

export function MuSyncBackdrop({
  dotTop = 148,
  dotRight = 34,
  showDot = true,
}: MuSyncBackdropProps) {
  return (
    <View
      pointerEvents="none"
      className="absolute inset-0 overflow-hidden bg-[#090A14]"
    >
      {/* Upper-left violet/plum wash */}
      <LinearGradient
        colors={[
          "rgba(155, 60, 255, 0.24)",
          "rgba(59, 22, 102, 0.08)",
          "rgba(9, 10, 20, 0)",
        ]}
        start={{ x: 0.1, y: 0.1 }}
        end={{ x: 0.85, y: 0.85 }}
        style={styles.violetWash}
      />

      {/* Upper-right cyan wash */}
      <LinearGradient
        colors={[
          "rgba(38, 232, 255, 0.24)",
          "rgba(18, 110, 156, 0.09)",
          "rgba(9, 10, 20, 0)",
        ]}
        start={{ x: 0.9, y: 0.1 }}
        end={{ x: 0.15, y: 0.85 }}
        style={styles.cyanWash}
      />

      {/* Soft bottom-center depth */}
      <LinearGradient
        colors={["rgba(9, 10, 20, 0)", "rgba(27, 19, 54, 0.62)"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.bottomWash}
      />

      {/* Little cyan tint dot */}
      {/* {showDot && (
        <View
          style={{ top: dotTop - 14, right: dotRight - 14 }}
          className="absolute h-7 w-7 items-center justify-center rounded-full bg-[#26E8FF]/20"
        >
          <View className="h-3.5 w-3.5 items-center justify-center rounded-full bg-[#26E8FF]/40">
            <View className="h-1.5 w-1.5 rounded-full bg-[#8CF9FF]" />
          </View>
        </View>
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  violetWash: {
    position: "absolute",
    top: -110,
    left: -110,
    width: 380,
    height: 380,
    borderRadius: 190,
  },
  cyanWash: {
    position: "absolute",
    top: -95,
    right: -110,
    width: 390,
    height: 390,
    borderRadius: 195,
  },
  bottomWash: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 280,
  },
});
