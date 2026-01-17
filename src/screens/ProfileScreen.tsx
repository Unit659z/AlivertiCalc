import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { supabase } from "../services/supabase";
import { User } from "@supabase/supabase-js";

export const ProfileScreen = ({ navigation }: any) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Получаем данные пользователя при загрузке экрана
  useEffect(() => {
    const getUserProfile = async () => {
      // Получаем текущую сессию
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user || null);
      setLoading(false);
    };

    getUserProfile();
  }, []);

  // Функция выхода
  const handleSignOut = async () => {
    Alert.alert("Выход", "Вы уверены, что хотите выйти?", [
      { text: "Отмена", style: "cancel" },
      {
        text: "Выйти",
        style: "destructive",
        onPress: async () => {
          const { error } = await supabase.auth.signOut();
          if (error) {
            Alert.alert("Ошибка", error.message);
          } else {
            // Сбрасываем навигацию и отправляем на экран Авторизации
            navigation.reset({
              index: 0,
              routes: [{ name: "Auth" }],
            });
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user?.email}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>ID Пользователя:</Text>
        <Text style={styles.idValue}>{user?.id}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Дата регистрации:</Text>
        <Text style={styles.value}>
          {user?.created_at
            ? new Date(user.created_at).toLocaleDateString()
            : "-"}
        </Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
        <Text style={styles.logoutText}>Выйти из аккаунта</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: { fontSize: 14, color: "#888", marginBottom: 5 },
  value: { fontSize: 18, color: "#333", fontWeight: "500", marginBottom: 15 },
  idValue: {
    fontSize: 14,
    color: "#333",
    fontFamily: "monospace",
    marginBottom: 15,
  },
  divider: { height: 1, backgroundColor: "#eee", marginBottom: 15 },
  logoutButton: {
    backgroundColor: "#ff3b30",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  logoutText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
