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
import { useTranslation } from "react-i18next";

export const ServicesPage = () => {
    const { t } = useTranslation();
  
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
           {t("navigation.customs")}
        </button>
        <button
          onClick={() => scrollToSection("control")}
          className={styles.navButton}
        >
         {t("navigation.control")}
        </button>
        <button
          onClick={() => scrollToSection("logistics")}
          className={styles.navButton}
        >
          {t("navigation.logistics")}
        </button>
        <button
          onClick={() => scrollToSection("certification")}
          className={styles.navButton}
        >
          {t("navigation.certification")}
        </button>
      </nav>

      <div className={styles.wrapperNav}>
        <div className={styles.wrapperNavHome}> {t("breadcrumbs.home")}</div>
        <div className={styles.wrapperNavStrel}> - </div>
        <div className={styles.wrapperNavNameLink}>{t("breadcrumbs.services")}</div>
      </div>

      <section id="customs" className={styles.container}>
        <div className={styles.customsWrapper}>
          <div className={styles.section}>
            <div className={styles.title}>
            {t("sections.customs.title")}
            </div>
            <div className={styles.imgGridMobile}>
              <img
                src={imageSectionOneMob}
                className={styles.imgSmall}
                alt="Текст"
              />
            </div>
            <div className={styles.subTitle}>
            {t("sections.customs.subtitle")}
            </div>
            <ul className={styles.ulContainer}>
              <li className={styles.ulTitle}>
              {t("sections.points.customs")}
              </li>
              <li className={styles.ulTitle}>
              {t("sections.points.customs_declaration")}
              </li>
              <li className={styles.ulTitle}>
              {t("sections.points.customs_value")}
              </li>
              <li className={styles.ulTitle}>
              {t("sections.points.outsourcing_foreign_trade")}
              </li>
            </ul>
            <a className={styles.linkStyle} href="#">
            {t("sections.button")}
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
          <div className={styles.title}>{t("sections.control.title")}</div>
          <div className={styles.subTitle}>
          {t("sections.control.subtitle")}
          </div>
          <ul className={styles.ulContainer}>
            <li className={styles.ulTitle}>
            {t("sections.control.pointsOne")}
            </li>
            <li className={styles.ulTitle}>
            {t("sections.control.pointsTwo")}
            </li>
          </ul>
          <a className={styles.linkStyle} href="#">
          {t("sections.button")}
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
            <div className={styles.title}>{t("sections.logistics.title")}</div>
            <div className={styles.subTitle}>
            {t("sections.logistics.subtitle")}
            </div>
            <ul className={styles.ulContainer}>
              <li className={styles.ulTitle}>
              {t("sections.logistics.pointsOne")}
              </li>
              <li className={styles.ulTitle}>
              {t("sections.logistics.pointsTwo")}
              </li>
            </ul>
            <a className={styles.linkStyle} href="#">
            {t("sections.button")}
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
            <div className={styles.title}> {t("sections.certification.title")}</div>
            <div className={styles.subTitle}>
            {t("sections.certification.subtitle")}
            </div>
            <ul className={styles.ulContainer}>
              <li className={styles.ulTitle}>
              {t("sections.certification.pointsOne")}
              </li>
              <li className={styles.ulTitle}>
              {t("sections.certification.pointsTwo")}
              </li>
            </ul>
            <a className={styles.linkStyle} href="#">
            {t("sections.button")}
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
