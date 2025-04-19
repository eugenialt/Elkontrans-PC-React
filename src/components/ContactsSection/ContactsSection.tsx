import { useTranslation } from "react-i18next";
import {
  info,
  label,
  text,
  title,
  wrapper,
} from "../../shared/styles/contactsSection.css";
import { Yandex } from "./Yandex";

export const ContactsSection = () => {
    const { t } = useTranslation();
  return (
    <section className={wrapper}>
      <div className={info}>
        <h2 className={title}>{t("contacts.title")}</h2>

        <div className={label}>{t("contacts.addressLabel")}</div>
        <div className={text}>
        {t("contacts.address")}
          <br />
          {t("contacts.toAdress")}
        </div>

        <div className={label}>  {t("contacts.workingHoursLabel")}</div>
        <div className={text}>{t("contacts.workingHours")}</div>
      </div>

      <Yandex />
    </section>
  );
};
