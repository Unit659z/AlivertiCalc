export interface CalculationResult {
  ratio: number;
  severity: string;
  color: string;
}

export const PFRatioService = {
  /**
   * Расчет индекса Аливерти и интерпретация тяжести ОРДС
   * @param paO2 Парциальное давление кислорода (mmHg)
   * @param fiO2 Фракция кислорода во вдыхаемой смеси (0.0 - 1.0)
   * @param isPeepHigh Флаг: PEEP/CPAP >= 5 см H2O
   */
  calculate: (
    paO2: number,
    fiO2: number,
    isPeepHigh: boolean
  ): CalculationResult => {
    // Защита от деления на ноль
    if (fiO2 <= 0) {
      throw new Error("FiO2 должна быть больше 0");
    }

    const ratio = paO2 / fiO2;

    let severity = "Норма / Нет данных для ОРДС";
    let color = "#2ecc71"; // Зеленый по умолчанию

    if (isPeepHigh) {
      if (ratio <= 100) {
        severity = "Тяжёлый ОРДС";
        color = "#e74c3c"; // Красный
      } else if (ratio > 100 && ratio <= 200) {
        severity = "Умеренный ОРДС";
        color = "#f39c12"; // Оранжевый
      } else if (ratio > 200 && ratio <= 300) {
        severity = "Лёгкий ОРДС";
        color = "#f1c40f"; // Желтый
      }
    } else {
      severity = "Интерпретация не применяется (PEEP < 5)";
      color = "#95a5a6"; // Серый
    }

    return {
      ratio: parseFloat(ratio.toFixed(2)), 
      severity,
      color,
    };
  },
};
