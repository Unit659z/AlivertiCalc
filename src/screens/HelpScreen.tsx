import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export const HelpScreen = () => {
  const openLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Ошибка", "Не удалось открыть ссылку");
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Заголовок */}
      <Text style={styles.title}>Индекс Аливерти (P/F Ratio)</Text>
      <Text style={styles.description}>
        Отношение парциального давления кислорода в артериальной крови (PaO₂) к
        фракции вдыхаемого кислорода (FiO₂). Используется для оценки функции
        легких и степени гипоксемии.
      </Text>

      {/* Формула */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Формула расчета</Text>
        <View style={styles.formulaBox}>
          <Text style={styles.formulaText}>P/F = PaO₂ / FiO₂</Text>
        </View>
        <Text style={styles.note}>
          * PaO₂ измеряется в мм рт. ст. (mmHg){"\n"}* FiO₂ указывается в долях
          (например, 21% = 0.21)
        </Text>
      </View>

      {/* Берлинское определение */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Берлинское определение ОРДС</Text>
        <Text style={styles.subTitle}>Классификация тяжести:</Text>

        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={[styles.colorBox, { backgroundColor: "#f1c40f" }]} />
            <Text style={styles.tableText}>Лёгкий ОРДС</Text>
            <Text style={styles.tableValue}>200 {"<"} PF ≤ 300</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.tableRow}>
            <View style={[styles.colorBox, { backgroundColor: "#f39c12" }]} />
            <Text style={styles.tableText}>Умеренный ОРДС</Text>
            <Text style={styles.tableValue}>100 {"<"} PF ≤ 200</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.tableRow}>
            <View style={[styles.colorBox, { backgroundColor: "#e74c3c" }]} />
            <Text style={styles.tableText}>Тяжёлый ОРДС</Text>
            <Text style={styles.tableValue}>PF ≤ 100</Text>
          </View>
        </View>

        {/* Важное предупреждение про PEEP */}
        <View style={styles.warningBox}>
          <Ionicons name="warning-outline" size={24} color="#d35400" />
          <Text style={styles.warningText}>
            Согласно критериям, оценка тяжести применяется только при наличии
            PEEP или CPAP ≥ 5 см H₂O.
          </Text>
        </View>
      </View>

      {/* Источники */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Источники</Text>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() =>
            openLink(
              "https://jamanetwork.com/journals/jama/fullarticle/1160659"
            )
          }
        >
          <Ionicons name="globe-outline" size={20} color="#007AFF" />
          <Text style={styles.linkText}>
            The Berlin Definition of ARDS (JAMA)
          </Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() =>
            openLink("https://www.ncbi.nlm.nih.gov/books/NBK507722/")
          }
        >
          <Ionicons name="book-outline" size={20} color="#007AFF" />
          <Text style={styles.linkText}>
            Acute Respiratory Distress Syndrome (NCBI)
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>Версия 1.0.0 (Курсовой проект)</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  content: { padding: 20, paddingBottom: 40 },

  title: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 10 },
  description: {
    fontSize: 16,
    color: "#555",
    lineHeight: 22,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  subTitle: { fontSize: 14, color: "#666", marginBottom: 10 },

  formulaBox: {
    backgroundColor: "#f0f4f8",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  formulaText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2c3e50",
    fontStyle: "italic",
  },
  note: { fontSize: 12, color: "#888", fontStyle: "italic" },

  table: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    overflow: "hidden",
  },
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
  },
  colorBox: { width: 16, height: 16, borderRadius: 4, marginRight: 10 },
  tableText: { flex: 1, fontSize: 16, color: "#333" },
  tableValue: { fontSize: 16, fontWeight: "bold", color: "#555" },
  divider: { height: 1, backgroundColor: "#eee" },

  warningBox: {
    flexDirection: "row",
    backgroundColor: "#fff3cd",
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ffeeba",
  },
  warningText: { flex: 1, marginLeft: 10, color: "#856404", fontSize: 14 },

  linkButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  linkText: {
    color: "#007AFF",
    fontSize: 16,
    marginLeft: 10,
    fontWeight: "500",
  },

  footer: { textAlign: "center", color: "#999", fontSize: 12, marginTop: 10 },
});
