import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Image,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";

export default function LoginScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError("Por favor, preencha todos os campos");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await login(email.trim(), password);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (err) {
      setError("Email ou senha incorretos");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + Spacing["4xl"],
          paddingBottom: insets.bottom + Spacing["4xl"],
        },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <View
          style={[
            styles.logoContainer,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <Image
            source={require("../../assets/images/icon.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <ThemedText type="h1" style={styles.title}>
          CondoIA
        </ThemedText>
        <ThemedText
          type="body"
          style={[styles.subtitle, { color: theme.textSecondary }]}
        >
          Seu assistente inteligente para duvidas do condominio
        </ThemedText>
      </View>

      <View style={styles.form}>
        <Input
          label="Email"
          placeholder="seu@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          leftIcon="mail"
          testID="input-email"
        />

        <Input
          label="Senha"
          placeholder="Sua senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          autoComplete="password"
          leftIcon="lock"
          containerStyle={styles.passwordInput}
          testID="input-password"
        />

        {error ? (
          <View
            style={[
              styles.errorContainer,
              { backgroundColor: "rgba(239, 68, 68, 0.1)" },
            ]}
          >
            <ThemedText type="small" style={{ color: "#EF4444" }}>
              {error}
            </ThemedText>
          </View>
        ) : null}

        <Button
          onPress={handleLogin}
          disabled={isLoading}
          style={styles.loginButton}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            "Entrar"
          )}
        </Button>

        <Pressable style={styles.forgotPassword}>
          <ThemedText type="link" style={{ color: theme.link }}>
            Esqueceu sua senha?
          </ThemedText>
        </Pressable>

        <Pressable
          style={styles.registerButton}
          onPress={() => {
            // TODO: Navigate to register screen
            console.log('Navigate to register');
          }}
        >
          <ThemedText type="link" style={{ color: theme.link }}>
            Cadastrar-se
          </ThemedText>
        </Pressable>
      </View>

      <View style={styles.footer}>
        <ThemedText
          type="small"
          style={[styles.footerText, { color: theme.textSecondary }]}
        >
          Precisa de ajuda? Entre em contato com a administracao do seu
          condominio.
        </ThemedText>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing["2xl"],
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing["4xl"],
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.xl,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xl,
  },
  logo: {
    width: 70,
    height: 70,
  },
  title: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  subtitle: {
    textAlign: "center",
    lineHeight: 22,
  },
  form: {
    width: "100%",
  },
  passwordInput: {
    marginTop: Spacing.lg,
  },
  errorContainer: {
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  loginButton: {
    marginTop: Spacing["2xl"],
  },
  forgotPassword: {
    alignItems: "center",
    marginTop: Spacing.xl,
  },
  registerButton: {
    alignItems: "center",
    marginTop: Spacing.md,
  },
  footer: {
    marginTop: Spacing["4xl"],
    alignItems: "center",
  },
  footerText: {
    textAlign: "center",
    lineHeight: 20,
  },
});
