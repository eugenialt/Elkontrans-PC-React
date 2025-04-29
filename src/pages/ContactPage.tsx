import {
  container,
  contactBlock,
  heading,
  label,
  value,
  button,
  imgContainer,
  icon,
  containerImg,
  labelTwo,
  valueNum,
  wrapperNavHome,
  wrapperNavNameLink,
  wrapperNav,
  containerYan,
  imageContBlock,
  imageContImg,
  valueOne,
} from "../shared/styles/contact.css";
import picture from "../assets/kontacts/pic.png";
import email from "../assets/footer/streamline_gmail.png";
import inst from "../assets/footer/iconoir_instagram.png";
import { Yandex } from "../components/ContactsSection/Yandex";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { BitrixForm } from "../components/BitrixForm/BitrixForm";

export const ContactPage = () => {
  const { t } = useTranslation();
  const [isFormVisible, setFormVisible] = useState(false);

  const handleButtonClick = () => {
    setFormVisible(true);
  };

  return (
    <>
      <div className={wrapperNav}>
        <div className={wrapperNavHome}>{t("navigationPage.home")}</div>
        <div className={wrapperNavNameLink}> - </div>
        <div className={wrapperNavNameLink}>{t("contact")}</div>
      </div>
      <div className={container}>
        <div className={contactBlock}>
          <div className={containerImg}>
            <div className={heading}>{t("sectionsContact.social")}</div>
            <div>
              <div className={label}>{t("sectionsContact.emailLabel")}</div>
              <div className={imgContainer}>
                <img src={email} className={icon} alt="имейл" />
                <div className={value}>elcontransplus@gmail.com</div>
              </div>
            </div>
            <div>
              <div className={label}>{t("sectionsContact.instagramLabel")}</div>
              <div className={imgContainer}>
                <img src={inst} className={icon} alt="имейл" />
                <div className={value}>@elkontransplus</div>
              </div>
            </div>
          </div>

          <div className={containerImg}>
            <div className={heading}>{t("sectionsContact.addressHeader")}</div>
            <div>
              <div className={label}>{t("sectionsContact.addressLabel")}</div>
              <div className={valueOne}>{t("sectionsContact.addressValue")}</div>
              <div className={value}>{t("sectionsContact.addressValueTwo")}</div>
            </div>
            <div>
              <div className={label}>{t("sectionsContact.scheduleLabel")}</div>
              <div className={value}>{t("sectionsContact.scheduleWeek")}</div>
              <div className={value}>
                {t("sectionsContact.scheduleWeekend")}
              </div>
            </div>
          </div>

          <div className={heading}>{t("sectionsContact.contactUs")}</div>
          <div>
            <div className={labelTwo}>{t("sectionsContact.byPhone")}</div>
            <div className={valueNum}>+375 (44) 535-00-52</div>
          </div>
          <div className={labelTwo}>{t("sectionsContact.orOnline")}</div>
          <button onClick={handleButtonClick} className={button}>
            {t("sectionsContact.submitButton")}
          </button>
          {isFormVisible && <BitrixForm isVisible={isFormVisible} />}
        </div>

        <div className={imageContBlock}>
          <img className={imageContImg} src={picture} alt="visual" />
        </div>
      </div>
      <div className={containerYan}>
        <Yandex />
      </div>
    </>
  );
};
