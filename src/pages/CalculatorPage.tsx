import React, { useState } from "react";
import * as styles from "../shared/styles/calculatorpage.css";
import logo from "../assets/calculator/logo.svg";
import { useTranslation } from "react-i18next";
import { BitrixForm } from "../components/BitrixForm/BitrixForm";


interface Result {
  dutyEUR: string;
  exciseEUR: string;
  vatBYN: string;
  totalBYN: string;
}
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

export const CalculatorPage: React.FC = () => {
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

    setResult({
      dutyEUR: dutyEUR.toFixed(2),
      exciseEUR: "0.00",
      vatBYN: "0.00",
      totalBYN: "0.00",
    });
  };
  const [isFormVisible, setFormVisible] = useState(false);

  const handleButtonClick = () => {
    setFormVisible(true);
  };

  return (
    <>
      <div className={styles.wrapperNav}>
        <div className={styles.wrapperNavHome}>{t("navigationPage.home")}</div>
        <div className={styles.wrapperNavStrel}> - </div>
        <div className={styles.wrapperNavNameLink}>{t("calculatorInf")}</div>
      </div>

      <section id="certification" className={styles.containerThree}>
        <div className={styles.containerone}>
          <div className={styles.leftPanel}>
            <div className={styles.title}>{t("calculatorPage.title")}</div>
            <div className={styles.subtitle}>
              {t("calculatorPage.subtitle")}
            </div>
            </div>

          <div className={styles.container}>
                {/* Средняя панель: форма */}
                <div className={styles.middlePanel}>
                  <div className={styles.labelText}>{t("calculatorTwo.labelTextOne")}</div>
                  <div className={styles.toggleGroup}>
                    <button
                      className={subjectType === "individual" ? styles.activeButton : styles.button}
                      onClick={() => setSubjectType("individual")}
                    >
                      {t("calculatorTwo.individual")}
                    </button>
                    <button
                      className={subjectType === "legal" ? styles.activeButton : styles.button}
                      onClick={() => setSubjectType("legal")}
                    >
                      {t("calculatorTwo.legal")}
                    </button>
                  </div>
          
                  <input
                    className={styles.input}
                    type="number"
                    value={engineVolume}
                    onChange={(e) => setEngineVolume(e.target.value)}
                    placeholder={t("calculatorTwo.engineVolume")}
                  />
          
                  <select
                    className={styles.input}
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
                  <button className={styles.activeButtonRass} onClick={calculate}>
                    {t("calculatorTwo.calculate")}
                  </button>
                </div>
          
                {/* Правая панель: дополнительные поля и результат */}
          
                <div className={styles.rightPanel}>
                  <div className={styles.labelText}>{t("calculatorTwo.labelText")}</div>
                  <label className={styles.radioLabel}>
                    <input type="radio" name="vehicleType" value="fuel" />
                    {t("calculatorTwo.tp")}
                  </label>
                  <label className={styles.radioLabel}>
                    <input type="radio" name="vehicleType" value="electric" />
                    {t("calculatorTwo.el")}
                  </label>
                  <input
                    placeholder={t("calculatorTwo.priceEUR")}
                    className={styles.input}
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
          
                  <label className={styles.labelText}>
                    <input
                      type="checkbox"
                      className={styles.check}
                      checked={isPrivileged}
                      onChange={() => setIsPrivileged(!isPrivileged)}
                    />
                    {t("calculatorTwo.exemption")}
                  </label>
          
          
                  <div className={styles.rightPanel}>
                   
                  </div>
                  {result && (
                      <div className={styles.resultContainer}>
                        <div className={styles.resultLabel}>{t("calculatorTwo.total")}</div>
                        <div className={styles.resultValue}>{result.dutyEUR} EUR</div>
                      </div>
                    )}
                </div>
              </div>
              </div>

        <div className={styles.rightPanel}>
          <div className={styles.flexDivFour}>
            <div className={styles.flexContainerOne}>
              <img
                src={logo}
                alt="calculate"
                className={styles.containerLogo}
              />
              <div className={styles.titleLogo}>{t("company.name")}</div>
              <div className={styles.description}>{t("company.services")}</div>
            </div>

            <div className={styles.subtitleDecription}>
              {t("contactCalculator.questions")}
            </div>

            <div className={styles.labelTwo}>
              {t("contactCalculator.contactByPhone")}
            </div>
            <div className={styles.valueNum}>+375 (44) 535-00-52</div>

            <div className={styles.labelText}>
              {t("contactCalculator.orLeaveRequest")}
            </div>
            <button onClick={handleButtonClick} className={styles.buttonTwo}>
              {t("contactCalculator.leaveRequestButton")}
            </button>
            {isFormVisible && <BitrixForm isVisible={isFormVisible} />}
          </div>
        </div>
      </section>
    </>
  );
};
