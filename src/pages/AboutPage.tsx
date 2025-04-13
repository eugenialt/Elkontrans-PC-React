import * as styles from "../shared/styles/aboutPage.css";
import imageSectionOne from "../assets/about/imageSectionOne_one.png";
import imageSectionTwoTwo from "../assets/about/imageSectionTwo_one.png";
import imageSetionOneMob from "../assets/about/imageSectionOnePhone_one.png";

export const AboutPage = () => {
  return (
    <>
      <div className={styles.wrapperNav}>
        <div className={styles.wrapperNavHome}>Главная</div>
        <div className={styles.wrapperNavStrel}> - </div>
        <div className={styles.wrapperNavNameLink}>О нас</div>
      </div>

      <div className={styles.ContainerTologo}>
        <div className={styles.WrapperToLogo}>
          <div className={styles.subTitlelogo}>Таможенные услуги</div>
          <div className={styles.logoText}>ЭльКонТранс Плюс</div>
        </div>
        <div className={styles.logoTextDiscr}>
          Мы начинали свой путь с 2003 года с оптовой торговли и международных
          грузоперевозок. За почти двадцать лет работы маленькое частное
          предприятие выросло в преуспевающую динамично развивающуюся
          многопрофильную компанию, которая не останавливается на достигнутом и
          постоянно совершенствуется.
        </div>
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
          <div className={styles.title}>Команда экспертов</div>
          <div className={styles.subTitle}>
            Наша команда — это сплав опыта, профессионализма и детального
            понимания всех аспектов таможенного процесса. В наших рядах работают
            специалисты, которые на протяжении многих лет совершенствовали свои
            знания в области международной торговли и таможенного
            законодательства.
          </div>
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
          <div className={styles.title}>Сегодня у нас:</div>
          <div className={styles.subTitle}>
          </div>
          <ul className={styles.ulContainer}>
          <li className={styles.ulTitle}>
              6 филиалов, занимающихся услугами в сфере таможенного дела
            </li>
            <li className={styles.ulTitle}>
              транспортно-логистический и экспедиционный отдел
            </li>
            <li className={styles.ulTitle}>
              подразделение, занятое деятельностью по получению разрешительной
              документации для ввоза/вывоза товаров
            </li>
            <li className={styles.ulTitle}>
              филиал складской логистики и предварительного таможенного досмотра
            </li>
          </ul>
        </div>

        {/* <div className={styles.imgGridMobile}>
          <img src={""} className={styles.imgSmall} alt="Текст" />
        </div> */}
      </section>

      <section className={styles.homeSecondSection}>
        <div className={styles.imageContainer}>
          <div className={styles.flexContainer}>
            <div className={styles.overlayBox}>
              <h2 className={styles.overlayTitle}>Быстро и надёжно</h2>
              <div className={styles.overlayText}>
                Наша команда действует быстро и слаженно, благодаря чему даже
                сложные задачи решаются в кратчайшие сроки. Мы разработали
                эффективные процессы и внедрили современные технологии, чтобы
                каждая стадия проходила без задержек.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
