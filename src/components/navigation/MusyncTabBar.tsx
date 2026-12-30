import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { LinearGradient } from "expo-linear-gradient";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";
import {
  type EdgeInsets,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Svg, {
  Circle,
  Defs,
  Line,
  Path,
  Polygon,
  Stop,
  LinearGradient as SvgGradient,
} from "react-native-svg";

type TabMeta = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

type TabEmitterEvent = {
  defaultPrevented?: boolean;
};

type MuSyncTabBarProps = Partial<BottomTabBarProps> & {
  state: BottomTabBarProps["state"];
  descriptors?: BottomTabBarProps["descriptors"];
  insets?: EdgeInsets;
  emitter?: {
    emit: (options: {
      type: "tabPress";
      target: string;
      canPreventDefault?: boolean;
    }) => TabEmitterEvent;
  };
  navigateToTab?: (routeKey: string) => void;
};

const TAB_META: Record<string, TabMeta> = {
  index: { label: "Home", icon: "home-outline" },
  rooms: { label: "Rooms", icon: "musical-notes-outline" },
  circles: { label: "Circles", icon: "git-network-outline" },
  explore: { label: "Discover", icon: "compass-outline" },
  profile: { label: "Profile", icon: "person-outline" },
};

const hasNativeBlur =
  Boolean(
    UIManager.getViewManagerConfig?.(
      "ViewManagerAdapter_ExpoBlur_ExpoBlurView",
    ),
  ) || Boolean(UIManager.getViewManagerConfig?.("ExpoBlurView"));

function GlassBackdrop() {
  if (hasNativeBlur) {
    // Lazy-require so Android doesn't bind the missing ViewManager at module load
    const { BlurView } = require("expo-blur") as typeof import("expo-blur");
    return (
      <BlurView intensity={42} tint="dark" style={StyleSheet.absoluteFill} />
    );
  }
  return null;
}

function GradientIcon({
  routeName,
  size = 21,
}: {
  routeName: string;
  size?: number;
}) {
  const gradId = `musyncGrad-${routeName}`;
  const strokeProps = {
    stroke: `url(#${gradId})`,
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Defs>
        <SvgGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#38F9FF" />
          <Stop offset="55%" stopColor="#9D6BFF" />
          <Stop offset="100%" stopColor="#FF3EB5" />
        </SvgGradient>
      </Defs>

      {routeName === "index" && (
        <Path
          d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z"
          {...strokeProps}
        />
      )}

      {routeName === "rooms" && (
        <>
          <Path d="M9 18V6l11-2v12" {...strokeProps} />
          <Circle cx="6.5" cy="18" r="2.5" {...strokeProps} />
          <Circle cx="17.5" cy="16" r="2.5" {...strokeProps} />
        </>
      )}

      {routeName === "circles" && (
        <>
          <Circle cx="12" cy="5.5" r="2.5" {...strokeProps} />
          <Circle cx="6" cy="17.5" r="2.5" {...strokeProps} />
          <Circle cx="18" cy="17.5" r="2.5" {...strokeProps} />
          <Line x1="10.4" y1="7.5" x2="7.5" y2="15.2" {...strokeProps} />
          <Line x1="13.6" y1="7.5" x2="16.5" y2="15.2" {...strokeProps} />
          <Line x1="8.5" y1="17.5" x2="15.5" y2="17.5" {...strokeProps} />
        </>
      )}

      {routeName === "explore" && (
        <>
          <Circle cx="12" cy="12" r="9" {...strokeProps} />
          <Polygon
            points="15.8,8.2 13.7,13.7 8.2,15.8 10.3,10.3"
            {...strokeProps}
          />
        </>
      )}

      {routeName === "profile" && (
        <>
          <Circle cx="12" cy="8" r="4" {...strokeProps} />
          <Path d="M4.5 20a7.5 7.5 0 0 1 15 0" {...strokeProps} />
        </>
      )}
    </Svg>
  );
}

export function MuSyncTabBar({
  state,
  navigation,
  emitter,
  navigateToTab,
  insets: propInsets,
}: MuSyncTabBarProps) {
  const safeInsets = useSafeAreaInsets();
  const insets = propInsets ?? safeInsets;

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { bottom: Math.max(insets.bottom, 16) }]}
    >
      <LinearGradient
        colors={[
          "rgba(255, 62, 181, 0.55)",
          "rgba(255, 255, 255, 0.18)",
          "rgba(56, 249, 255, 0.55)",
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBorder}
      >
        <View style={styles.pillInner}>
          <GlassBackdrop />
          <LinearGradient
            colors={[
              "rgba(255, 255, 255, 0.14)",
              "rgba(24, 11, 48, 0.72)",
              "rgba(14, 18, 38, 0.90)",
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.tabRow}>
            {state.routes.map((route, index) => {
              const isFocused = state.index === index;
              const meta = TAB_META[route.name] ?? {
                label: route.name,
                icon: "ellipse-outline",
              };

              const onPress = () => {
                const event = emitter
                  ? emitter.emit({
                      type: "tabPress",
                      target: route.key,
                      canPreventDefault: true,
                    })
                  : navigation?.emit({
                      type: "tabPress",
                      target: route.key,
                      canPreventDefault: true,
                    });

                if (!isFocused && !event?.defaultPrevented) {
                  if (navigateToTab) {
                    navigateToTab(route.key);
                  } else {
                    navigation?.navigate(route.name);
                  }
                }
              };

              return (
                <TouchableOpacity
                  key={route.key}
                  onPress={onPress}
                  activeOpacity={0.85}
                  style={styles.tabButton}
                >
                  <View
                    style={[
                      styles.iconWrap,
                      isFocused && styles.activeIconPill,
                    ]}
                  >
                    {isFocused ? (
                      <GradientIcon routeName={route.name} size={21} />
                    ) : (
                      <Ionicons name={meta.icon} size={21} color="#B8C0D4" />
                    )}
                  </View>

                  <Text
                    style={[
                      styles.label,
                      isFocused ? styles.activeLabel : styles.inactiveLabel,
                    ]}
                    numberOfLines={1}
                  >
                    {meta.label}
                  </Text>

                  {isFocused && <View style={styles.activeDot} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 16,
    right: 16,
    alignItems: "center",
  },
  gradientBorder: {
    width: "100%",
    borderRadius: 999,
    padding: 1.25,
    shadowColor: "#38F9FF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 14,
  },
  pillInner: {
    borderRadius: 999,
    overflow: "hidden",
    backgroundColor: "rgba(22, 16, 40, 0.88)",
  },
  tabRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 68,
    paddingHorizontal: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    position: "relative",
  },
  iconWrap: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  activeIconPill: {
    backgroundColor: "rgba(255, 255, 255, 0.14)",
    borderRadius: 12,
  },
  label: {
    fontSize: 11,
    marginTop: 3,
    letterSpacing: 0.2,
  },
  activeLabel: {
    color: "#38F9FF",
    fontWeight: "600",
  },
  inactiveLabel: {
    color: "#B8C0D4",
    fontWeight: "400",
  },
  activeDot: {
    position: "absolute",
    bottom: 2,
    width: 6,
    height: 6,
    borderRadius: 10,
    backgroundColor: "#38F9FF",
    shadowColor: "#38F9FF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 6,
  },
});
