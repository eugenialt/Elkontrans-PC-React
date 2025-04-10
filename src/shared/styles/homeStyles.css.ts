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
  padding: "0 96px",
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
  transition: 'background-color 0.3s ease',
});

// Модификатор "hover" для карточки
export const cardHovered = style({
  backgroundColor: '#1B18CB',
});

export const cardsNumber = style({
  fontSize: 60,
  fontWeight: 500,
  color: "transparent",
  WebkitTextStroke: "2px #1B18CB",
  transition: 'color 0.3s ease, -webkit-text-stroke 0.3s ease',
});

// Альтернативный стиль цифры при наведении
export const cardsNumberHovered = style({
  WebkitTextStroke: '2px #FFFFFF',
});

export const cardsTextHoverd = style({
  color:"white",
})