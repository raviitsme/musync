import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, {
  Defs,
  Path,
  Stop,
  LinearGradient as SvgGradient,
  Text as SvgText,
} from "react-native-svg";

type MusyncHomeHeaderProps = {
  firstName?: string;
  avatarUrl?: string;
  unreadNotifications?: boolean;
  onSearchPress?: () => void;
  onBellPress?: () => void;
};

export function MusyncHomeHeader({
  firstName = "Alex",
  unreadNotifications = true,
  onSearchPress,
  onBellPress,
}: MusyncHomeHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{ paddingTop: Math.max(insets.top, 12) + 8 }}
      className="relative overflow-visible px-5 pb-4"
    >
      {/* Ambient glowing waveform behind greeting & wordmark */}
      <View pointerEvents="none" style={styles.waveWrap}>
        <Svg width="100%" height="100%" viewBox="0 0 280 96" fill="none">
          <Defs>
            <SvgGradient id="headerWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor="#FF48C4" stopOpacity="0.1" />
              <Stop offset="28%" stopColor="#FF48C4" stopOpacity="0.9" />
              <Stop offset="58%" stopColor="#9D6BFF" stopOpacity="0.75" />
              <Stop offset="88%" stopColor="#35F2FF" stopOpacity="0.7" />
              <Stop offset="100%" stopColor="#35F2FF" stopOpacity="0.05" />
            </SvgGradient>
            <SvgGradient id="headerWaveSoft" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor="#FF48C4" stopOpacity="0.05" />
              <Stop offset="40%" stopColor="#B84DFF" stopOpacity="0.4" />
              <Stop offset="85%" stopColor="#35F2FF" stopOpacity="0.3" />
              <Stop offset="100%" stopColor="#35F2FF" stopOpacity="0" />
            </SvgGradient>
          </Defs>

          {/* Soft glow stroke */}
          <Path
            d="M0 44 C38 44, 52 12, 78 14 C106 16, 114 78, 146 74 C174 70, 188 30, 224 44 C248 54, 264 56, 280 56"
            stroke="url(#headerWaveSoft)"
            strokeWidth={7}
            strokeLinecap="round"
          />
          {/* Main crisp wave */}
          <Path
            d="M0 44 C38 44, 52 12, 78 14 C106 16, 114 78, 146 74 C174 70, 188 30, 224 44 C248 54, 264 56, 280 56"
            stroke="url(#headerWaveGrad)"
            strokeWidth={2}
            strokeLinecap="round"
          />
          {/* Secondary faint harmonic line */}
          <Path
            d="M0 52 C42 50, 62 28, 92 34 C122 40, 134 68, 166 60 C196 52, 214 38, 250 48 C264 52, 272 54, 280 54"
            stroke="url(#headerWaveSoft)"
            strokeWidth={1.4}
            strokeLinecap="round"
          />
        </Svg>
      </View>

      {/* Main header row */}
      <View className="flex-row items-center justify-between">
        {/* Left: Greeting + SVG gradient wordmark */}
        <View className="flex-1 pr-2">
          <Text className="text-[15px] font-medium text-[#E4E2F2]">
            Hey {firstName}!
          </Text>

          <View className="mt-0.5 h-[36px] w-[148px] justify-center">
            <Svg width={148} height={36} viewBox="0 0 148 36">
              <Defs>
                <SvgGradient
                  id="musyncWordGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <Stop offset="0%" stopColor="#35F2FF" />
                  <Stop offset="48%" stopColor="#A66CFF" />
                  <Stop offset="100%" stopColor="#FF48C4" />
                </SvgGradient>
              </Defs>
              <SvgText
                fill="url(#musyncWordGrad)"
                fontSize={31}
                fontWeight="800"
                letterSpacing={-0.6}
                x="0"
                y="27"
              >
                MUSYNC
              </SvgText>
            </Svg>
          </View>
        </View>

        {/* Right: Avatar + Notification bell */}
        <View className="flex-row items-center gap-3.5">
          {/* Avatar with cyan/pink gradient ring + green dot */}
          <TouchableOpacity
            onPress={onSearchPress}
            activeOpacity={0.85}
            accessibilityLabel="Search"
          >
            <LinearGradient
              colors={["#35F2FF", "#A66CFF", "#FF48C4"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.searchRing}
            >
              <View className="h-[35px] w-[35px] items-center justify-center rounded-full bg-[#1B1730]">
                <Ionicons name="search" size={21} color="#F7F6FF" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Notification bell with cyan unread dot */}
          <TouchableOpacity
            onPress={onBellPress}
            activeOpacity={0.8}
            className="relative h-10 w-10 items-center justify-center rounded-full"
          >
            <Ionicons name="notifications-outline" size={25} color="#F5F4FC" />
            {unreadNotifications && (
              <View className="absolute right-2 top-1.5 h-2.5 w-2.5 rounded-full bg-[#35F2FF]" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  waveWrap: {
    position: "absolute",
    top: 34,
    left: -6,
    width: 280,
    height: 96,
    opacity: 0.5,
  },
  searchRing: {
    width: 38,
    height: 38,
    borderRadius: 24,
    padding: 2,
    alignItems: "center",
    justifyContent: "center",
  },
});
