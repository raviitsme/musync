import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Text, View } from "react-native";

export function BootSplash() {
  const [visible, setVisible] = useState(true);
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;
  const overlayOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      // 1. Entrance: fade in + subtle scale up
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
      // 2. Brief hold so the logo reads clearly
      Animated.delay(450),
      // 3. Exit: fade out overlay
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 350,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) setVisible(false);
    });
  }, [opacity, scale, overlayOpacity]);

  if (!visible) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={{ opacity: overlayOpacity }}
      className="absolute inset-0 z-50 bg-slate-950 items-center justify-center"
    >
      <Animated.View
        style={{ opacity, transform: [{ scale }] }}
        className="items-center"
      >
        <View className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 items-center justify-center mb-4">
          <Text className="text-emerald-400 text-2xl font-bold">♪</Text>
        </View>
        <Text className="text-slate-50 text-3xl font-bold tracking-tight">
          MuSync
        </Text>
        <Text className="text-slate-400 text-xs uppercase tracking-widest mt-1">
          Synced Sessions
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
