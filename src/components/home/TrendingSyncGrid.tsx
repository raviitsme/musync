import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const HORIZONTAL_PADDING = 16;
const GAP = 10;

export interface TrendingTrack {
  id: string;
  title: string;
  artist: string;
  artworkUrl: string;
  durationSec?: number;
  isLive?: boolean;
  roomCount?: number;
  listeners?: string;
}

export type MusyncGridTrack = TrendingTrack;

interface TrendingSyncedGridProps {
  songs?: TrendingTrack[];
  onSelectSong?: (track: TrendingTrack) => void;
  onSeeAll?: () => void;
}

export const DEMO_TRENDING_SONGS = [
  {
    id: "demo-1",
    title: "Midnight City",
    artist: "M83",
    artworkUrl: "https://picsum.photos/seed/musync-1/544/544",
    durationSec: 243,
    isLive: true,
  },
  {
    id: "demo-2",
    title: "After Hours",
    artist: "The Weeknd",
    artworkUrl: "https://picsum.photos/seed/musync-2/544/544",
    durationSec: 361,
    isLive: false,
  },
  {
    id: "demo-3",
    title: "Sweater Weather",
    artist: "The Neighbourhood",
    artworkUrl: "https://picsum.photos/seed/musync-3/544/544",
    durationSec: 240,
    isLive: false,
  },
  {
    id: "demo-4",
    title: "Levitating",
    artist: "Dua Lipa",
    artworkUrl: "https://picsum.photos/seed/musync-4/544/544",
    durationSec: 203,
    roomCount: 2,
  },
  {
    id: "demo-5",
    title: "Blinding Lights",
    artist: "The Weeknd",
    artworkUrl: "https://picsum.photos/seed/musync-5/544/544",
    durationSec: 200,
    isLive: true,
  },
  {
    id: "demo-6",
    title: "Starboy",
    artist: "Daft Punk",
    artworkUrl: "https://picsum.photos/seed/musync-6/544/544",
    durationSec: 230,
    isLive: false,
  },
  {
    id: "demo-7",
    title: "Nightcall",
    artist: "Kavinsky",
    artworkUrl: "https://picsum.photos/seed/musync-7/544/544",
    durationSec: 258,
    isLive: true,
  },
  {
    id: "demo-8",
    title: "Starlight",
    artist: "Muse",
    artworkUrl: "https://picsum.photos/seed/musync-8/544/544",
    durationSec: 240,
    listeners: "4k",
  },
  {
    id: "demo-9",
    title: "Electric Feel",
    artist: "MGMT",
    artworkUrl: "https://picsum.photos/seed/musync-9/544/544",
    durationSec: 229,
    listeners: "2k",
  },
];

const WAVE_BARS = [
  { h: 6, color: "#35F2FF" },
  { h: 12, color: "#5CD6FF" },
  { h: 8, color: "#9B8CFF" },
  { h: 14, color: "#D45FE0" },
  { h: 7, color: "#FF48C4" },
];

function WaveformBadge() {
  return (
    <View className="flex-row items-center gap-[1.5px] pb-[1px]">
      {WAVE_BARS.map((bar, i) => (
        <View
          key={i}
          className="w-[2px] rounded-full"
          style={{ height: bar.h, backgroundColor: bar.color }}
        />
      ))}
    </View>
  );
}

function StatusBadge({ item } : { item : TrendingTrack }) {
  if (item.listeners) {
    return (
      <View className="flex-row items-center gap-[3px] rounded-full bg-[#121C1E]/90 px-[5px] py-[2px] border border-[#35F2A5]/25">
        <View className="h-[5px] w-[5px] rounded-full bg-[#35F2A5]" />
        <Text className="text-[9px] font-bold text-white">{item.listeners}</Text>
      </View>
    );
  }

  if (item.roomCount) {
    return (
      <View className="flex-row items-center gap-[3px] rounded-full bg-[#141826]/85 px-[5px] py-[2px] border border-white/15">
        <Ionicons name="people" size={10} color="#FFFFFF" />
        <Text className="text-[9px] font-bold text-white">{item.roomCount}</Text>
      </View>
    );
  }

  if (item.isLive) {
    return <WaveformBadge />;
  }

  return null;
}

export default function TrendingSyncedGrid({
  songs = DEMO_TRENDING_SONGS,
  onSelectSong,
  onSeeAll,
} : TrendingSyncedGridProps) {
  const { width } = useWindowDimensions();
  const cardSize = (width - HORIZONTAL_PADDING * 2 - GAP * 2) / 3;
  const gridItems = (songs?.length ? songs : DEMO_TRENDING_SONGS).slice(0, 9);

  return (
    <View className="my-3.5 px-4">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-[18px] font-bold tracking-tight text-white">
          Trending Synced Songs
        </Text>
        <TouchableOpacity
          onPress={onSeeAll}
          activeOpacity={0.7}
          className="flex-row items-center gap-0.5"
        >
          <Text className="text-[13px] font-semibold text-[#35F2FF]">
            See All
          </Text>
          <Ionicons name="chevron-forward" size={14} color="#35F2FF" />
        </TouchableOpacity>
      </View>

      <View className="flex-row flex-wrap" style={{ gap: GAP }}>
        {gridItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.82}
            onPress={() => onSelectSong?.(item)}
            className="overflow-hidden rounded-[14px] border border-white/[0.08] bg-[#141726]"
            style={{ width: cardSize, height: cardSize }}
          >
            <Image
              source={{ uri: item.artworkUrl }}
              className="h-full w-full"
              resizeMode="cover"
            />

            <LinearGradient
              colors={[
                "transparent",
                "rgba(10, 12, 22, 0.45)",
                "rgba(10, 12, 22, 0.92)",
              ]}
              locations={[0.35, 0.68, 1]}
              className="absolute inset-0"
            />

            <View className="absolute bottom-[7px] left-2 right-[7px] flex-row items-end justify-between gap-1">
              <View className="flex-1">
                <Text
                  className="text-[11.5px] font-bold leading-[14px] text-white"
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
                <Text
                  className="mt-[1px] text-[9.5px] font-medium text-white/70"
                  numberOfLines={1}
                >
                  {item.artist}
                </Text>
              </View>
              <StatusBadge item={item} />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}