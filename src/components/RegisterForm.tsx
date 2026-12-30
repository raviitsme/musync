import { type AuthFieldKey } from "@/components/LoginForm";
import { Ionicons } from "@expo/vector-icons";
import { type ComponentRef, type RefObject } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

interface RegisterFormProps {
  fullName: string;
  onChangeFullName: (value: string) => void;
  username: string;
  onChangeUsername: (value: string) => void;
  email: string;
  onChangeEmail: (value: string) => void;
  password: string;
  onChangePassword: (value: string) => void;
  confirmPassword: string;
  onChangeConfirmPassword: (value: string) => void;
  showPassword: boolean;
  onToggleShowPassword: () => void;
  showConfirmPassword: boolean;
  onToggleShowConfirmPassword: () => void;
  onFocusField: (key: AuthFieldKey) => void;
  fieldRefs: RefObject<
    Partial<Record<AuthFieldKey, ComponentRef<typeof View> | null>>
  >;
}

export function RegisterForm({
  fullName,
  onChangeFullName,
  username,
  onChangeUsername,
  email,
  onChangeEmail,
  password,
  onChangePassword,
  confirmPassword,
  onChangeConfirmPassword,
  showPassword,
  onToggleShowPassword,
  showConfirmPassword,
  onToggleShowConfirmPassword,
  onFocusField,
  fieldRefs,
}: RegisterFormProps) {
  return (
    <View className="mt-1">
      <View
        ref={(el) => {
          fieldRefs.current.fullName = el;
        }}
        className="bg-[#F0EDF6] rounded-full px-5 h-12 justify-center mb-3"
      >
        <TextInput
          value={fullName}
          onChangeText={onChangeFullName}
          onFocus={() => onFocusField("fullName")}
          placeholder="Full Name"
          placeholderTextColor="#7E7896"
          autoCapitalize="words"
          className="text-[#180B30] text-[13px]"
        />
      </View>

      <View
        ref={(el) => {
          fieldRefs.current.username = el;
        }}
        className="bg-[#F0EDF6] rounded-full px-5 h-12 justify-center mb-3"
      >
        <TextInput
          value={username}
          onChangeText={onChangeUsername}
          onFocus={() => onFocusField("username")}
          placeholder="Username"
          placeholderTextColor="#7E7896"
          autoCapitalize="none"
          autoCorrect={false}
          className="text-[#180B30] text-[13px]"
        />
      </View>

      <View
        ref={(el) => {
          fieldRefs.current.email = el;
        }}
        className="bg-[#F0EDF6] rounded-full px-5 h-12 justify-center mb-3"
      >
        <TextInput
          value={email}
          onChangeText={onChangeEmail}
          onFocus={() => onFocusField("email")}
          placeholder="Email"
          placeholderTextColor="#7E7896"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          className="text-[#180B30] text-[13px]"
        />
      </View>

      <View
        ref={(el) => {
          fieldRefs.current.registerPassword = el;
        }}
        className="bg-[#F0EDF6] rounded-full pl-5 pr-3.5 h-12 flex-row items-center justify-between mb-3"
      >
        <TextInput
          value={password}
          onChangeText={onChangePassword}
          onFocus={() => onFocusField("registerPassword")}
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

      <View
        ref={(el) => {
          fieldRefs.current.confirmPassword = el;
        }}
        className="bg-[#F0EDF6] rounded-full pl-5 pr-3.5 h-12 flex-row items-center justify-between mb-3.5"
      >
        <TextInput
          value={confirmPassword}
          onChangeText={onChangeConfirmPassword}
          onFocus={() => onFocusField("confirmPassword")}
          placeholder="Confirm Password"
          placeholderTextColor="#7E7896"
          secureTextEntry={!showConfirmPassword}
          autoCapitalize="none"
          className="flex-1 text-[#180B30] text-[13px] mr-2"
        />
        <TouchableOpacity onPress={onToggleShowConfirmPassword} hitSlop={8}>
          <Ionicons
            name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
            size={18}
            color="#58289B"
          />
        </TouchableOpacity>
      </View>

      <Text className="text-[#7E7896] text-[11px] text-center leading-4 px-4 mb-4">
        By signing you agree to our{" "}
        <Text className="text-[#58289B] font-semibold">Terms of use</Text> and{" "}
        <Text className="text-[#58289B] font-semibold">privacy policy.</Text>
      </Text>
    </View>
  );
}
