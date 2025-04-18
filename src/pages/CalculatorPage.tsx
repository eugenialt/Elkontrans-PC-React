import React, { useEffect, useState } from "react";
import * as styles from "../shared/styles/calculatorpage.css";
import logo from "../assets/calculator/logo.svg";
import dutyRates from "../config/dutyRates.json";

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

  return (
    <>
      <div className={styles.wrapperNav}>
        <div className={styles.wrapperNavHome}>Главная</div>
        <div className={styles.wrapperNavStrel}> - </div>
        <div className={styles.wrapperNavNameLink}>О нас</div>
      </div>

      <section id="certification" className={styles.containerThree}>
        <div className={styles.container}>
          <div className={styles.leftPanel}>
            <div className={styles.title}>Таможенный калькулятор РБ</div>
            <div className={styles.subtitle}>
              Учитывает пошлину, акциз, утильсбор, НДС и таможенный сбор
            </div>
          </div>

          <div className={styles.rightPanel}>
            <input
              className={styles.input}
              placeholder="Объем двигателя, в см³"
              value={engineVolume}
              onChange={(e) => setEngineVolume(e.target.value)}
            />

            <input
              className={styles.input}
              type="date"
              placeholder="Дата выпуска авто"
              value={releaseDate}
              onChange={(e) => setReleaseDate(e.target.value)}
            />

            <input
              className={styles.input}
              placeholder="Стоимость авто в EUR"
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
                Есть льготы (по Указу №140)
              </label>

              <button className={styles.button} onClick={calculate}>
                Рассчитать
              </button>
            </div>

            {result && (
              <div className={styles.result}>
                <div>
                  Пошлина:{" "}
                  <span className={styles.link}>{result.dutyEUR} EUR</span>
                </div>
                <div>
                  Акциз:{" "}
                  <span className={styles.link}>{result.exciseEUR} EUR</span>
                </div>
                <div>
                  НДС: <span className={styles.link}>{result.vatBYN} BYN</span>
                </div>
                <div>
                  <strong>
                    Итог:{" "}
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
              <div className={styles.titleLogo}>ЭльКонТранс Плюс</div>
              <div className={styles.description}>Таможенные услуги</div>
            </div>

            <div className={styles.subtitleDecription}>Остались вопросы?</div>

            <div className={styles.labelTwo}>Свяжитесь с нами по номеру:</div>
            <div className={styles.valueNum}>+375 (44) 535-00-52</div>

            <div className={styles.labelText}>или оставьте заявку онлайн</div>
            <button className={styles.buttonTwo}>Оставить заявку</button>
          </div>
        </div>
      </section>
    </>
  );
};
