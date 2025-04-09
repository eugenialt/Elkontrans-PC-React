import { useTranslation } from "react-i18next";
import * as styles from "../languageSwitcher/languageSwitcher.css";

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const current = i18n.language as "ru" | "en";

  const changeLanguage = (lng: "ru" | "en") => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className={styles.switcherContainer}>
      <button
        className={[
          styles.button,
          current === "ru" ? styles.active : styles.inactive,
        ].join(" ")}
        onClick={() => changeLanguage("ru")}
      >
        ru
      </button>
      <button
        className={[
          styles.button,
          current === "en" ? styles.active : styles.inactive,
        ].join(" ")}
        onClick={() => changeLanguage("en")}
      >
        en
      </button>
    </div>
  );
};
