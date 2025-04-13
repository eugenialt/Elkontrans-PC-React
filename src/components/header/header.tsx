import { burgerMenuAdaptive, headerContainer, headerContainertoNumber, headerMediaLogo, imageLogogContainer, logoTextHeader, numberTextHeader, textHeader, textHeaderContainer } from "../../shared/styles/header.css";
import headerLogo from "../../assets/headerLogo.svg"
import burgerMenu from "../../assets/burgerMenu.svg"
import { LanguageSwitcher } from '../languageSwitcher/languageSwitcher';
import { useTranslation } from 'react-i18next';
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleClickToServices = () => {
    navigate("/services");
  };

  const handleClickToHome = () => {
    navigate("/");
  };

  const handleClickToAbout = () => {
    navigate("/about");
  };

  const handleClickToContact = () => {
    navigate("/contact");
  };

  const handleClickToCalculator = () => {
    navigate("/calculator");
  };
  return (
  <div className={headerContainer}>
    <div className={imageLogogContainer}>
   <img className={headerMediaLogo} src={headerLogo} alt="Логотип" />
    <div onClick={handleClickToHome} className={logoTextHeader}>ЭльКонТранс Плюс</div>
    </div>
    <div className={textHeaderContainer}>
    <div onClick={handleClickToHome} className={textHeader}>{t('header.home')}</div>
    <div onClick={handleClickToServices} className={textHeader}>{t('header.services')}</div>
    <div onClick={handleClickToAbout} className={textHeader}>{t('header.about')}</div>
    <div onClick={handleClickToContact} className={textHeader}>{t('header.contacts')}</div>
    <div onClick={handleClickToCalculator} className={textHeader}>{t('header.calculator')}</div>
    </div>
    <div className={headerContainertoNumber}>
    <div className={numberTextHeader}>+375 (44) 535-00-52</div>
    <div>
      <LanguageSwitcher />
    </div>
    <div className={burgerMenuAdaptive}>
    <img className={burgerMenu} src={burgerMenu} alt="Меню" />
    </div>
    </div>
  </div>
)
};
