import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { getSavedUser, getToken } from "../../services/authStorage";

export default function IndexGate() {
  useEffect(() => {
    let activeUser = true;

    Promise.all([getToken(), getSavedUser()]).then(([token, user]) => {
      if (!activeUser) return;

      if (token && user) {
        router.replace("/(tabs)");
      } else {
        router.replace("/get-started");
      }
    });

    return () => {
      activeUser = false;
    };
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <ActivityIndicator size="large" color="#58289B" />
    </View>
  );
}
