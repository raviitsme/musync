import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, {
  Defs,
  G,
  Path,
  RadialGradient,
  Rect,
  Stop,
  LinearGradient as SvgGradient,
} from "react-native-svg";

const AnimatedSvgGroup = Animated.createAnimatedComponent(G);

// Dual-strand sine wave paths centered around y = 110
const CYAN_WAVE_PATH =
  "M -20 110 C 35 45, 85 45, 130 110 C 175 175, 225 175, 275 82 C 315 15, 355 110, 415 110";
const VIOLET_WAVE_PATH =
  "M -20 110 C 35 165, 95 165, 145 110 C 195 55, 245 155, 295 128 C 335 105, 365 110, 415 110";

const AUTO_CYCLE_MS = 3200;

const SLIDES = [
  {
    tab: "Real-Time Sync",
    title: "Your music, perfectly in sync.",
    subtitle:
      "Listen in real-time with friends. Share playlists, sync audio, and vibe together wherever you are.",
  },
  {
    tab: "Shared Queues",
    title: "Queue tracks together live.",
    subtitle:
      "Everyone in the room can drop songs into the lineup and keep the session moving without friction.",
  },
  {
    tab: "Zero Lag",
    title: "Built for tight timing.",
    subtitle:
      "Clock-synced playback keeps beats aligned across devices so friends hear the drop together.",
  },
];

function AnimatedSyncWaves() {
  const cyanScaleY = useRef(new Animated.Value(0.82)).current;
  const cyanShiftY = useRef(new Animated.Value(-4)).current;

  const violetScaleY = useRef(new Animated.Value(1.15)).current;
  const violetShiftY = useRef(new Animated.Value(4)).current;

  useEffect(() => {
    const cyanLoop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(cyanScaleY, {
            toValue: 1.25,
            duration: 1500,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(cyanShiftY, {
            toValue: 5,
            duration: 1500,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(cyanScaleY, {
            toValue: 0.78,
            duration: 1500,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(cyanShiftY, {
            toValue: -5,
            duration: 1500,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      ]),
    );

    const violetLoop = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(violetScaleY, {
            toValue: 0.75,
            duration: 1650,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(violetShiftY, {
            toValue: -5,
            duration: 1650,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(violetScaleY, {
            toValue: 1.22,
            duration: 1650,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(violetShiftY, {
            toValue: 5,
            duration: 1650,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      ]),
    );

    cyanLoop.start();
    violetLoop.start();

    return () => {
      cyanLoop.stop();
      violetLoop.stop();
    };
  }, [cyanScaleY, cyanShiftY, violetScaleY, violetShiftY]);

  return (
    <View className="w-full h-52 items-center justify-center relative">
      {/* Violet wave layer */}
      <Animated.View
        pointerEvents="none"
        style={{
          position: "absolute",
          width: "100%",
          height: 220,
          transform: [{ translateY: violetShiftY }, { scaleY: violetScaleY }],
        }}
      >
        <Svg width="100%" height="220" viewBox="0 0 390 220">
          <Defs>
            <SvgGradient
              id="violetStrand"
              x1="0"
              y1="0"
              x2="390"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <Stop offset="0" stopColor="#58289B" stopOpacity="0.35" />
              <Stop offset="0.4" stopColor="#8B5CF6" stopOpacity="0.95" />
              <Stop offset="0.8" stopColor="#58289B" stopOpacity="1" />
              <Stop offset="1" stopColor="#7C3AED" stopOpacity="0.35" />
            </SvgGradient>
          </Defs>
          <Path
            d={VIOLET_WAVE_PATH}
            stroke="url(#violetStrand)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
      </Animated.View>

      {/* Cyan wave layer */}
      <Animated.View
        pointerEvents="none"
        style={{
          position: "absolute",
          width: "100%",
          height: 220,
          transform: [{ translateY: cyanShiftY }, { scaleY: cyanScaleY }],
        }}
      >
        <Svg width="100%" height="220" viewBox="0 0 390 220">
          <Defs>
            <SvgGradient
              id="cyanStrand"
              x1="0"
              y1="0"
              x2="390"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <Stop offset="0" stopColor="#00F0FF" stopOpacity="0.35" />
              <Stop offset="0.35" stopColor="#00F0FF" stopOpacity="1" />
              <Stop offset="0.7" stopColor="#38BDF8" stopOpacity="1" />
              <Stop offset="1" stopColor="#00F0FF" stopOpacity="0.35" />
            </SvgGradient>
          </Defs>
          <Path
            d={CYAN_WAVE_PATH}
            stroke="url(#cyanStrand)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
      </Animated.View>
    </View>
  );
}
export default function GetStartedScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  const currentSlide = SLIDES[activeIndex];

  useEffect(() => {
    if (manualLock) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_CYCLE_MS);

    return () => clearInterval(timer);
  }, [manualLock]);

  const handleSelectSlide = (ind: number) => {
    setActiveIndex(ind);
    setManualLock(true);
  };

  return (
    <View className="flex-1 bg-[#180B30]">
      {/* Subtle Ambient Radial Glow */}
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 390 844"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0 }}
      >
        <Defs>
          <RadialGradient id="centerAura" cx="50%" cy="46%" r="55%">
            <Stop offset="0" stopColor="#58289B" stopOpacity="0.28" />
            <Stop offset="0.6" stopColor="#180B30" stopOpacity="0.12" />
            <Stop offset="1" stopColor="#0D061F" stopOpacity="0.95" />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="390" height="844" fill="url(#centerAura)" />
      </Svg>

      <View className="flex-1 justify-between px-6 pt-14 pb-9">
        {/* Top Brand Header */}
        <View className="items-center mt-2">
          <Image
            source={require("@/assets/images/musync-logo.png")}
            resizeMode="contain"
            className="w-28 h-20"
          />
          <Text className="text-white text-[34px] font-bold tracking-tight mt-2">
            Musync
          </Text>
          <Text className="text-[#9E97B8] text-xs mt-1">
            Share your sound, groove your surround
          </Text>
        </View>

        {/* Middle Animated Dual Waves */}
        <AnimatedSyncWaves />

        {/* Bottom Copy, Dots, Gradient CTA & Login Link */}
        <View className="items-center">
          <Text className="text-white text-[22px] font-bold tracking-tight text-center mb-2.5">
            {currentSlide.title}
          </Text>

          <Text className="text-[#9E97B8] text-xs text-center leading-5 px-4 mb-5">
            {currentSlide.subtitle}
          </Text>

          {/* Horizontal Text Indicators (replaces the 3 dots) */}
          <View className="flex-row items-center justify-center gap-5 mb-7">
            {SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <TouchableOpacity
                  key={slide.tab}
                  onPress={() => handleSelectSlide(index)}
                  activeOpacity={0.75}
                  className="items-center pb-1.5"
                >
                  <Text
                    className={`text-xs font-semibold ${
                      isActive ? "text-[#00F0FF]" : "text-[#8E88A6]"
                    }`}
                  >
                    {slide.tab}
                  </Text>
                  <View
                    className={`h-0.5 rounded-full mt-1 ${
                      isActive ? "w-full bg-[#00F0FF]" : "w-0 bg-transparent"
                    }`}
                  />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Gradient Get Started Button -> /auth */}
          <TouchableOpacity
            onPress={() =>
              router.push({ pathname: "/auth", params: { mode: "register" } })
            }
            activeOpacity={0.88}
            className="w-full rounded-full overflow-hidden shadow-lg"
          >
            <LinearGradient
              colors={["#58289B", "#3B66F5", "#00F0FF"]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              className="py-4 px-6"
            >
              <View className="flex flex-row justify-center items-center">
                <Text className="text-white font-bold p-5 text-[15px] mr-2">
                  Get Started
                </Text>
                <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Already have an account? Log In */}
          <View className="flex-row items-center justify-center mt-5">
            <Text className="text-[#8E88A6] text-xs">
              Already have an account?{" "}
            </Text>
            <TouchableOpacity
              onPress={() =>
                router.push({ pathname: "/auth", params: { mode: "login" } })
              }
            >
              <Text className="text-[#00F0FF] font-semibold text-xs underline">
                Log In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
