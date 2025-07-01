import React from "react";
import { useTranslation } from "react-i18next";
import secondBlockFoto from "../assets/home/secondBlockImage.png";
import { CustomsCalculator } from "../components/CustomsCalculator/CustomsCalculator";
import star from "../assets/home/stars.svg";
import imageONE from "../assets/services/imageSectionOne_OneOne.svg";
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
  cardNumberWhite,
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
  starImg,
  text,
  textGray,
  textNameFirst,
  textSection,
  thirdWrapp,
  wrapper,
} from "../shared/styles/homeStyles.css";
import { useState } from "react";
import { ContactsSection } from "../components/ContactsSection/ContactsSection";
import { BitrixForm } from "../components/BitrixForm/BitrixForm";
import { useNavigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

export const HomePage: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const { t } = useTranslation();

  const cardsData = [
    { number: "01", text: t("home.cards.01") },
    { number: "02", text: t("home.cards.02") },
    { number: "03", text: t("home.cards.03") },
  ];

  const services = [
    { id: "01", title: t("home.servicesList.01"), image: imageONE },
    { id: "02", title: t("home.servicesList.02") },
    { id: "03", title: t("home.servicesList.03") },
    { id: "04", title: t("home.servicesList.04") },
  ];

  const reviews = [
    {
      name: t("reviews.anna.name"),
      location: t("reviews.anna.location"),
      rating: 5.0,
      time: t("reviews.anna.time"),
      city: t("reviews.anna.city"),
      text: t("reviews.anna.text"),
    },
    {
      name: t("reviews.viktor.name"),
      location: t("reviews.viktor.location"),
      rating: 4.0,
      time: t("reviews.viktor.time"),
      city: t("reviews.viktor.city"),
      text: t("reviews.viktor.text"),
    },
    {
      name: t("reviews.elena.name"),
      location: t("reviews.elena.location"),
      rating: 5.0,
      time: t("reviews.elena.time"),
      city: t("reviews.elena.city"),
      text: t("reviews.elena.text"),
    },
    {
      name: t("reviews.aleksei.name"),
      location: t("reviews.aleksei.location"),
      rating: 5.0,
      time: t("reviews.aleksei.time"),
      city: t("reviews.aleksei.city"),
      text: t("reviews.aleksei.text"),
    },
  ];

  const next = () => {
    setIndex((prev) => (prev + 1 < reviews.length ? prev + 1 : prev));
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
  };

  const [isFormVisible, setFormVisible] = useState(false);

  const handleButtonClick = () => {
    setFormVisible(true);
  };

  return (
    <>
    <HelmetProvider>
       <title>Таможенные услуги </title>
       <meta
          name="description"
          content="Профессиональные таможенные услуги, оформление грузов, логистика и сопровождение."
        />
        <meta name="keywords" content="ельконтранс, elkontrans, транспортная компания, логистика, грузоперевозки Беларусь, логистика Минск, logistics Belarus, transport company Belarus"></meta>
      <section className={homeSection}>
        <div className={firstSectionContainer}>
          <div className={firstBlockSection}>
            <div className={bigText}>
              {t("home.all")}{" "}
              <span className={blueColor}>{t("home.customs_services")}</span>
              {t("home.one_available")}
            </div>
            <div className={containerToblockGrayFirsSection}>
              <div className={blockGrayFirsSection}>
                <div className={textGray}>{t("home.experience")}</div>
              </div>
              <div className={blockGrayFirsSection}>
                <div className={textGray}>{t("home.services_offered")}</div>
              </div>
              <div className={blockGrayFirsSection}>
                <div className={textGray}>{t("home.service_partner")}</div>
              </div>
              
            </div>
            <button className={bigButton} onClick={handleButtonClick}>
              {t("button.bid")}
              </button>

              {isFormVisible && <BitrixForm isVisible={isFormVisible} />} 
          </div>
          <div className={secondBlockSection}>
            <img
              className={secondBlockFotoFirst}
              src={secondBlockFoto}
              alt="картинка"
            />
          </div>
        </div>
      </section>

      <section className={homeSecondSection}>
        <div className={imageContainer}>
          <div className={overlayBox}>
            <h2 className={overlayTitle}>{t("home.experienceTwo.title")}</h2>
            <p className={overlayText}>{t("home.experienceTwo.text")}</p>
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
            <div className={textNameFirst}>{t("home.services.title")}</div>
            <div className={linkTextName}>{t("home.services.link")}</div>
          </div>
          <div className={textSection}>{t("home.services.description")}</div>
        </div>

        <div className={grid}>
          {services.map((service, index) => {
            const isWide = index === 0 || index === 3;
            const isImageCard = index === 0;

            const navigate = useNavigate();

            const handleCardClick = () => {
              navigate(`/services#${service.id}`);
            };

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
                onClick={handleCardClick} 
              >
                <div className={cardContent}>
                  <span
                    className={`${cardNumber} ${
                      isImageCard ? cardNumberWhite : ""
                    }`}
                  >
                    {service.id}
                  </span>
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
          <div className={heading}>{t("home.head.heidingSectionFive")}</div>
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
          style={{ transform: `translateX(-${index * 296}px)` }}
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
                      <img src={star} alt="звезда" className={starImg} />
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
      </HelmetProvider>
    </>
  );
};
