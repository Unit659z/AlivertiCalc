import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Switch,
  TouchableOpacity,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from "react-native";
import { PFRatioService, CalculationResult } from "../services/PFRatioService";
import { HistoryRepository } from "../services/HistoryRepository";

export const CalculatorScreen = () => {
  // Состояния (State) для хранения данных формы
  const [paO2, setPaO2] = useState("");
  const [fiO2, setFiO2] = useState("");
  const [patientName, setPatientName] = useState("");
  const [comment, setComment] = useState("");
  const [isPeepHigh, setIsPeepHigh] = useState(false); // PEEP >= 5

  // Состояние для результата
  const [result, setResult] = useState<CalculationResult | null>(null);

  // Функция обработки нажатия "Рассчитать"
  const handleCalculate = () => {
    Keyboard.dismiss(); 

    // 1. Преобразование строк в числа
    const paVal = parseFloat(paO2.replace(",", "."));
    const fiVal = parseFloat(fiO2.replace(",", "."));

    // 2. Валидация ввода
    if (isNaN(paVal) || paVal <= 0) {
      Alert.alert("Ошибка", "Введите корректное значение PaO2 (больше 0)");
      return;
    }

    if (isNaN(fiVal) || fiVal <= 0 || fiVal > 1) {
      Alert.alert(
        "Ошибка",
        "FiO2 должна быть числом от 0.01 до 1.0 (например, 0.5)"
      );
      return;
    }

    // 3. Вызов сервиса расчетов
    try {
      const calcResult = PFRatioService.calculate(paVal, fiVal, isPeepHigh);
      setResult(calcResult);
    } catch (error) {
      Alert.alert("Ошибка вычислений", "Произошла непредвиденная ошибка");
    }
  };

  // Функция сохранения результата
  const handleSave = async () => {
    if (!result) return;

    try {
      await HistoryRepository.saveCalculation(
        parseFloat(paO2.replace(",", ".")),
        parseFloat(fiO2.replace(",", ".")),
        result.ratio,
        isPeepHigh,
        result.severity,
        result.color,
        patientName,
        comment
      );
      Alert.alert("Успех", "Расчет сохранен в историю");
    } catch (error: any) {
      Alert.alert("Ошибка сохранения", error.message);
    }
  };

  // Функция очистки формы
  const handleClear = () => {
    setPaO2("");
    setFiO2("");
    setResult(null);
    setIsPeepHigh(false);
    setPatientName(""); 
    setComment(""); 
  };

  // Вспомогательная функция для отображения FiO2 в процентах рядом с вводом
  const getFiO2Percent = () => {
    const val = parseFloat(fiO2.replace(",", "."));
    if (!isNaN(val) && val >= 0 && val <= 1) {
      return `(${Math.round(val * 100)}%)`;
    }
    return "";
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.headerTitle}>Индекс Аливерти</Text>

        {/* Поле PaO2 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>PaO₂ (мм рт. ст.)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Например: 90"
            value={paO2}
            onChangeText={setPaO2}
          />
        </View>

        {/* Поле FiO2 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            FiO₂ (доли единицы){" "}
            <Text style={styles.hint}>{getFiO2Percent()}</Text>
          </Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Например: 0.5" // 0.5 = 50%
            value={fiO2}
            onChangeText={setFiO2}
          />
          <Text style={styles.helperText}>Введите значение от 0.1 до 1.0</Text>
        </View>

        {/* Переключатель PEEP */}
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>PEEP / CPAP ≥ 5 см H₂O?</Text>
          <Switch
            value={isPeepHigh}
            onValueChange={setIsPeepHigh}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isPeepHigh ? "#007AFF" : "#f4f3f4"}
          />
        </View>
        <Text style={styles.switchHint}>
          {isPeepHigh
            ? "Да (Интерпретация включена)"
            : "Нет (Интерпретация недоступна)"}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionHeader}>Дополнительно (необязательно)</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ФИО Пациента</Text>
          <TextInput
            style={styles.input}
            placeholder="Иванов И.И."
            value={patientName}
            onChangeText={setPatientName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Комментарий</Text>
          <TextInput
            style={styles.input}
            placeholder="Заметка к расчету..."
            value={comment}
            onChangeText={setComment}
            multiline
          />
        </View>

        {/* Кнопки */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.calcButton} onPress={handleCalculate}>
            <Text style={styles.buttonText}>Рассчитать</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Очистить</Text>
          </TouchableOpacity>
        </View>

        {/* Результаты */}
        {result && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Результат:</Text>
            <Text style={styles.resultValue}>{result.ratio}</Text>

            <Text style={[styles.resultSeverity, { color: result.color }]}>
              {result.severity}
            </Text>

            <View style={styles.actionButtons}>
              {/* Заглушки для кнопок сохранения и копирования */}
              <TouchableOpacity style={styles.smallButton} onPress={handleSave}>
                <Text style={styles.smallButtonText}>Сохранить</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.smallButton}
                onPress={() =>
                  Alert.alert("Инфо", "Копирование будет реализовано позже")
                }
              >
                <Text style={styles.smallButtonText}>Копировать</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#fff" },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  divider: { height: 1, backgroundColor: "#eee", marginVertical: 15 },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 10,
  },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 16, marginBottom: 5, color: "#333" },
  hint: { color: "#007AFF", fontWeight: "bold" },
  helperText: { fontSize: 12, color: "#999", marginTop: 2 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: "#f9f9f9",
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  switchLabel: { fontSize: 16, color: "#333", flex: 1 },
  switchHint: { fontSize: 12, color: "#666", marginBottom: 20, marginTop: 5 },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  calcButton: {
    flex: 2,
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    marginRight: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  clearButton: {
    flex: 1,
    backgroundColor: "#e0e0e0",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  clearButtonText: { color: "#333", fontSize: 18 },

  resultContainer: {
    marginTop: 10,
    padding: 20,
    backgroundColor: "#f0f4f8",
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d1d9e6",
  },
  resultTitle: { fontSize: 18, color: "#555" },
  resultValue: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#2c3e50",
    marginVertical: 10,
  },
  resultSeverity: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },

  actionButtons: { flexDirection: "row", gap: 10 },
  smallButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#007AFF",
  },
  smallButtonText: { color: "#007AFF", fontSize: 14 },
});
