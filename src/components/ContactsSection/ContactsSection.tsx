// import { FC } from 'react';
// import { YMaps, Map, Placemark } from 'react-yandex-maps';
// import * as styles from '../../shared/styles/contactsSection.css';

// const mapState = {
//   center: [53.918531, 27.583324], // Минск, улица Тимирязева, 114
//   zoom: 16,
// };

// export const ContactsSection: FC = () => {
//   return (
//     <section className={styles.wrapper}>
//       <div className={styles.info}>
//         <h2 className={styles.title}>Наши контакты</h2>
//         <div className={styles.label}>Адрес:</div>
//         <div className={styles.text}>г. Минск,<br />улица Тимирязева, 114</div>
//         <div className={styles.label}>Режим работы:</div>
//         <div className={styles.text}>Пн - Пт: с 8:00 до 18:00</div>
//       </div>

//       <div className={styles.map}>
//         <YMaps>
//           <Map defaultState={mapState} width="100%" height="400px">
//             <Placemark 
//               geometry={mapState.center} 
//               properties={{ 
//                 hintContent: "Наш адрес", 
//                 balloonContent: "г. Минск, улица Тимирязева, 114"
//               }} 
//               options={{ 
//                 draggable: false 
//               }}
//               onClick={() => window.open("https://yandex.ru/maps/?text=Минск, улица Тимирязева, 114", "_blank")}
//             />
//           </Map>
//         </YMaps>
//       </div>
//     </section>
//   );
// };
