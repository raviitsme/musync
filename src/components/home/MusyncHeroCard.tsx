import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
    Easing,
    interpolate,
    interpolateColor,
    type SharedValue,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";
import Svg, {
    Defs,
    Rect,
    Stop,
    LinearGradient as SvgGradient,
} from "react-native-svg";

type SyncHeroCardProps = {
  friendsCount?: number;
  friendAvatars?: string[];
  onHostPress?: () => void;
  onJoinPress?: () => void;
};

const WAVE_BARS = [
  6, 8, 12, 18, 10, 26, 36, 18, 48, 30, 58, 42, 24, 52, 66, 38, 46, 28, 18, 34,
  48, 26, 56, 68, 42, 30, 50, 34, 20, 40, 24, 14, 18, 10, 8, 6,
];

const WAVE_HEIGHT = 74;
const BAR_WIDTH = 3;

function MiniHeaderBars() {
  const bars = [6, 12, 16, 10, 7];
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18">
      <Defs>
        <SvgGradient id="miniBarsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#35F2FF" />
          <Stop offset="50%" stopColor="#A66CFF" />
          <Stop offset="100%" stopColor="#FF48C4" />
        </SvgGradient>
      </Defs>
      {bars.map((h, i) => (
        <Rect
          key={i}
          x={i * 3.6 + 0.5}
          y={(18 - h) / 2}
          width={2.2}
          height={h}
          rx={1.1}
          fill="url(#miniBarsGrad)"
        />
      ))}
    </Svg>
  );
}

function SmoothWaveBar({
  index,
  baseHeight,
  phase,
  drift,
}: {
  index: number;
  baseHeight: number;
  phase: SharedValue<number>;
  drift: SharedValue<number>;
}) {
  const count = WAVE_BARS.length;
  const centerIndex = (count - 1) / 2;
  const distFromCenter = Math.abs(index - centerIndex) / centerIndex;
  const normalizedPos = index / Math.max(count - 1, 1);

  const barStyle = useAnimatedStyle(() => {
    "worklet";
    const wave = Math.sin(phase.value - distFromCenter * 3.6);
    const scaleY = interpolate(wave, [-1, 1], [0.45, 1.16]);

    // Fold and clamp strictly to [0, 1] so the color sweep never hits a seam
    const raw = normalizedPos + drift.value * 0.35;
    const folded = raw > 1 ? 2 - raw : raw;
    const colorPos = Math.max(0, Math.min(1, folded));

    const backgroundColor = interpolateColor(
      colorPos,
      [0, 0.5, 1],
      ["#35F2FF", "#A66CFF", "#FF48C4"],
    );

    return {
      backgroundColor,
      transform: [{ scaleY }],
    };
  });

  return (
    <Animated.View style={[styles.waveBar, { height: baseHeight }, barStyle]} />
  );
}

function CenterWaveform() {
  const phase = useSharedValue(0);
  const drift = useSharedValue(0);

  useEffect(() => {
    phase.value = withRepeat(
      withTiming(Math.PI * 2, {
        duration: 1500,
        easing: Easing.linear,
      }),
      -1,
      false,
    );

    drift.value = withRepeat(
      withTiming(1, {
        duration: 2800,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true,
    );
  }, [phase, drift]);

  return (
    <View style={styles.waveStage}>
      <View style={styles.barsRow}>
        {WAVE_BARS.map((baseHeight, index) => (
          <SmoothWaveBar
            key={index}
            index={index}
            baseHeight={baseHeight}
            phase={phase}
            drift={drift}
          />
        ))}
      </View>
    </View>
  );
}

export function MusyncHeroCard({
  friendsCount = 4,
  friendAvatars = [],
  onHostPress,
  onJoinPress,
}: SyncHeroCardProps) {
  const avatarSlots = Array.from({ length: 4 }, (_, i) => friendAvatars[i]);

  return (
    <View className="px-5">
      <LinearGradient
        colors={[
          "rgba(53, 242, 255, 0.72)",
          "rgba(166, 108, 255, 0.28)",
          "rgba(255, 72, 196, 0.72)",
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardRim}
      >
        <LinearGradient
          colors={[
            "rgba(32, 34, 58, 0.90)",
            "rgba(20, 18, 38, 0.94)",
            "rgba(22, 14, 38, 0.96)",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardInner}
        >
          <View className="flex-row items-center gap-2">
            <MiniHeaderBars />
            <Text className="text-[16px] font-extrabold tracking-wide text-white">
              SYNC &amp; LISTEN LIVE
            </Text>
          </View>
          <Text className="mt-1 text-[13px] text-[#B8B6CC]">
            Start or join a synchronized live listening session
          </Text>

          <View className="my-3 w-full items-center justify-center">
            <CenterWaveform />
          </View>

          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              onPress={onHostPress}
              activeOpacity={0.85}
              className="flex-1"
            >
              <LinearGradient
                colors={["#35F2FF", "#7C7CFF", "#FF48C4"]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.hostButton}
              >
                <Ionicons name="headset-outline" size={18} color="#FFFFFF" />
                <Text className="text-[14px] font-bold text-white">
                  Host Live Room
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onJoinPress}
              activeOpacity={0.85}
              className="flex-1 flex-row items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 py-3"
            >
              <Ionicons name="link-outline" size={18} color="#F2F1FA" />
              <Text className="text-[14px] font-semibold text-[#F2F1FA]">
                Join Room ID
              </Text>
            </TouchableOpacity>
          </View>

          <View className="mt-3.5 flex-row items-center gap-2.5">
            <View className="flex-row items-center">
              {avatarSlots.map((uri, index) => (
                <View
                  key={index}
                  style={index > 0 ? { marginLeft: -8 } : undefined}
                  className="h-6 w-6 items-center justify-center overflow-hidden rounded-full border border-[#141226] bg-[#262242]"
                >
                  {uri ? (
                    <Image
                      source={{ uri }}
                      className="h-full w-full"
                      resizeMode="cover"
                    />
                  ) : (
                    <Ionicons name="person" size={12} color="#CFCDE0" />
                  )}
                </View>
              ))}
            </View>
            <Text className="text-[12px] font-medium text-[#CFCDE0]">
              {friendsCount} friends listening live
            </Text>
          </View>
        </LinearGradient>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  waveStage: {
    alignSelf: "stretch",
    width: "100%",
    height: WAVE_HEIGHT,
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  barsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    height: WAVE_HEIGHT,
    paddingHorizontal: 4,
  },
  waveBar: {
    width: BAR_WIDTH,
    borderRadius: BAR_WIDTH / 2,
  },
  cardRim: {
    borderRadius: 24,
    padding: 1.25,
    shadowColor: "#35F2FF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 18,
    elevation: 10,
  },
  cardInner: {
    borderRadius: 22.8,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 16,
    overflow: "hidden",
  },
  hostButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 999,
    paddingVertical: 12,
  },
});
