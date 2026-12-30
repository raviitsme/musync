import Constants from "expo-constants";

function getApiUrl() {
    if(process.env.EXPO_PUBLIC_API_URL) {
        return process.env.EXPO_PUBLIC_API_URL.replace(/\/$/, "");
    }

    const hostUri = Constants.expoConfig?.hostUri;
    const host = hostUri?.split(":")[0];

    if(host) {
        return `http://${host}:5000/api`;
    }

    return `http://localhost:5000`;
}

export const API_URL = getApiUrl();
