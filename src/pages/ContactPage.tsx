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
} from "../shared/styles/contact.css";
import picture from "../assets/kontacts/pic.png";
import email from "../assets/footer/streamline_gmail.png";
import inst from "../assets/footer/iconoir_instagram.png";
import { Yandex } from "../components/ContactsSection/Yandex";

export const ContactPage = () => {
  return (
    <>
      <div className={wrapperNav}>
        <div className={wrapperNavHome}>Главная</div>
        <div className={wrapperNavNameLink}> - </div>
        <div className={wrapperNavNameLink}>Контакты</div>
      </div>
      <div className={container}>
        <div className={contactBlock}>
          <div className={containerImg}>
            <div className={heading}>Социальные сети</div>
            <div>
              <div className={label}>Электронная почта:</div>
              <div className={imgContainer}>
                <img src={email} className={icon} alt="имейл" />
                <div className={value}>elcontransplus@gmail.com</div>
              </div>
            </div>
            <div>
              <div className={label}>Инстаграм:</div>
              <div className={imgContainer}>
                <img src={inst} className={icon} alt="имейл" />
                <div className={value}>@elkontransplus</div>
              </div>
            </div>
          </div>

          <div className={containerImg}>
            <div className={heading}>Адрес и режим работы</div>
            <div>
              <div className={label}>Адрес:</div>
              <div className={value}>г. Минск, ул. Тимирязева, 114</div>
            </div>
            <div>
              <div className={label}>Режим работы:</div>
              <div className={value}>Пн - Пт: с 8:00 до 18:00</div>
              <div className={value}>Сб - Вс: выходные дни</div>
            </div>
          </div>

          <div className={heading}>Свяжитесь с нами</div>
          <div>
            <div className={labelTwo}>Оставьте заявку по номеру:</div>
            <div className={valueNum}>+375 (44) 535-00-52</div>
          </div>
          <div className={labelTwo}>или сделайте это онлайн:</div>
          <button className={button}>Оставить заявку</button>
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
