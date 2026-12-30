import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "musync_auth_token";
const USER_KEY = "musync_auth_user";

export interface AuthUser {
    id: number | string;
    full_name: string;
    username: string;
    email: string;
    created_at?: string;
}

export async function saveSession(token : string, user : AuthUser) {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
}

export async function getToken() : Promise<string | null> {
    return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function getSavedUser() : Promise<AuthUser | null> {
    const raw = await AsyncStorage.getItem(USER_KEY);
    if(!raw) {
        return null;
    }

    try {
        return JSON.parse(raw) as AuthUser;
    } catch {
        return null;
    }
}


export async function clearSession() {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    await AsyncStorage.removeItem(USER_KEY);
}