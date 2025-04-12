import * as styles from "../../shared/styles/footer.css";
import icon from "../../assets/footerLogoWhite.svg";
import email from "../../assets/footer/streamline_gmail.png"
import phone from "../../assets/footer/lucide_phone.svg"
import inst from "../../assets/footer/iconoir_instagram.png"

export const Footer = () => {
  return (
    <footer className={styles.wrapper}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <span>
            <img src={icon} className={styles.logoIcon} alt="картинка" />
          </span>
          <span className={styles.logoText}>ЭльКонТранс Плюс</span>
        </div>
        <ul className={styles.mobilelist}>
              <li>Главная</li>
              <li>Услуги</li>
              <li>О нас</li>
              <li>Контакты</li>
              <li>Калькулятор</li>
            </ul>
            <div className={styles.main}>
        <div className={styles.privacy}>Политика конфиденциальности</div>
        <div className={styles.company}>ЧТУП «ЭльКонТранс плюс»</div>
        </div>
      </div>

      <div className={styles.wrapperTwo}>
        <div className={styles.center}>
          <div className={styles.column}>
            <div className={styles.columnTitle}>Навигация</div>
            <ul className={styles.list}>
              <li>Главная</li>
              <li>Услуги</li>
              <li>О нас</li>
              <li>Контакты</li>
              <li>Калькулятор</li>
            </ul>
          </div>

          <div className={styles.column}>
            <div className={styles.columnTitle}>Контакты</div>
            <ul className={styles.list}>
              <li>Тел.: +375 (44) 535-00-52</li>
              <li>Почта: elcontransplus@gmail.com</li>
              <li>УНП: 590723106</li>
            </ul>
            <ul className={styles.mobilelistgray}>
              <li>Тел.: +375 (44) 535-00-52</li>
              <li>Почта: elcontransplus@gmail.com</li>
              <li>УНП: 590723106</li>
            </ul>
            <div className={styles.icons}>
              <span><img src={phone} alt="phone" /></span>
              <span><img src={email} alt="email" /></span>
              <span><img src={inst} alt="inst" /></span>
            </div>
            
          </div>
          <div className={styles.mobilelistgray}>
            <div className={styles.privacy}>Политика конфиденциальности</div>
            <div className={styles.company}>ЧТУП «ЭльКонТранс плюс»</div>
            </div>
        </div>
      </div>
    </footer>
  );
};
