import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { supabase } from "../services/supabase";

export const AuthScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const checkUser = async () => {
      // Проверяем, есть ли сохраненная сессия
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        // Если есть, сразу идем в приложение
        navigation.replace("Main");
      }
    };
    checkUser();
  }, []);

  // Функция входа
  async function signInWithEmail() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      Alert.alert("Ошибка входа", error.message);
      setLoading(false);
    } else {
      setLoading(false);
      navigation.replace("Main");
    }
  }

  // Функция регистрации
  async function signUpWithEmail() {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (error) {
      Alert.alert("Ошибка регистрации", error.message);
      setLoading(false);
    } else {
      setLoading(false);
      if (data.session) {
        navigation.replace("Main");
      } else {
        Alert.alert(
          "Регистрация успешна!",
          "Пожалуйста, проверьте почту для подтверждения (если включено) или просто войдите."
        );
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Медицинский Калькулятор</Text>
      <Text style={styles.subtitle}>Вход в систему</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Пароль"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={signInWithEmail}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Войти</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.outlineButton]}
          onPress={signUpWithEmail}
          disabled={loading}
        >
          <Text style={styles.outlineButtonText}>Регистрация</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#007AFF",
  },
  subtitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
    color: "#666",
  },
  inputContainer: { marginBottom: 20 },
  input: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 10,
    fontSize: 16,
  },
  buttonContainer: { gap: 10 },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#007AFF",
  },
  outlineButtonText: { color: "#007AFF", fontSize: 16, fontWeight: "bold" },
});
