import { type AuthMode, AuthWaveBanner } from "@/components/AuthWaveBanner";
import { type AuthFieldKey, LoginForm } from "@/components/LoginForm";
import { RegisterForm } from "@/components/RegisterForm";
import { router, useLocalSearchParams } from "expo-router";
import { type ComponentRef, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { API_URL } from "../../services/api";
import { saveSession } from "../../services/authStorage";

type FeedbackState = {
  type: "error" | "success";
  text: string;
} | null;

export default function AuthScreen() {
  const params = useLocalSearchParams<{ mode?: string }>();
  const initialMode: AuthMode =
    params.mode === "register" ? "register" : "login";

  // REGEX
  const USERNAME_REGEX =
    /^(?!.*\.\.)[a-zA-Z0-9][a-zA-Z0-9._]{1,18}[a-zA-Z0-9]$/;
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const STRONG_PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;

  const [mode, setMode] = useState<AuthMode>(initialMode);

  // Login state
  const [identifier, setIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Register state
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Shared UI state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Keyboard & auto-scroll state
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const containerRef = useRef<ComponentRef<typeof View>>(null);
  const fieldRefs = useRef<
    Partial<Record<AuthFieldKey, ComponentRef<typeof View> | null>>
  >({});
  const activeFieldKey = useRef<AuthFieldKey | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const scrollToField = (key: AuthFieldKey) => {
    activeFieldKey.current = key;

    setTimeout(() => {
      const target = fieldRefs.current[key];
      const container = containerRef.current;
      if (!target || !container || !scrollRef.current) return;

      target.measureLayout(
        container,
        (_x: number, y: number) => {
          scrollRef.current?.scrollTo({
            y: Math.max(0, y - 24),
            animated: true,
          });
        },
        () => {},
      );
    }, 180);
  };

  useEffect(() => {
    console.log("[MuSync] Resolved API_URL:", API_URL);

    fetch(`${API_URL}/health/db`)
      .then((res) => res.json())
      .then((data) => console.log("[MuSync] Backend health:", data))
      .catch((err) =>
        console.log("[MuSync] Backend reach error:", err.message),
      );
  }, []);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const showSub = Keyboard.addListener(showEvent, (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  useEffect(() => {
    if (keyboardHeight > 0 && activeFieldKey.current) {
      scrollToField(activeFieldKey.current);
    }
  }, [keyboardHeight]);

  useEffect(() => {
    if (params.mode === "login" || params.mode === "register") {
      setMode(params.mode);
      setFeedback(null);
      activeFieldKey.current = null;
    }
  }, [params.mode]);

  const switchMode = (next: AuthMode) => {
    Keyboard.dismiss();
    activeFieldKey.current = null;
    setFeedback(null);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setMode(next);
  };

  const handleBack = () => {
    Keyboard.dismiss();
    activeFieldKey.current = null;
    setFeedback(null);
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/get-started");
    }
  };

  const handleLogin = async () => {
    if (isSubmitting) return;
    Keyboard.dismiss();
    setFeedback(null);

    if (!identifier.trim() || !loginPassword) {
      setFeedback({
        type: "error",
        text: "Please enter your email/username and password.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password: loginPassword,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.error || data.msg || "Invalid credentials",
        });
        return;
      }

      await saveSession(data.token, data.user);

      setFeedback({
        type: "success",
        text: `Signed in as ${data.user?.username || identifier.trim()}`,
      });

      router.replace("/(tabs)");
    } catch (error) {
      setFeedback({
        type: "error",
        text: `Cannot reach ${API_URL}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegister = async () => {
    if (isSubmitting) return;
    Keyboard.dismiss();
    setFeedback(null);

    if (!fullName.trim() || !username.trim() || !email.trim()) {
      setFeedback({
        type: "error",
        text: "Please fill out your full name, username, and email.",
      });
      return;
    }

    const trimmedUsername = username.trim().toLowerCase();
    const trimmedEmail = email.trim().toLowerCase();

    if (!USERNAME_REGEX.test(trimmedUsername)) {
      setFeedback({
        type: "error",
        text: "Username must be 3 - 20 characters long and contain only letters, numbers, '.' or '_'.",
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFeedback({
        type: "error",
        text: "Please enter a valid email",
      });
      return;
    }

    if (!STRONG_PASSWORD_REGEX.test(registerPassword)) {
      setFeedback({
        type: "error",
        text: "Password must contain atleast 6 digits, a lowercase, an uppercase, a number and a special symbol.",
      });
      return;
    }

    if (registerPassword !== confirmPassword) {
      setFeedback({
        type: "error",
        text: "Passwords do not match.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          username: username.trim(),
          email: email.trim(),
          password: registerPassword,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        setFeedback({
          type: "error",
          text: data.error || data.msg || "Could not create account.",
        });
        return;
      }

      await saveSession(data.token, data.user);

      setFeedback({
        type: "success",
        text: data.msg || `Account created for @${username.trim()}.`,
      });

      router.replace("/(tabs)");
    } catch {
      setFeedback({
        type: "error",
        text: `Cannot reach ${API_URL}. Check backend and network.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isRegister = mode === "register";

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 24}
      className="flex-1 bg-white"
    >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: keyboardHeight > 0 ? keyboardHeight + 56 : 36,
        }}
        className="bg-white"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        bounces={false}
      >
        <View ref={containerRef} className="flex-1 bg-white">
          <AuthWaveBanner mode={mode} onBack={handleBack} />

          <View className="flex-1 bg-white px-7 pt-2 pb-9 justify-between">
            <View>
              {isRegister ? (
                <RegisterForm
                  fullName={fullName}
                  onChangeFullName={setFullName}
                  username={username}
                  onChangeUsername={setUsername}
                  email={email}
                  onChangeEmail={setEmail}
                  password={registerPassword}
                  onChangePassword={setRegisterPassword}
                  confirmPassword={confirmPassword}
                  onChangeConfirmPassword={setConfirmPassword}
                  showPassword={showPassword}
                  onToggleShowPassword={() => setShowPassword((prev) => !prev)}
                  showConfirmPassword={showConfirmPassword}
                  onToggleShowConfirmPassword={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  onFocusField={scrollToField}
                  fieldRefs={fieldRefs}
                />
              ) : (
                <LoginForm
                  identifier={identifier}
                  onChangeIdentifier={setIdentifier}
                  password={loginPassword}
                  onChangePassword={setLoginPassword}
                  rememberMe={rememberMe}
                  onToggleRememberMe={() => setRememberMe((prev) => !prev)}
                  showPassword={showPassword}
                  onToggleShowPassword={() => setShowPassword((prev) => !prev)}
                  onForgotPassword={() =>
                    setFeedback({
                      type: "success",
                      text: "Password reset instructions will be sent to your email.",
                    })
                  }
                  onFocusField={scrollToField}
                  fieldRefs={fieldRefs}
                />
              )}

              {feedback && (
                <View
                  className={`rounded-2xl px-4 py-2.5 mb-3 ${
                    feedback.type === "error"
                      ? "bg-red-50 border border-red-200"
                      : "bg-[#F0EDF6] border border-[#58289B]/20"
                  }`}
                >
                  <Text
                    className={`text-xs font-medium text-center ${
                      feedback.type === "error"
                        ? "text-red-700"
                        : "text-[#58289B]"
                    }`}
                  >
                    {feedback.text}
                  </Text>
                </View>
              )}
            </View>

            <View className="mt-2">
              <TouchableOpacity
                onPress={isRegister ? handleRegister : handleLogin}
                disabled={isSubmitting}
                activeOpacity={0.9}
                className={`w-full bg-[#58289B] h-12 rounded-full items-center justify-center ${isSubmitting ? "opacity-70" : ""}`}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text className="text-white font-semibold text-[15px]">
                    {isRegister ? "Sign Up" : "Login"}
                  </Text>
                )}
              </TouchableOpacity>

              <View className="flex-row items-center justify-center mt-3.5">
                <Text className="text-[#7E7896] text-xs">
                  {isRegister
                    ? "Already have an account? "
                    : "Don't have an account? "}
                </Text>
                <TouchableOpacity
                  onPress={() => switchMode(isRegister ? "login" : "register")}
                >
                  <Text className="text-[#58289B] font-bold text-xs">
                    {isRegister ? "Login" : "Sign up"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
