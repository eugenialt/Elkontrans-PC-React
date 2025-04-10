import { FC } from 'react';
import * as styles from '../../shared/styles/contactsSection.css';

export const ContactsSection: FC = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.info}>
        <h2 className={styles.title}>Наши контакты</h2>
        <div className={styles.label}>Адрес:</div>
        <div className={styles.text}>г. Минск,<br />улица Тимирязева, 114</div>
        <div className={styles.label}>Режим работы:</div>
        <div className={styles.text}>Пн - Пт: с 8:00 до 18:00</div>
      </div>

      <div className={styles.map}>
        <iframe
          src="https://yandex.ru/map-widget/v1/?um=constructor%3A9bff2d62e22c1bfc5fa4c99b2f4325e01d35e7e10b479d8825ec3ef67f40ab71&amp;source=constructor"
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
};
