import React, { useState } from "react";
import * as styles from "../shared/styles/calculatorpage.css";
import logo from "../assets/calculator/logo.svg";

export const CalculatorPage: React.FC = () => {
  const [personType, setPersonType] = useState<"individual" | "company">(
    "individual"
  );
  const [engineVolume, setEngineVolume] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [carPrice, setCarPrice] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const volume = parseFloat(engineVolume);
    const price = parseFloat(carPrice);

    if (!isNaN(volume) && !isNaN(price)) {
      const cost = Math.round(volume / 10 + price / 100);
      setResult(cost);
    }
  };

  return (
    <>
    <div className={styles.wrapperNav}>
            <div className={styles.wrapperNavHome}>Главная</div>
            <div className={styles.wrapperNavStrel}> - </div>
            <div className={styles.wrapperNavNameLink}>О нас</div>
          </div>
    
    <section id="certification" className={styles.containerThree}>
      <div className={styles.imageBlock}>
        <div className={styles.container}>
          <div className={styles.leftPanel}>
            <div className={styles.title}>Таможенный калькулятор</div>
            <div className={styles.subtitle}>
              Рассчитайте стоимость растаможки
            </div>
          </div>

          <div className={styles.titleBlack}>Я растаможиваю авто как:</div>
          <div className={styles.radioGroup}>
            <label className={styles.labelText}>
              <input
                type="radio"
                name="type"
                checked={personType === "individual"}
                onChange={() => setPersonType("individual")}
              />
              Физическое лицо
            </label>
            <label className={styles.labelText}>
              <input
                type="radio"
                name="type"
                checked={personType === "company"}
                onChange={() => setPersonType("company")}
              />
              Юридическое лицо
            </label>
          </div>

          <input
            className={styles.input}
            placeholder="Объем двигателя, в см³"
            value={engineVolume}
            onChange={(e) => setEngineVolume(e.target.value)}
          />

          <input
            className={styles.input}
            placeholder="Дата выпуска авто"
            value={releaseDate}
            onChange={(e) => setReleaseDate(e.target.value)}
          />

          <input
            className={styles.input}
            placeholder="Стоимость ввозимого авто"
            value={carPrice}
            onChange={(e) => setCarPrice(e.target.value)}
          />

          <button className={styles.button} onClick={calculate}>
            Рассчитать
          </button>

          {result !== null && (
            <div className={styles.result}>
              Итоговая стоимость:{" "}
              <span className={styles.link}>{result} BYN</span>
            </div>
          )}
        </div>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.flexDivFour}>
          <div className={styles.flexContainerOne}>
            <img src={logo} alt="calculate" className={styles.containerLogo} />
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
