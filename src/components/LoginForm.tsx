import { Ionicons } from "@expo/vector-icons";
import { type ComponentRef, type RefObject } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export type AuthFieldKey =
  | "identifier"
  | "loginPassword"
  | "fullName"
  | "username"
  | "email"
  | "registerPassword"
  | "confirmPassword";

interface LoginFormProps {
  identifier: string;
  onChangeIdentifier: (value: string) => void;
  password: string;
  onChangePassword: (value: string) => void;
  rememberMe: boolean;
  onToggleRememberMe: () => void;
  showPassword: boolean;
  onToggleShowPassword: () => void;
  onForgotPassword: () => void;
  onFocusField: (key: AuthFieldKey) => void;
  fieldRefs: RefObject<
    Partial<Record<AuthFieldKey, ComponentRef<typeof View> | null>>
  >;
}

export function LoginForm({
  identifier,
  onChangeIdentifier,
  password,
  onChangePassword,
  rememberMe,
  onToggleRememberMe,
  showPassword,
  onToggleShowPassword,
  onForgotPassword,
  onFocusField,
  fieldRefs,
}: LoginFormProps) {
  return (
    <View>
      <View className="items-center mb-7">
        <Text className="text-[#180B30] text-[28px] font-bold tracking-tight">
          Welcome back
        </Text>
        <Text className="text-[#7E7896] text-xs mt-1">
          Login to your account
        </Text>
      </View>

      <View
        ref={(el) => {
          fieldRefs.current.identifier = el;
        }}
        className="bg-[#F0EDF6] rounded-full px-5 h-12 justify-center mb-3.5"
      >
        <TextInput
          value={identifier}
          onChangeText={onChangeIdentifier}
          onFocus={() => onFocusField("identifier")}
          placeholder="Email / Username"
          placeholderTextColor="#7E7896"
          autoCapitalize="none"
          autoCorrect={false}
          className="text-[#180B30] text-[13px]"
        />
      </View>

      <View
        ref={(el) => {
          fieldRefs.current.loginPassword = el;
        }}
        className="bg-[#F0EDF6] rounded-full pl-5 pr-3.5 h-12 flex-row items-center justify-between mb-3"
      >
        <TextInput
          value={password}
          onChangeText={onChangePassword}
          onFocus={() => onFocusField("loginPassword")}
          placeholder="Password"
          placeholderTextColor="#7E7896"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          className="flex-1 text-[#180B30] text-[13px] mr-2"
        />
        <TouchableOpacity onPress={onToggleShowPassword} hitSlop={8}>
          <Ionicons
            name={showPassword ? "eye-outline" : "eye-off-outline"}
            size={18}
            color="#58289B"
          />
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center justify-between px-1 mb-6">
        <TouchableOpacity
          onPress={onToggleRememberMe}
          className="flex-row items-center"
        >
          <View
            className={`w-3.5 h-3.5 rounded-[3px] items-center justify-center mr-2 ${
              rememberMe ? "bg-[#58289B]" : "bg-[#DFDAE9]"
            }`}
          >
            {rememberMe && (
              <Ionicons name="checkmark" size={12} color="#FFFFFF" />
            )}
          </View>
          <Text className="text-[#7E7896] text-[11px]">Remember me</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onForgotPassword}>
          <Text className="text-[#58289B] font-semibold text-[11px]">
            Forgot password?
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
