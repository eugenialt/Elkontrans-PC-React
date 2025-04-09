import React from "react";
// import { useTranslation } from "react-i18next";
import secondBlockFoto from "../assets/home/secondBlockImage.png";
import {
  bigButton,
  bigText,
  blockGrayFirsSection,
  blueColor,
  containerToblockGrayFirsSection,
  firstBlockSection,
  firstSectionContainer,
  homeSection,
  secondBlockSection,
  textGray,
} from "../shared/styles/homeStyles.css";

export const HomePage: React.FC = () => {
  return (
    <section className={homeSection}>
      <div className={firstSectionContainer}>
        <div className={firstBlockSection}>
          <div className={bigText}>
            Все <span className={blueColor}>таможенные услуги —</span>
            от одного надёжного партнёра.
          </div>
          <div className={containerToblockGrayFirsSection}>
            <div className={blockGrayFirsSection}>
              <div className={textGray}>Более чем 20-ти летний опыт работы</div>
            </div>
            <div className={blockGrayFirsSection}>
              <div className={textGray}>
                Оказание услуг в сфере таможенного дела
              </div>
            </div>
            <div className={blockGrayFirsSection}>
              <div className={textGray}>Надежный партнер в области таможни</div>
            </div>
            <button className={bigButton}>Оставить заявку</button>
          </div>
         
        </div>
        <div className={secondBlockSection}>
          <img src={secondBlockFoto} alt="картинка" />
        </div>
      </div>
    
    </section>
  );
};
