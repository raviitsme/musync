import { MusyncLogo } from "@/components/MusyncLogo";
import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import Svg, {
    Defs,
    Path,
    Rect,
    Stop,
    LinearGradient as SvgGradient,
} from "react-native-svg";

export type AuthMode = "login" | "register";

interface AuthWaveBannerProps {
  mode: AuthMode;
  onBack: () => void;
}

export function AuthWaveBanner({ mode, onBack }: AuthWaveBannerProps) {
  const isRegister = mode === "register";
  const bannerHeight = isRegister ? 210 : 238;

  return (
    <View
      style={{ height: bannerHeight }}
      className="w-full bg-[#180B30] relative overflow-hidden"
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 375 238"
        preserveAspectRatio="none"
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      >
        <Defs>
          <SvgGradient
            id="authBgGrad"
            x1="0"
            y1="0"
            x2="375"
            y2="238"
            gradientUnits="userSpaceOnUse"
          >
            <Stop offset="0" stopColor="#0D061F" />
            <Stop offset="0.55" stopColor="#180B30" />
            <Stop offset="1" stopColor="#2C1254" />
          </SvgGradient>

          <SvgGradient
            id="authRibbonGrad"
            x1="0"
            y1="175"
            x2="375"
            y2="165"
            gradientUnits="userSpaceOnUse"
          >
            <Stop offset="0" stopColor="#00F0FF" />
            <Stop offset="0.5" stopColor="#4F46E5" />
            <Stop offset="1" stopColor="#58289B" />
          </SvgGradient>
        </Defs>

        <Rect x="0" y="0" width="375" height="238" fill="url(#authBgGrad)" />

        <Path
          d="M-15 112 Q55 58 115 112 T245 112 T390 112"
          stroke="#00F0FF"
          strokeOpacity="0.18"
          strokeWidth="2"
          fill="none"
        />
        <Path
          d="M-15 118 Q65 162 130 108 T265 118 T390 104"
          stroke="#8B5CF6"
          strokeOpacity="0.22"
          strokeWidth="1.75"
          fill="none"
        />

        <Path
          d="M0 192 C95 148, 235 224, 375 170 L375 238 L0 238 Z"
          fill="url(#authRibbonGrad)"
        />

        <Path
          d="M0 206 C98 156, 238 230, 375 182 L375 238 L0 238 Z"
          fill="#FFFFFF"
        />
      </Svg>

      <View className="px-6 pt-12">
        <TouchableOpacity
          onPress={onBack}
          activeOpacity={0.85}
          className="w-9 h-9 rounded-full bg-white items-center justify-center"
        >
          <Ionicons name="chevron-back" size={19} color="#180B30" />
        </TouchableOpacity>
      </View>

      {isRegister ? (
        <View className="items-center justify-center mt-1 px-6">
          <Text className="text-white text-[30px] font-bold tracking-tight">
            Register
          </Text>
          <Text className="text-[#CFC8E6] text-xs mt-1">
            Create your new account
          </Text>
        </View>
      ) : (
        <View className="items-center justify-center mt-2">
          <MusyncLogo size={80} />
        </View>
      )}
    </View>
  );
}
