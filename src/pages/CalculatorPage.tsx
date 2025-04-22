import React, { useEffect, useState } from "react";
import * as styles from "../shared/styles/calculatorpage.css";
import logo from "../assets/calculator/logo.svg";
import dutyRates from "../config/dutyRates.json";
import { useTranslation } from "react-i18next";
import { BitrixForm } from "../components/BitrixForm/BitrixForm";

interface Result {
  dutyEUR: string;
  exciseEUR: string;
  vatBYN: string;
  totalBYN: string;
}

export const CalculatorPage: React.FC = () => {
  const [engineVolume, setEngineVolume] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [carPrice, setCarPrice] = useState("");
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [isPrivileged, setIsPrivileged] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const { t } = useTranslation();

  // Автоподгрузка курса с API НБ РБ
  useEffect(() => {
    fetch("https://api.nbrb.by/exrates/rates/EUR?parammode=2")
      .then((res) => res.json())
      .then((data) => setExchangeRate(data.Cur_OfficialRate))
      .catch(() => setExchangeRate(null));
  }, []);

  const calculate = () => {
    const volume = parseFloat(engineVolume);
    const price = parseFloat(carPrice);
    const year = parseInt(releaseDate.split("-")[0], 10);
    const carAgeYears = new Date().getFullYear() - year;

    if (isNaN(volume) || isNaN(price) || !exchangeRate || isNaN(carAgeYears)) {
      setResult(null);
      return;
    }

    const rateObj = dutyRates.find((r) => volume <= r.maxVolume);
    const dutyRate = rateObj ? rateObj.rate : 2.8;

    let duty = 0;
    if (carAgeYears < 3) {
      duty = Math.max(price * 0.15, volume * dutyRate);
    } else if (carAgeYears <= 5) {
      duty = Math.max(price * 0.2, volume * dutyRate);
    } else {
      duty = volume * dutyRate;
    }

    const excise = volume > 3000 ? volume * 5 : 0;
    const recyclingFee = isPrivileged ? 170 : 340;
    const customsFee = 120;

    const totalForVAT =
      (price + duty + excise) * exchangeRate + recyclingFee + customsFee;
    const vat = totalForVAT * 0.2;
    const total = totalForVAT + vat;

    setResult({
      dutyEUR: duty.toFixed(2),
      exciseEUR: excise.toFixed(2),
      vatBYN: vat.toFixed(2),
      totalBYN: total.toFixed(2),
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
        <div className={styles.container}>
          <div className={styles.leftPanel}>
            <div className={styles.title}>{t("calculatorPage.title")}</div>
            <div className={styles.subtitle}>
            {t("calculatorPage.subtitle")}
            </div>
          </div>

          <div className={styles.rightPanel}>
            <input
              className={styles.input}
              placeholder={t("calculatorPage.input.engineVolume")}
              value={engineVolume}
              onChange={(e) => setEngineVolume(e.target.value)}
            />

            <input
              className={styles.input}
              type="date"
              placeholder={t("calculatorPage.input.releasDate")}
              value={releaseDate}
              onChange={(e) => setReleaseDate(e.target.value)}
            />

            <input
              className={styles.input}
              placeholder={t("calculatorPage.input.carPrice")}
              value={carPrice}
              onChange={(e) => setCarPrice(e.target.value)}
            />

            <div className={styles.flexContBut}>
              <label className={styles.labelText}>
                <input
                  type="checkbox"
                  checked={isPrivileged}
                  onChange={() => setIsPrivileged(!isPrivileged)}
                />
                {t("calculatorPage.checkbox")}
              </label>

              <button className={styles.button} onClick={calculate}>
              {t("calculatorPage.calculateButton")}
              </button>
            </div>

            {result && (
              <div className={styles.result}>
                <div>
                {t("results.duty")}{" "}
                  <span className={styles.link}>{result.dutyEUR} EUR</span>
                </div>
                <div>
                {t("results.excise")}{" "}
                  <span className={styles.link}>{result.exciseEUR} EUR</span>
                </div>
                <div>
                {t("results.vat")} <span className={styles.link}>{result.vatBYN} BYN</span>
                </div>
                <div>
                  <strong>
                  {t("results.total")}{" "}
                    <span className={styles.link}>{result.totalBYN} BYN</span>
                  </strong>
                </div>
              </div>
            )}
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

            <div className={styles.subtitleDecription}>{t("contactCalculator.questions")}</div>

            <div className={styles.labelTwo}>{t("contactCalculator.contactByPhone")}</div>
            <div className={styles.valueNum}>+375 (44) 535-00-52</div>

            <div className={styles.labelText}>{t("contactCalculator.orLeaveRequest")}</div>
            <button onClick={handleButtonClick} className={styles.buttonTwo}>{t("contactCalculator.leaveRequestButton")}</button>
            {isFormVisible && <BitrixForm isVisible={isFormVisible} />}
          </div>
        </div>
      </section>
    </>
  );
};
