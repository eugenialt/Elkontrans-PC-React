import { useState } from "react";
import {
  burgerMenuAdaptive,
  headerContainer,
  headerContainertoNumber,
  headerMediaLogo,
  imageLogogContainer,
  logoTextHeader,
  numberTextHeader,
  textHeader,
  textHeaderContainer,
  mobileMenu,
  mobileMenuItem,
  mobileMenuOverlay,
  mobileMenuVisible,
  mobileMenuHidden,
  titleMenu,
} from "../../shared/styles/header.css";
import headerLogo from "../../assets/headerLogo.svg";
import burgerMenu from "../../assets/burgerMenu.svg";
import { LanguageSwitcher } from "../languageSwitcher/languageSwitcher";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import miniPhone from "../../assets/burgerMenu/mini_phone.png"
import minGmail from "../../assets/burgerMenu/mini_gmail.png"
import miniInst from "../../assets/burgerMenu/mini_instagram.png"

 

export const Header = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsMenuOpen(false); // закрыть меню после перехода
  };

  return (
    <div className={headerContainer}>
      <div className={imageLogogContainer}>
        <img className={headerMediaLogo} src={headerLogo} alt="Логотип" />
        <div onClick={() => handleNavigate("/")} className={logoTextHeader}>
          ЭльКонТранс Плюс
        </div>
      </div>

      <div className={textHeaderContainer}>
        <div onClick={() => handleNavigate("/")} className={textHeader}>
          {t("header.home")}
        </div>
        <div onClick={() => handleNavigate("/services")} className={textHeader}>
          {t("header.services")}
        </div>
        <div onClick={() => handleNavigate("/about")} className={textHeader}>
          {t("header.about")}
        </div>
        <div onClick={() => handleNavigate("/contact")} className={textHeader}>
          {t("header.contacts")}
        </div>
        <div
          onClick={() => handleNavigate("/calculator")}
          className={textHeader}
        >
          {t("header.calculator")}
        </div>
      </div>

      <div className={headerContainertoNumber}>
        <div className={numberTextHeader}>+375 (44) 535-00-52</div>
        <LanguageSwitcher />
        <div
          className={burgerMenuAdaptive}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <img className={burgerMenu} src={burgerMenu} alt="Меню" />
        </div>
      </div>

      {isMenuOpen && (
        <div
          className={`${mobileMenuOverlay} ${
            isMenuOpen ? mobileMenuVisible : mobileMenuHidden
          }`}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 24,
            }}
          >
            <div className={titleMenu}>Меню</div>
            <div className={burgerMenuAdaptive} onClick={toggleMenu}>
              <img className={burgerMenu} src={burgerMenu} alt="Закрыть" />
            </div>
          </div>

          <div>
            <div className={mobileMenu}>
              <div
                onClick={() => handleNavigate("/")}
                className={mobileMenuItem}
              >
                {t("header.home")}
              </div>
              <div
                onClick={() => handleNavigate("/services")}
                className={mobileMenuItem}
              >
                {t("header.services")}
              </div>
              <div
                onClick={() => handleNavigate("/about")}
                className={mobileMenuItem}
              >
                {t("header.about")}
              </div>
              <div
                onClick={() => handleNavigate("/contact")}
                className={mobileMenuItem}
              >
                {t("header.contacts")}
              </div>
              <div
                onClick={() => handleNavigate("/calculator")}
                className={mobileMenuItem}
              >
                {t("header.calculator")}
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: "8px",
              fontWeight: 300,
              fontFamily: "Moderustic",
              color: "#828282",
              display:"flex",
              alignItems:"center",
              flexDirection:"column",
            }}
          >
            <div>Тел.: +375 (44) 535-00-52</div>
            <div>Почта: telcontransplus@gmail.com</div>
            <div>г. Минск, ул. Тимирязева,114</div>

            <div style={{ display: "flex", gap: "8px",justifyContent:"center", marginTop: "12px" }}>
              <img src={miniPhone} alt="phone" />
              <img src={minGmail} alt="mail" />
              <img src={miniInst} alt="insta" />
            </div>

            <div style={{ marginTop: "10px", display: "flex", flexDirection:"column",alignItems:"center",}}>
              <a href="/privacy-policy" style={{ color: "#666"}}>
                Политика конфиденциальности
              </a>
              <div>ИП Lorem ipsum</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
