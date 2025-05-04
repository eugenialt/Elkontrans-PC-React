import * as styles from "../../shared/styles/footer.css";
import icon from "../../assets/footerLogoWhite.svg";
import email from "../../assets/footer/streamline_gmail.png";
import phone from "../../assets/footer/lucide_phone.svg";
import inst from "../../assets/footer/iconoir_instagram.png";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export const Footer = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);
    window.scrollTo(0, 0); 
  };
  return (
    <div className="">
    <footer className={styles.wrapper}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <span>
            <img
              src={icon}
              className={styles.logoIcon}
              alt={t("footer.logoAlt")}
            />
          </span>
          <span onClick={() => handleNavigate("/")} className={styles.logoText}>
            {t("footer.logoText")}
          </span>
        </div>
        <ul className={styles.mobilelist}>
          <li onClick={() => handleNavigate("/")}>{t("footer.Home")}</li>
          <li onClick={() => handleNavigate("/services")}>
            {t("footer.Services")}
          </li>
          <li onClick={() => handleNavigate("/about")}>
            {t("footer.AboutUs")}
          </li>
          <li onClick={() => handleNavigate("/contact")}>
            {t("footer.Contacts")}
          </li>
          <li onClick={() => handleNavigate("/calculator")}>
            {t("footer.Calculator")}
          </li>
        </ul>
        <div className={styles.main}>
          <div className={styles.privacy}>{t("footer.privacy")}</div>
          <div className={styles.company}>{t("footer.company")}</div>
        </div>
      </div>

      <div className={styles.wrapperTwo}>
        <div className={styles.center}>
          <div className={styles.column}>
            <div className={styles.columnTitle}>{t("footer.navigation")}</div>
            <ul className={styles.list}>
              <li onClick={() => handleNavigate("/")}>{t("footer.Home")}</li>
              <li onClick={() => handleNavigate("/services")}>
                {t("footer.Services")}
              </li>
              <li onClick={() => handleNavigate("/about")}>
                {t("footer.AboutUs")}
              </li>
              <li onClick={() => handleNavigate("/contact")}>
                {t("footer.Contacts")}
              </li>
              <li onClick={() => handleNavigate("/calculator")}>
                {t("footer.Calculator")}
              </li>
            </ul>
          </div>

          <div className={styles.column}>
            <div className={styles.columnTitle}>{t("footer.contacts")}</div>
            <ul className={styles.list}>
              <li>{t("footer.phone")}</li>
              <li>{t("footer.email")}</li>
              <li>{t("footer.unp")}</li>
            </ul>
            <ul className={styles.mobilelistgray}>
              <li>{t("footer.phone")}</li>
              <li>{t("footer.email")}</li>
              <li>{t("footer.unp")}</li>
            </ul>
            <div className={styles.icons}>
              <span>
                <img src={phone} alt="phone" />
              </span>
              <span>
                <img src={email} alt="email" />
              </span>
              <span>
                <img src={inst} alt="inst" />
              </span>
            </div>
          </div>
          <div className={styles.mobilelistgray}>
            <div className={styles.privacy}>{t("footer.privacy")}</div>
            <div className={styles.company}>{t("footer.company")}</div>
          </div>
        </div>
      </div>
    </footer>
     <p className={styles.lensySt}>© Made by Lensi Studio</p>
    </div>
  );
};
