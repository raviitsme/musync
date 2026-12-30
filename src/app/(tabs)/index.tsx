import { MusyncHeroCard } from "@/components/home/MusyncHeroCard";
import { MusyncHomeHeader } from "@/components/home/MusyncHomeHeader";
import TrendingSyncedGrid from "@/components/home/TrendingSyncGrid";
import { useRouter } from "expo-router";
import { ScrollView, View } from "react-native";
import { MuSyncBackdrop } from "../../components/ui/MusyncBackdrop";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#090A14]">
      <MuSyncBackdrop dotTop={146} dotRight={36} />
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <MusyncHomeHeader
          firstName="Ravi Mohan"
          onSearchPress={() => console.log("Search Pressed!")}
          onBellPress={() => console.log("Bell Pressed!")}
        />

        <MusyncHeroCard
          friendsCount={4}
          onHostPress={() => console.log("Rooms tab pressed!")}
          onJoinPress={() => console.log("Joined a room!")}
        />

        <TrendingSyncedGrid
          onSeeAll={() => router.push("/(tabs)/explore")}
          onSelectSong={(track) => {
            router.push({
              pathname: "/(tabs)/explore",
              params: {
                id: track.id,
                title: track.title,
                artist: track.artist,
              },
            });
          }}
        />
      </ScrollView>
    </View>
  );
}
