import * as styles from "../shared/styles/aboutPage.css";
import imageSectionOne from "../assets/about/imageSectionOne_one.png";
import imageSectionTwoTwo from "../assets/about//imageSectionTwo_one.svg";
import imageSetionOneMob from "../assets/about/imageSectionOnePhone_one.png";
import { useTranslation } from "react-i18next";

export const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <>
      <div className={styles.wrapperNav}>
        <div className={styles.wrapperNavHome}> {t("navigationPage.home")}</div>
        <div className={styles.wrapperNavStrel}> - </div>
        <div className={styles.wrapperNavNameLink}>
          {t("navigationPage.about")}
        </div>
      </div>

      <div className={styles.ContainerTologo}>
        <div className={styles.WrapperToLogo}>
          <div className={styles.subTitlelogo}>{t("intro.subtitle")}</div>
          <div className={styles.logoText}>{t("intro.title")}</div>
        </div>
        <div className={styles.logoTextDiscr}>{t("intro.description")}</div>
      </div>

      <section id="control" className={styles.containerTwo}>
        <div className={styles.imgGridMobile}>
          <img
            src={imageSetionOneMob}
            className={styles.imgSmallMob}
            alt="Текст"
          />
        </div>
        <div className={styles.sectionTwo}>
          <div className={styles.title}>{t("team.title")}</div>
          <div className={styles.subTitle}>{t("team.description")}</div>
        </div>
        <div className={styles.imageBlock}>
          <img
            src={imageSectionOne}
            className={styles.imgLarge}
            alt="Документы"
          />
        </div>
      </section>

      <section id="certification" className={styles.containerThree}>
        <div className={styles.imageBlock}>
          <img
            src={imageSectionTwoTwo}
            className={styles.imgLarge}
            alt="Документы"
          />
        </div>

        <div className={styles.flexDivFour}>
          <div className={styles.title}>{t("today.title")}</div>
          <div className={styles.subTitle}></div>
          <ul className={styles.ulContainer}>
            <li className={styles.ulTitle}>{t("today.points")}</li>
            <li className={styles.ulTitle}>{t("today.pointsOne")}</li>
            <li className={styles.ulTitle}>{t("today.pointsTwo")}</li>
            <li className={styles.ulTitle}>{t("today.pointsTree")} </li>
          </ul>
        </div>
      </section>

      <div className={styles.imgGridMobileTwo}>
          <img
            src={imageSectionTwoTwo}
            className={styles.imgSmallMobTwo}
            alt="Текст"
          />
        </div>

      <section className={styles.homeSecondSection}>
        <div className={styles.imageContainer}>
          <div className={styles.flexContainer}>
            <div className={styles.overlayBox}>
              <h2 className={styles.overlayTitle}>{t("bottomSection.title")}</h2>
              <div className={styles.overlayText}>
              {t("bottomSection.description")}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
