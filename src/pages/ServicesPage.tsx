import * as styles from "../shared/styles/services.css";
import imageSectionOneOne from "../assets/services/imageSectionOne_one.png";
import imageSectionOneTwo from "../assets/services/imageSectionOne_two.png";
import imageSectionOneThree from "../assets/services/imageSectionOne_three.png";
import imageSectionTwoOne from "../assets/services/imageSectionTwo_one.png";
import imageSectionThreeOne from "../assets/services/imageSectionThree_one.png";
import imageSectionFoureOne from "../assets/services/imageSectionFour_one.png";
import imageSectionFoureTwo from "../assets/services/imageSectionFour_two.png";
import imageSectionOneMob from "../assets/services/imageSectionOneMobe_two.png";
import imageSectionTwoMob from "../assets/services/imageSectionTwoMobe_two.png";
import imageSectionThreeMob from "../assets/services/imageSectionThreeMobe_two.png";
import imageSectionFourMob from "../assets/services/imageSectionFourMobe_two.png";

export const ServicesPage = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <nav className={styles.nav}>
        <button
          onClick={() => scrollToSection("customs")}
          className={styles.navButton}
        >
          Оформление и сопровождение
        </button>
        <button
          onClick={() => scrollToSection("control")}
          className={styles.navButton}
        >
          Контроль и проверки
        </button>
        <button
          onClick={() => scrollToSection("logistics")}
          className={styles.navButton}
        >
          Логистика и складирование
        </button>
        <button
          onClick={() => scrollToSection("certification")}
          className={styles.navButton}
        >
          Сертификация и сборы
        </button>
      </nav>

      <div className={styles.wrapperNav}>
        <div className={styles.wrapperNavHome}>Главная</div>
        <div className={styles.wrapperNavStrel}> - </div>
        <div className={styles.wrapperNavNameLink}>Услуги</div>
      </div>

      <section id="customs" className={styles.container}>
        <div className={styles.customsWrapper}>
          <div className={styles.section}>
            <div className={styles.title}>
              Таможенное оформление и сопровождение
            </div>
            <div className={styles.imgGridMobile}>
              <img
                src={imageSectionOneMob}
                className={styles.imgSmall}
                alt="Текст"
              />
            </div>
            <div className={styles.subTitle}>
              Полный комплекс услуг по декларированию грузов и юридическому
              сопровождению на таможне.
            </div>
            <ul className={styles.ulContainer}>
              <li className={styles.ulTitle}>
                Оформление физических лиц – быстрый ввоз/вывоз личных вещей,
                посылок, авто.
              </li>
              <li className={styles.ulTitle}>
                Таможенное оформление – подготовка документов, расчёт платежей и
                подача деклараций.
              </li>
              <li className={styles.ulTitle}>
                Подтверждение таможенной стоимости – защита от завышенных
                платежей.
              </li>
              <li className={styles.ulTitle}>
                Аутсорсинг ВЭД – ведение внешнеэкономической деятельности "под
                ключ".
              </li>
            </ul>
            <a className={styles.linkStyle} href="#">
              Узнать стоимость
            </a>
          </div>

          <div className={styles.imageBlock}>
            <img
              src={imageSectionOneOne}
              className={styles.imgLarge}
              alt="Документы"
            />
            <div className={styles.imgGrid}>
              <img
                src={imageSectionOneTwo}
                className={styles.imgSmall}
                alt="Текст"
              />
              <img
                src={imageSectionOneThree}
                className={styles.imgSmall}
                alt="Обработка бумаг"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="control" className={styles.containerTwo}>
        <div className={styles.sectionTwo}>
          <div className={styles.title}>Контроль и проверки</div>
          <div className={styles.subTitle}>
            Профессиональное сопровождение при таможенных проверках и досмотрах.
          </div>
          <ul className={styles.ulContainer}>
            <li className={styles.ulTitle}>
              Таможенный досмотр – организация процедуры и минимизация задержек
              груза.
            </li>
            <li className={styles.ulTitle}>
              Таможенный аудит – проверка документов и законности операций для
              снижения рисков.
            </li>
          </ul>
          <a className={styles.linkStyle} href="#">
            Узнать стоимость
          </a>
        </div>
        <div className={styles.imageBlockTwo}>
          <img
            src={imageSectionTwoOne}
            className={styles.imgLarge}
            alt="Документы"
          />
        </div>
      </section>
      <div className={styles.imgGridMobile}>
        <img
          src={imageSectionTwoMob}
          className={styles.imgSmallMob}
          alt="Текст"
        />
      </div>

      <section id="logistics" className={styles.containerThree}>
        <div className={styles.sectionThree}>
          <div className={styles.imageBlock}>
            <img
              src={imageSectionThreeOne}
              className={styles.imgLarge}
              alt="Документы"
            />
          </div>

          <div className={styles.flexDiv}>
            <div className={styles.title}>Логистика и складирование</div>
            <div className={styles.subTitle}>
              Надежные решения для хранения и транспортировки грузов.
            </div>
            <ul className={styles.ulContainer}>
              <li className={styles.ulTitle}>
                Складские услуги – временное хранение на таможенных складах с
                соблюдением норм.
              </li>
              <li className={styles.ulTitle}>
                Транспортные услуги (экспедитора) – доставка, логистика,
                таможенное сопровождение грузов.
              </li>
            </ul>
            <a className={styles.linkStyle} href="#">
              Узнать стоимость
            </a>
          </div>
        </div>
      </section>
      <div className={styles.imgGridMobile}>
        <img
          src={imageSectionThreeMob}
          className={styles.imgSmallMob}
          alt="Текст"
        />
      </div>

      <section id="certification" className={styles.containerThree}>
        <div className={styles.sectionThree}>
          <div className={styles.imgGridFlex}>
            <img
              src={imageSectionFoureOne}
              className={styles.imgSmallFour}
              alt="Текст"
            />
            <img
              src={imageSectionFoureTwo}
              className={styles.imgSmallFour}
              alt="Обработка бумаг"
            />
          </div>

          <div className={styles.flexDivFour}>
            <div className={styles.title}>Сертификация и сборы</div>
            <div className={styles.subTitle}>
              Помощь в получении разрешительных документов и уплате обязательных
              платежей.
            </div>
            <ul className={styles.ulContainer}>
              <li className={styles.ulTitle}>
                Сертификация – оформление сертификатов соответствия и разрешений
                на ввоз.
              </li>
              <li className={styles.ulTitle}>
                Утилизационный сбор – расчет и оплата сбора для ввоза
                транспортных средств.
              </li>
            </ul>
            <a className={styles.linkStyle} href="#">
              Узнать стоимость
            </a>
          </div>
        </div>
        <div className={styles.imgGridMobile}>
          <img
            src={imageSectionFourMob}
            className={styles.imgSmall}
            alt="Текст"
          />
        </div>
      </section>
    </>
  );
};
