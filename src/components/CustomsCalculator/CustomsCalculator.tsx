import React, { useState } from 'react';
import * as styles from '../../shared/styles/calculator.css';

export const CustomsCalculator: React.FC = () => {
  const [personType, setPersonType] = useState<'individual' | 'company'>('individual');
  const [engineVolume, setEngineVolume] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [carPrice, setCarPrice] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    // Примерная формула: (объем / 10 + цена / 100)
    const volume = parseFloat(engineVolume);
    const price = parseFloat(carPrice);

    if (!isNaN(volume) && !isNaN(price)) {
      const cost = Math.round((volume / 10 + price / 100));
      setResult(cost);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftPanel}>
        <div className={styles.title}>Таможенный калькулятор</div>
        <div className={styles.subtitle}>Рассчитайте стоимость растаможки</div>
      </div>

      <div className={styles.rightPanel}>
        <div className={styles.title}>Я растаможиваю авто как:</div>
        <div className={styles.radioGroup}>
          <label className={styles.labelText}>
            <input
              type="radio"
              name="type"
              checked={personType === 'individual'}
              onChange={() => setPersonType('individual')}
            />
            Физическое лицо
          </label>
          <label className={styles.labelText}>
            <input
              type="radio"
              name="type"
              checked={personType === 'company'}
              onChange={() => setPersonType('company')}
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

        <button className={styles.button} onClick={calculate}>Рассчитать</button>

        {result !== null && (
          <div className={styles.result}>
            Итоговая стоимость: <span className={styles.link}>{result} BYN</span>
          </div>
        )}
      </div>
    </div>
  );
};
