import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  activeButton,
  activeButtonRass,
  button,
  check,
  container,
  input,
  labelText,
  leftPanel,
  middlePanel,
  radioLabel,
  resultContainer,
  resultLabel,
  resultValue,
  rightPanel,
  subtitle,
  title,
  toggleGroup,
} from "../../shared/styles/calculator.css";

interface Result {
  dutyEUR: string;
}

// Функция расчёта пошлины для физических лиц
const calculateTaxForIndividual = ({
  engineCapacity,
  price,
  year,
  exemption,
}: {
  engineCapacity: number;
  price: number;
  year: number; // год выпуска автомобиля
  exemption: boolean;
}): number => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  let taxEUR = 0;

  if (age < 3) {
    // Автомобили до 3 лет
    const percent = price <= 8500 ? 0.54 : 0.48;
    let minRate: number;
    if (price <= 8500) {
      minRate = 2.5;
    } else if (price <= 16700) {
      minRate = 3.5;
    } else if (price <= 42300) {
      minRate = 5.5;
    } else if (price <= 84500) {
      minRate = 7.5;
    } else if (price <= 169000) {
      minRate = 15;
    } else {
      minRate = 20;
    }
    const option1 = price * percent;
    const option2 = engineCapacity * minRate;
    taxEUR = Math.max(option1, option2);
  } else if (age >= 3 && age <= 5) {
    // Автомобили 3–5 лет
    if (engineCapacity <= 1000) {
      taxEUR = engineCapacity * 1.5;
    } else if (engineCapacity <= 1500) {
      taxEUR = engineCapacity * 1.7;
    } else if (engineCapacity <= 1800) {
      taxEUR = engineCapacity * 2.5;
    } else if (engineCapacity <= 2300) {
      taxEUR = engineCapacity * 2.7;
    } else if (engineCapacity <= 3000) {
      taxEUR = engineCapacity * 3.0;
    } else {
      taxEUR = engineCapacity * 3.6;
    }
  } else {
    // Автомобили старше 5 лет
    if (engineCapacity <= 1000) {
      taxEUR = engineCapacity * 3.0;
    } else if (engineCapacity <= 1500) {
      taxEUR = engineCapacity * 3.2;
    } else if (engineCapacity <= 1800) {
      taxEUR = engineCapacity * 3.5;
    } else if (engineCapacity <= 2300) {
      taxEUR = engineCapacity * 4.8;
    } else if (engineCapacity <= 3000) {
      taxEUR = engineCapacity * 5.0;
    } else {
      taxEUR = engineCapacity * 5.7;
    }
  }

  if (exemption) {
    taxEUR /= 2;
  }

  return taxEUR;
};

const calculateTaxForLegal = ({
  price,
  exemption,
}: {
  price: number;
  exemption: boolean;
}): number => {
  const base = price * 0.1;
  const final = exemption ? base / 2 : base;
  return final * 2;
};

export const CustomsCalculator: React.FC = () => {
  const [subjectType, setSubjectType] = useState<"individual" | "legal">(
    "individual"
  );
  const [releaseDate, setReleaseDate] = useState("");
  const [price, setPrice] = useState("");
  const [engineVolume, setEngineVolume] = useState("");
  const [isPrivileged, setIsPrivileged] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const { t } = useTranslation();

  const calculate = () => {
    const priceNum = parseFloat(price);
    const volume = parseFloat(engineVolume);
    if (!releaseDate || isNaN(priceNum) || isNaN(volume)) return; // если данные некорректны, выходим

    const currentYear = new Date().getFullYear();
    let year;

    // Логика выбора года в зависимости от возраста автомобиля
    if (releaseDate === "lessThan3") {
      year = currentYear - 2;
    } else if (releaseDate === "between3And5") {
      year = currentYear - 4;
    } else if (releaseDate === "moreThan5") {
      year = currentYear - 6;
    } else {
      return; // если не выбрано — ничего не делаем
    }

    let dutyEUR = 0;
    if (subjectType === "individual") {
      dutyEUR = calculateTaxForIndividual({
        engineCapacity: volume,
        price: priceNum,
        year, // теперь year передаётся правильно
        exemption: isPrivileged,
      });
    } else {
      dutyEUR = calculateTaxForLegal({
        price: priceNum,
        exemption: isPrivileged,
      });
    }

    setResult({ dutyEUR: dutyEUR.toFixed(2) });
  };

  return (
    <div className={container}>
      {/* Левая панель: заголовок */}
      <div className={leftPanel}>
        <h1 className={title}>{t("calculatorTwo.title")}</h1>
        <p className={subtitle}>{t("calculatorTwo.subtitle")}</p>
      </div>

      {/* Средняя панель: форма */}
      <div className={middlePanel}>
        <div className={labelText}>{t("calculatorTwo.labelTextOne")}</div>
        <div className={toggleGroup}>
          <button
            className={subjectType === "individual" ? activeButton : button}
            onClick={() => setSubjectType("individual")}
          >
            {t("calculatorTwo.individual")}
          </button>
          <button
            className={subjectType === "legal" ? activeButton : button}
            onClick={() => setSubjectType("legal")}
          >
            {t("calculatorTwo.legal")}
          </button>
        </div>

        <input
          className={input}
          type="number"
          value={engineVolume}
          onChange={(e) => setEngineVolume(e.target.value)}
          placeholder={t("calculatorTwo.engineVolume")}
        />

        <select
          className={input}
          value={releaseDate}
          onChange={(e) => setReleaseDate(e.target.value)}
        >
          <option value="" disabled selected hidden>
            {t("calculatorTwo.releaseDate")}
          </option>
          <option value="lessThan3">{t("calculatorTwo.lessThan3")}</option>
          <option value="between3And5">
            {t("calculatorTwo.between3And5")}
          </option>
          <option value="moreThan5">{t("calculatorTwo.moreThan5")}</option>
        </select>
        <button className={activeButtonRass} onClick={calculate}>
          {t("calculatorTwo.calculate")}
        </button>
      </div>

      {/* Правая панель: дополнительные поля и результат */}

      <div className={rightPanel}>
        <div className={labelText}>{t("calculatorTwo.labelText")}</div>
        <label className={radioLabel}>
          <input type="radio" name="vehicleType" value="fuel" />
          {t("calculatorTwo.tp")}
        </label>
        <label className={radioLabel}>
          <input type="radio" name="vehicleType" value="electric" />
          {t("calculatorTwo.el")}
        </label>
        <input
          placeholder={t("calculatorTwo.priceEUR")}
          className={input}
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <label className={labelText}>
          <input
            type="checkbox"
            className={check}
            checked={isPrivileged}
            onChange={() => setIsPrivileged(!isPrivileged)}
          />
          {t("calculatorTwo.exemption")}
        </label>


        <div className={rightPanel}>
         
        </div>
        {result && (
            <div className={resultContainer}>
              <div className={resultLabel}>{t("calculatorTwo.total")}</div>
              <div className={resultValue}>{result.dutyEUR} EUR</div>
            </div>
          )}
      </div>
    </div>
  );
};
