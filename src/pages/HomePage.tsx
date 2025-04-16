import React from "react";
// import { useTranslation } from "react-i18next";
import secondBlockFoto from "../assets/home/secondBlockImage.png";
import { CustomsCalculator } from "../components/CustomsCalculator/CustomsCalculator";
import imageONE from "../assets/services/imageSectionOne_OneOne.svg"
import {
  arrowButton,
  arrowNext,
  bigButton,
  bigText,
  blockGrayFirsSection,
  blueColor,
  card,
  cardContent,
  cardHovered,
  cardnew,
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
  firstWrapp,
  fourSectionServices,
  fourSectionServicesContainerLittle,
  fourSectionServicesContainerMain,
  grid,
  headerRow,
  heading,
  homeSecondSection,
  homeSection,
  imageContainer,
  linkTextName,
  list,
  location,
  name,
  navButtons,
  overlayBox,
  overlayText,
  overlayTitle,
  rating,
  ratingLeft,
  ratingTime,
  ratingValue,
  secondBlockFotoFirst,
  secondBlockSection,
  secondWrapp,
  sectionThirdCards,
  sectionThirdCardsStyle,
  text,
  textGray,
  textNameFirst,
  textSection,
  thirdWrapp,
  wrapper,
} from "../shared/styles/homeStyles.css";
import { useState } from "react";
import { ContactsSection } from "../components/ContactsSection/ContactsSection";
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
    image: imageONE,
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

const reviews = [
  {
    name: "Анна",
    location: "Минск",
    rating: 5.0,
    time: "5 часов",
    city: "минск",
    text: "Потрясающий сервис! Все вопросы по оформлению таможенной документации были решены оперативно и профессионально. Сотрудники компании действительно знают своё дело.",
  },
  {
    name: "Виктор",
    location: "Гомель",
    rating: 4.0,
    time: "1 день",
    city: "минск",
    text: "Четкая работа, минимум бумажной волокиты, всегда помогают с оформлением сложных грузов. Цены адекватные, сроки соблюдают.",
  },
  {
    name: "Елена",
    location: "Брест",
    rating: 5.0,
    time: "3 дня",
    city: "минск",
    text: "Я впечатлена уровнем компетентности команды! Отличная консультация по всем вопросам и своевременная помощь. Рекомендую!",
  },
  {
    name: "Алексей",
    location: "Витебск",
    rating: 5.0,
    time: "2 дня",
    city: "минск",
    text: "Услуги были оказаны на высшем уровне: документы оформили быстро, без лишней волокиты. Очень доволен сотрудничеством.",
  },
];

export const HomePage: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1 < reviews.length ? prev + 1 : prev));
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
  };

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
            <img className={secondBlockFotoFirst} src={secondBlockFoto} alt="картинка" />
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
        <div className={sectionThirdCardsStyle}>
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
        <CustomsCalculator />
      </section>

      <div className={wrapper}>
        <div className={headerRow}>
          <div className={heading}>Отзывы о нас</div>
          <div className={navButtons}>
            <button className={arrowButton} onClick={prev}>
              ←
            </button>
            <button className={arrowNext} onClick={next}>
              →
            </button>
          </div>
        </div>
        <div
          className={list}
          style={{ transform: `translateX(-${index * 296}px)` }} // 280px card + 16px gap
        >
          {reviews.map((review, i) => (
            <div className={cardnew} key={i}>
              <div className={firstWrapp}>
                <div className={secondWrapp}>
                  <div className={name}>{review.name}</div>
                  <div className={location}>{review.city}</div>
                </div>
                <div className={thirdWrapp}>
                  <div className={rating}>
                    <div className={ratingLeft}>
                      <span className={rating}>★</span>
                      <span className={ratingValue}>
                        {review.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <span className={ratingTime}>{review.time}</span>
                </div>
              </div>

              <div className={text}>{review.text}</div>
            </div>
          ))}
        </div>
      </div>

      <section>
        <ContactsSection />
      </section>
    </>
  );
};
