import { useTranslation } from "react-i18next";
import {
  divAdd,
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
          <div className={divAdd}>
            {t("contacts.address")}
            <br />
            {t("contacts.toAdress")}
            <br />
          </div>
          <div className="">
            {t("contacts.addressM")}
            <br />
            {t("contacts.toAdressTwo")}
          </div>
        </div>

        <div className={label}> {t("contacts.workingHoursLabel")}</div>
        <div className={text}>{t("contacts.workingHours")}</div>
      </div>

      <Yandex />
    </section>
  );
};
