import React from "react";
// import { useTranslation } from "react-i18next";
import secondBlockFoto from "../assets/home/secondBlockImage.png";
import {
  bigButton,
  bigText,
  blockGrayFirsSection,
  blueColor,
  cardHovered,
  cards,
  cardsNumber,
  cardsNumberHovered,
  cardsText,
  cardsTextHoverd,
  containerToblockGrayFirsSection,
  firstBlockSection,
  firstSectionContainer,
  homeSecondSection,
  homeSection,
  imageContainer,
  overlayBox,
  overlayText,
  overlayTitle,
  secondBlockSection,
  sectionThirdCards,
  textGray,
} from "../shared/styles/homeStyles.css";
import { useState } from "react";

const cardsData = [
  {
    number: "01",
    text: "Команда экспертов с глубокими знаниями в области таможенного дела",
  },
  {
    number: "02",
    text: "Решения, соответствующие потребностям каждого клиента",
  },
  {
    number: "03",
    text: "Оперативная работа с гарантией качества на всех этапах",
  },
];

export const HomePage: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      <section className={homeSection}>
        <div className={firstSectionContainer}>
          <div className={firstBlockSection}>
            <div className={bigText}>
              Все <span className={blueColor}>таможенные услуги —</span>
              от одного надёжного партнёра.
            </div>
            <div className={containerToblockGrayFirsSection}>
              <div className={blockGrayFirsSection}>
                <div className={textGray}>
                  Более чем 20-ти летний опыт работы
                </div>
              </div>
              <div className={blockGrayFirsSection}>
                <div className={textGray}>
                  Оказание услуг в сфере таможенного дела
                </div>
              </div>
              <div className={blockGrayFirsSection}>
                <div className={textGray}>
                  Надежный партнер в области таможни
                </div>
              </div>
              <button className={bigButton}>Оставить заявку</button>
            </div>
          </div>
          <div className={secondBlockSection}>
            <img src={secondBlockFoto} alt="картинка" />
          </div>
        </div>
      </section>

      <section className={homeSecondSection}>
        <div className={imageContainer}>
          <div className={overlayBox}>
            <h2 className={overlayTitle}>
              Более 20-ти лет упрощаем и оптимизируем таможенные процессы
            </h2>
            <p className={overlayText}>
              ЭльКонТранс — это надёжный партнёр в мире международной торговли.
              У нас трудятся высококвалифицированные специалисты, которые готовы
              прийти на помощь нашим клиентам в любой момент.
            </p>
          </div>
        </div>
      </section>

      <section className={sectionThirdCards}>
        <div style={{ display: "flex", gap: "20px" }}>
          {cardsData.map((card, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                className={`${cards} ${isHovered ? cardHovered : ""}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`${cardsNumber} ${
                    isHovered ? cardsNumberHovered : ""
                  }`}
                >
                  {card.number}
                </div>
                <div
                  className={`${cardsText} ${isHovered ? cardsTextHoverd : ""}`}
                >
                  {card.text}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
