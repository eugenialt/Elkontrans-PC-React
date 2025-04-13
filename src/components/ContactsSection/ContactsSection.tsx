import {
  info,
  label,
  text,
  title,
  wrapper,
} from "../../shared/styles/contactsSection.css";
import { Yandex } from "./Yandex";

export const ContactsSection = () => {
  return (
    <section className={wrapper}>
      <div className={info}>
        <h2 className={title}>Наши контакты</h2>

        <div className={label}>Адрес:</div>
        <div className={text}>
          г. Минск,
          <br />
          улица Тимирязева, 114
        </div>

        <div className={label}>Режим работы:</div>
        <div className={text}>Пн – Пт: с 8:00 до 18:00</div>
      </div>

      <Yandex />
    </section>
  );
};
