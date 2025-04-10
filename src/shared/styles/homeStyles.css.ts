import { style } from "@vanilla-extract/css";
import sectionSecondBackground from "../../assets/home/secondSectionBlock.png";

export const homeSection = style({
  padding: "0 96px 47px 96px",
});

export const firstSectionContainer = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "18px",
  flexWrap: "wrap",
});

export const bigText = style({
  padding: " 160px 40px 32px 58px",
  fontSize: 46,
  fontWeight: 500,
});

export const blueColor = style({
  color: "blue",
  padding: 0,
  margin: 0,
});

export const containerToblockGrayFirsSection = style({
  padding: "0 56px",
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 15,
});

export const blockGrayFirsSection = style({
  width: 180,
  height: 90,
  backgroundColor: "#e8e8e8",
  borderRadius: 6,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  marginBottom: 32,
});

export const textGray = style({
  fontSize: 14,
  color: "#828282",
  margin: "20px 30px",
});

export const bigButton = style({
  width: 283,
  height: 58,
  backgroundColor: "#1B18CB",
  color: "white",
  fontSize: 20,
  fontFamily: "Moderustic, sans-serif",
  borderRadius: 100,
  borderColor: "transparent",
});

export const firstBlockSection = style({
  backgroundColor: "#F5F5F5",
  height: 698,
  width: 720,
  borderRadius: 24,
  flex: "1 1 500px",
  display: "flex",
  flexDirection: "column",
});

export const secondBlockSection = style({});

// homeSecondSection -- вторая секция

export const homeSecondSection = style({
  padding: "0 96px 45px 96px",
});

export const homeSecondSectionContainer = style({});
export const imageContainer = style({
  position: "relative",
  width: "100%",
  height: "600px",
  backgroundImage: `url(${sectionSecondBackground})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  borderRadius: "16px",
  overflow: "hidden",
});

export const overlayBox = style({
  position: "absolute",
  top: "20%",
  left: "3%",
  padding: "55px 65px 45px 52px",
  width: "40%",
  background: "#FFFFFF40",
  color: "#fff",

  borderRadius: "24px",
  backdropFilter: "blur(2 px)",
  WebkitBackdropFilter: "blur(10px)",
});

export const overlayTitle = style({
  fontSize: 30,
  fontWeight: 500,
});

export const overlayText = style({
  fontSize: 20,
  fontWeight: 300,
});

// Третья секция

export const sectionThirdCards = style({
  padding: "0 96px 127px 96px",
});

export const blocksContainerCards = style({});

export const cardsText = style({
  color: "#828282",
  fontSize: 20,
  fontWeight: 300,
  fontFamily: "Moderustic",
  padding: "0 47px",
});

export const cards = style({
  display: "flex",
  width: 405,
  height: 222,
  backgroundColor: "#F5F5F5",
  fontFamily: "Unbounded",
  borderRadius: 12,
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  transition: "background-color 0.3s ease",
});

// Модификатор "hover" для карточки
export const cardHovered = style({
  backgroundColor: "#1B18CB",
});

export const cardsNumber = style({
  fontSize: 60,
  fontWeight: 500,
  color: "transparent",
  WebkitTextStroke: "2px #1B18CB",
  transition: "color 0.3s ease, -webkit-text-stroke 0.3s ease",
});

// Альтернативный стиль цифры при наведении
export const cardsNumberHovered = style({
  WebkitTextStroke: "2px #FFFFFF",
});

export const cardsTextHoverd = style({
  color: "white",
});

// Четвёртая секция -- услуги

export const fourSectionServices = style({
  padding: "0 96px 125px 96px",
});
export const fourSectionServicesContainerMain = style({
  display: "flex",
  gap: 290,
  padding: "0 0 72px",
  alignItems: "flex-start",
});
export const fourSectionServicesContainerLittle = style({
  display: "flex",
  justifyContent: "center",
  flexDirection: "column",
});

export const textNameFirst = style({
  fontSize: 30,
  fontWeight: 500,
});

export const linkTextName = style({
  fontSize: 14,
  fontWeight: 400,
  color: "#828282",
  whiteSpace: "nowrap",
});

export const textSection = style({
  fontSize: 20,
  fontWeight: 300,
  color: "#1F1F1F",
});

export const grid = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, 280px)",
  gap: "16px",
  padding: "0 0 0 360px",
});

export const cardWide = style({
  gridColumn: "span 2",
});

export const card = style({
  border: "1px solid #e0e0e0",
  borderRadius: "16px",
  padding: "24px 25px",
  minHeight: "140px",
  backgroundColor: "#fff",
  display: "flex",
  flexDirection: "column",
});

export const cardWithImage = style({
  gridColumn: "span 2",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
});

export const cardContent = style({
  position: "relative",
  zIndex: 1,
});

export const cardNumber = style({
  fontSize: "36px",
  fontWeight: 500,
  color: "#2b2bff",
  fontFamily: "Unbounded",
});

export const cardText = style({
  fontSize: "20px",
  fontWeight: 500,
  color: "inherit",
  margin: "100px 0 0 0",
  fontFamily: "Unbounded",
});

// Шестая секция отзывы

export const wrapper = style({
  overflow: "hidden",
  position: "relative",
  padding: " 0 96px 125px 96px",
  backgroundColor: "#F5F5F5",
});

export const heading = style({
  color: "#001AFF",
  fontWeight: 500,
  fontSize: 30,
  padding: "116px 0px 66px 0px",
});

export const list = style({
  display: "flex",
  transition: "transform 0.3s ease",
});

export const cardnew = style({
  backgroundColor: '#fff',
  borderRadius:20,
  padding: '47px 36px',
  width:300,
  height:350,
  flexShrink: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-around',
  margin:"0 20px 0 0"
});

export const name = style({
  fontWeight: 500,
  fontSize: '30px',
  fontFamily:"Unbounded",
  marginBottom: '2px',
});

export const location = style({
  fontSize: '14px',
  color: '#828282',
  fontWeight:400,
});

export const rating = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontWeight:38,
});

export const ratingValue = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  fontWeight: 500,
  fontSize: '20px',
  color: '#1F1F1F',
  fontFamily:"Unbounded"
});

export const ratingTime = style({
  fontSize: '14px',
  fontWeight: 400,
  color: '#828282',
});

export const text = style({
  fontSize: '20px',
  fontWeight: 300,
  color: '#1F1F1F ',
  fontFamily:"Moderustic",
});


export const navButtons = style({
  display: "flex",
  gap:12,
});

export const arrowButton = style({
  width: "56px",
  height: "56px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid #828282",
  background: "transparent",
  color: "#828282",
  cursor: "pointer",
  fontSize:28,
});

export const arrowNext = style([
  arrowButton,
  {
    background: "#001AFF",
    color: "#fff",
  },
]);

export const headerRow = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-end",
  marginBottom: "24px",
});
export const ratingLeft = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
});

export const firstWrapp = style({
  display:"flex",
  justifyContent:"space-between"
});

export const secondWrapp = style({
  
});

export const thirdWrapp = style({
  display:"flex",
  flexDirection:"column",
  justifyContent:"center",
  alignItems:"center",
});