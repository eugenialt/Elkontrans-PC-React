import { headerContainer, imageLogogContainer, logoTextHeader, numberTextHeader, textHeader, textHeaderContainer } from "../../shared/styles/header.css";
import headerLogo from "../../assets/headerLogo.svg"
export const Header = () => {
  return (
  <div className={headerContainer}>
    <div className={imageLogogContainer}>
   <img src={headerLogo} alt="Логотип" />
    <div className={logoTextHeader}>ЭльКонТранс Плюс</div>
    </div>
    <div className={textHeaderContainer}>
    <div className={textHeader}>Главная</div>
    <div className={textHeader}>Услуги</div>
    <div className={textHeader}>О нас</div>
    <div className={textHeader}>Контакты</div>
    </div>
    <div className={numberTextHeader}>+375 (00) 000-00-00</div>
  </div>
)
};
