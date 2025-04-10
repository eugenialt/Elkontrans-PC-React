import React from "react";
// import { useTranslation } from "react-i18next";
import secondBlockFoto from "../assets/home/secondBlockImage.png";
import {
  bigButton,
  bigText,
  blockGrayFirsSection,
  blueColor,
  card,
  cardContent,
  cardHovered,
  cardNumber,
  cards,
  cardsNumber,
  cardsNumberHovered,
  cardsText,
  cardsTextHoverd,
  cardText,
  cardWide,
  cardWithImage,
  containerToblockGrayFirsSection,
  firstBlockSection,
  firstSectionContainer,
  fourSectionServices,
  fourSectionServicesContainerLittle,
  fourSectionServicesContainerMain,
  grid,
  homeSecondSection,
  homeSection,
  imageContainer,
  linkTextName,
  overlayBox,
  overlayText,
  overlayTitle,
  secondBlockSection,
  sectionThirdCards,
  textGray,
  textNameFirst,
  textSection,
} from "../shared/styles/homeStyles.css";
import { useState } from "react";
// import servisecImage from "../assets/home/first services.png"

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

const services = [
  {
    id: "01",
    title: "Таможенное оформление и сопровождение",
    image: "",
  },
  {
    id: "02",
    title: "Контроль и проверки",
  },
  {
    id: "03",
    title: "Логистика и складирование",
  },
  {
    id: "04",
    title: "Сертификация и дополнительные сборы",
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

      <section className={fourSectionServices}>
        <div className={fourSectionServicesContainerMain}>
          <div className={fourSectionServicesContainerLittle}>
            <div className={textNameFirst}>Услуги</div>
            <div className={linkTextName}>Узнать подробнее</div>
          </div>
          <div className={textSection}>
            Мы предоставляем полный спектр таможенных услуг — от оформления и
            контроля до логистики и сертификации. Работайте спокойно, а всю
            бюрократию мы берём на себя.
          </div>
        </div>

        <div className={grid}>
          {services.map((service, index) => {
            const isWide = index === 0 || index === 3;
            const isImageCard = index === 0;

            return (
              <div
                key={service.id}
                className={`${card} ${isWide ? cardWide : ""} ${
                  isImageCard ? cardWithImage : ""
                }`}
                style={
                  isImageCard
                    ? { backgroundImage: `url(${service.image})` }
                    : {}
                }
              >
                <div className={cardContent}>
                  <span className={cardNumber}>{service.id}</span>
                  <div className={cardText}>{service.title}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className={fourSectionServices}>
        <div className={fourSectionServicesContainerMain}>
          <div className={fourSectionServicesContainerLittle}>
            <div className={textNameFirst}>Таможенный калькулятор</div>
            <div className={linkTextName}>Рассчитайте стоимость растаможки</div>
          </div>

        </div>
        </section>
    </>
  );
};
