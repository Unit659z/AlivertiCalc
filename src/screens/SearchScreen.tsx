import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
  Linking,
  Keyboard,
} from "react-native";

import {
  GoogleBooksService as BookService,
  Article,
} from "../services/GoogleBooksService";
import { Ionicons } from "@expo/vector-icons";

export const SearchScreen = () => {
  const [query, setQuery] = useState("ОРДС");
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) {
      Alert.alert("Ошибка", "Введите поисковый запрос");
      return;
    }

    Keyboard.dismiss();
    setLoading(true);
    setHasSearched(true);

    try {
      const results = await BookService.searchArticles(query);
      setArticles(results);
    } catch (error) {
      Alert.alert("Ошибка", "Не удалось выполнить поиск. Проверьте интернет.");
    } finally {
      setLoading(false);
    }
  };

  const openArticle = (url: string) => {
    Linking.openURL(url).catch((err) =>
      Alert.alert("Ошибка", "Не удалось открыть ссылку")
    );
  };

  const renderItem = ({ item }: { item: Article }) => (
    <TouchableOpacity style={styles.card} onPress={() => openArticle(item.url)}>
      <Text style={styles.journalName}>{item.journal}</Text>
      <Text style={styles.title}>{item.title}</Text>

      <View style={styles.metaRow}>
        <Ionicons name="people-outline" size={16} color="#666" />
        <Text style={styles.authorText} numberOfLines={1}>
          {item.authors.join(", ")}
        </Text>
      </View>

      <View style={styles.metaRow}>
        <Ionicons name="calendar-outline" size={16} color="#666" />
        <Text style={styles.dateText}>{item.pubDate}</Text>
      </View>

      <Text style={styles.linkText}>Открыть в Google Books ↗</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchHeader}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="Поиск (например: Пневмония)"
          returnKeyType="search"
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity
          style={styles.searchButton}
          onPress={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Ionicons name="search" size={24} color="#fff" />
          )}
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Поиск...</Text>
        </View>
      ) : (
        <FlatList
          data={articles}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            hasSearched ? (
              <View style={styles.center}>
                <Text style={styles.emptyText}>Ничего не найдено</Text>
                <Text style={styles.subText}>Попробуйте другой запрос</Text>
              </View>
            ) : (
              <View style={styles.center}>
                <Ionicons name="library-outline" size={60} color="#ddd" />
                <Text style={styles.placeholderText}>
                  Поиск научных статей на русском языке
                </Text>
              </View>
            )
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  searchHeader: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "white",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  input: {
    flex: 1,
    backgroundColor: "#f0f2f5",
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    marginRight: 10,
  },
  searchButton: {
    backgroundColor: "#007AFF",
    width: 50,
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: { padding: 15 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  journalName: {
    fontSize: 12,
    color: "#007AFF",
    fontWeight: "bold",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    lineHeight: 22,
  },
  metaRow: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  authorText: {
    fontSize: 14,
    color: "#666",
    marginLeft: 6,
    fontStyle: "italic",
    flex: 1,
  },
  dateText: { fontSize: 14, color: "#666", marginLeft: 6 },
  linkText: { color: "#007AFF", marginTop: 8, fontWeight: "500" },

  loadingText: { marginTop: 10, color: "#666" },
  emptyText: { fontSize: 18, color: "#666", fontWeight: "bold" },
  subText: { color: "#999", marginTop: 5 },
  placeholderText: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
    paddingHorizontal: 40,
    marginTop: 20,
  },
});
