import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  RefreshControl,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import {
  HistoryRepository,
  HistoryRecord,
} from "../services/HistoryRepository";
import { Ionicons } from "@expo/vector-icons";

export const HistoryScreen = () => {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Состояния для редактирования
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<HistoryRecord | null>(null);
  const [editName, setEditName] = useState("");
  const [editComment, setEditComment] = useState("");

  const loadHistory = async () => {
    try {
      const data = await HistoryRepository.getHistory();
      setHistory(data);
    } catch (error: any) {
      Alert.alert("Ошибка", "Не удалось загрузить историю");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  // Открыть модальное окно для редактирования
  const handleEdit = (item: HistoryRecord) => {
    setEditingItem(item);
    setEditName(item.patient_name || "");
    setEditComment(item.comment || "");
    setModalVisible(true);
  };

  // Сохранить изменения
  const saveEdit = async () => {
    if (!editingItem) return;
    try {
      await HistoryRepository.updateCalculation(
        editingItem.id,
        editName,
        editComment
      );
      setModalVisible(false);
      loadHistory();
      Alert.alert("Успех", "Запись обновлена");
    } catch (error: any) {
      Alert.alert("Ошибка", "Не удалось обновить запись");
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert("Удаление", "Удалить эту запись?", [
      { text: "Отмена", style: "cancel" },
      {
        text: "Удалить",
        style: "destructive",
        onPress: async () => {
          try {
            await HistoryRepository.deleteCalculation(id);
            loadHistory();
          } catch (error) {
            Alert.alert("Ошибка", "Не удалось удалить");
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: HistoryRecord }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.date}>
          {new Date(item.created_at).toLocaleDateString()}
        </Text>
        <View style={styles.iconsRow}>
          {/* Кнопка редактирования */}
          <TouchableOpacity
            onPress={() => handleEdit(item)}
            style={styles.iconBtn}
          >
            <Ionicons name="create-outline" size={20} color="#007AFF" />
          </TouchableOpacity>
          {/* Кнопка удаления */}
          <TouchableOpacity
            onPress={() => handleDelete(item.id)}
            style={styles.iconBtn}
          >
            <Ionicons name="trash-outline" size={20} color="#ff3b30" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Отображение имени и комментария, если есть */}
      {(item.patient_name || item.comment) && (
        <View style={styles.metaContainer}>
          {item.patient_name ? (
            <Text style={styles.patientName}>👤 {item.patient_name}</Text>
          ) : null}
          {item.comment ? (
            <Text style={styles.comment}>💬 {item.comment}</Text>
          ) : null}
        </View>
      )}

      <View style={styles.divider} />

      <View style={styles.row}>
        <View>
          <Text style={styles.paramLabel}>PaO₂: {item.pa_o2}</Text>
          <Text style={styles.paramLabel}>FiO₂: {item.fi_o2}</Text>
        </View>
        <Text style={styles.ratioValue}>{item.ratio}</Text>
      </View>

      <View
        style={[
          styles.badge,
          { backgroundColor: item.interpretation_color + "20" },
        ]}
      >
        <Text
          style={[styles.severityText, { color: item.interpretation_color }]}
        >
          {item.severity}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadHistory();
            }}
          />
        }
      />

      {/* Модальное окно редактирования */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Редактирование записи</Text>

            <Text style={styles.label}>ФИО Пациента</Text>
            <TextInput
              style={styles.input}
              value={editName}
              onChangeText={setEditName}
              placeholder="Введите имя"
            />

            <Text style={styles.label}>Комментарий</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={editComment}
              onChangeText={setEditComment}
              placeholder="Комментарий"
              multiline
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Отмена</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.saveBtn]}
                onPress={saveEdit}
              >
                <Text style={styles.saveText}>Сохранить</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  listContent: { padding: 15 },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  date: { color: "#888", fontSize: 12 },
  iconsRow: { flexDirection: "row" },
  iconBtn: { marginLeft: 15 },

  metaContainer: { marginBottom: 10, marginTop: 5 },
  patientName: { fontWeight: "bold", fontSize: 16, color: "#333" },
  comment: { fontStyle: "italic", color: "#666", marginTop: 2 },
  divider: { height: 1, backgroundColor: "#eee", marginBottom: 10 },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  paramLabel: { fontSize: 14, color: "#555" },
  ratioValue: { fontSize: 24, fontWeight: "bold", color: "#007AFF" },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  severityText: { fontWeight: "bold", fontSize: 14 },

  // Стили модального окна
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 20,
  },
  modalContent: { backgroundColor: "white", borderRadius: 15, padding: 20 },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  label: { marginBottom: 5, fontWeight: "600", color: "#555" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  textArea: { height: 80, textAlignVertical: "top" },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  modalBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 5,
  },
  cancelBtn: { backgroundColor: "#f0f0f0" },
  saveBtn: { backgroundColor: "#007AFF" },
  cancelText: { color: "#333", fontWeight: "bold" },
  saveText: { color: "white", fontWeight: "bold" },
});
