import { Tabs } from "expo-router";
import { MuSyncTabBar } from "../../components/navigation/MusyncTabBar";

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <MuSyncTabBar {...(props as any)} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="rooms" options={{ title: "Rooms" }} />
      <Tabs.Screen name="circles" options={{ title: "Circles" }} />
      <Tabs.Screen name="explore" options={{ title: "Discover" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
