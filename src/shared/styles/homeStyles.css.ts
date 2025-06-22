import { style } from "@vanilla-extract/css";
import sectionSecondBackground from "../../assets/home/secondSectionBlock.png";

export const homeSection = style({
  padding: "0 96px 47px 96px",
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "0 16px 32px 16px",
    },
  },
});

export const firstSectionContainer = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "18px",
  flexWrap: "wrap",
  "@media": {
    "screen and (max-width: 768px)": {
      gap: "12px",
    },
  },
});

export const secondBlockFotoFirst = style({
  "@media": {
    "screen and (max-width: 768px)": {
      width:"100%",
    },
    "screen and (min-width: 1800px)": {
      width:600,
      height:700,
    },
  
  },
})

export const bigText = style({
  padding: "160px 40px 32px 58px",
  fontSize: 46,
  fontWeight: 500,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 24,
      padding: "64px 16px 24px 16px",
      textAlign: "center",
    },
    "screen and (min-width: 1600px)": {
      padding: "178px 278px 32px 58px",
    },
  },
});
export const blueColor = style({
  color: "blue",
  padding: 0,
  margin: "0 15px 0 0",
});

export const containerToblockGrayFirsSection = style({
  padding: "0 56px",
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 15,
  "@media": {
    "screen and (max-width: 768px)": {
      flexDirection: "column",
      padding: "0 16px",
      gap: 10,
    },
    "screen and (min-width: 1600px)": {
      padding:"0 80px 0 56px  "
    },
  },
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
  "@media": {
    "screen and (max-width: 768px)": {
      marginBottom: 15,
    },
    "screen and (min-width: 1800px)": {
      width:258,
      height:132
    },
  },
});

export const textGray = style({
  fontSize: 14,
  color: "#828282",
  margin: "15px 24px",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:12,
    },
    "screen and (min-width: 1800px)": {
      fontSize:20
    },
  },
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
  cursor:"pointer",
  margin:"0 56px",
  "@media": {
    "screen and (max-width: 768px)": {
      width:186,
      height:33,
      fontSize:14,
      margin:"0 auto"
    },
  },
});

export const firstBlockSection = style({
  backgroundColor: "#F5F5F5",
  height: 698,
  width: 720,
  borderRadius: 24,
  flex: "1 1 500px",
  display: "flex",
  flexDirection: "column",
  "@media": {
  "screen and (min-width: 1900px)": {
      flex:"none",
      width:930,
      height:825,
    },
  },
});

export const secondBlockSection = style({
});

// homeSecondSection -- вторая секция

export const homeSecondSection = style({
  padding: "0 96px 45px 96px",
  opacity: 0.9,
  "@media": {
    "screen and (max-width: 768px)": {
     padding:"0 0 44px 0"
    },
  },
});

export const homeSecondSectionContainer = style({
});
export const imageContainer = style({
  position: "relative",
  width: "100%",
  height: "600px",
  backgroundImage: `url(${sectionSecondBackground})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  borderRadius: "16px",
  overflow: "hidden",

  "@media": {
    "screen and (max-width: 768px)": {
     
      height:415,
    },
  },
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
  "@media": {
    "screen and (max-width: 768px)": {
      padding:24,
      width:"80%",
    },
    "screen and (min-width: 1900px)": {
      top:"12%"
    },
  
  },
});

export const overlayTitle = style({
  fontSize: 30,
  fontWeight: 500,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:20,
    },
    "screen and (min-width: 1900px)": {
      fontSize:38,
    },
  },
  
});

export const overlayText = style({
  fontSize: 20,
  fontWeight: 300,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
    "screen and (min-width: 1900px)": {
      fontSize:24,
    },
  },
});

// Третья секция

export const sectionThirdCards = style({
  padding: "0 96px 127px 96px",
  "@media": {
    "screen and (max-width: 768px)": {
      padding:"0 0 20px 0",
    },
  },
});

export const sectionThirdCardsStyle= style({
  display: "flex",
   gap: "20px" ,
   "@media": {
    "screen and (max-width: 768px)": {
      display:"block",
      padding:"0 12px"
    },
  },
})

export const blocksContainerCards = style({});

export const cardsText = style({
  color: "#828282",
  fontSize: 20,
  fontWeight: 300,
  fontFamily: "Moderustic",
  padding: "0 47px",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:16,
      padding:"0 19px"
    },
    "screen and (min-width: 1900px)": {
     fontSize:24,
    },
  },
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
  "@media": {
    "screen and (max-width: 768px)": {
      marginBottom:24, 
      width:"100%", 
    },
    "screen and (min-width: 1600px)": {
      width:561,
      height:278
    },
  },
});

// Модификатор "hover" для карточки
export const cardHovered = style({
  backgroundColor: "#1B18CB",
});

export const cardsNumber = style({
  fontSize: 60,
  fontWeight: 500,
  fontFamily:"Moderustic",
  color: "transparent",
  WebkitTextStroke: "2px #1B18CB",
  transition: "color 0.3s ease, -webkit-text-stroke 0.3s ease",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:48,
    },
    "screen and (min-width: 1900px)": {
      fontSize:72,
    },
  },
});

// Альтернативный стиль цифры при наведении
export const cardsNumberHovered = style({
  WebkitTextStroke: "2px #FFFFFF",
});

export const cardNumberWhite = style({
  color: 'white !important',
});


export const cardsTextHoverd = style({
  color: "white",
});

// Четвёртая секция -- услуги

export const fourSectionServices = style({
  padding: "0 96px 125px 96px",
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "0 20px 44px 20px"
    },
  },
});
export const fourSectionServicesContainerMain = style({
  display: "flex",
  gap: 235,
  padding: "0 0 72px",
  alignItems: "flex-start",
  "@media": {
    "screen and (max-width: 768px)": {
     padding:"0 0 44px"
    },
  },
});
export const fourSectionServicesContainerLittle = style({
  display: "flex",
  justifyContent: "center",
  flexDirection: "column",
});

export const textNameFirst = style({
  fontSize: 30,
  fontWeight: 500,

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:20,
    },
    "screen and (min-width: 1900px)": {
      fontSize:38 ,
    },
  },
});

export const linkTextName = style({
  fontSize: 14,
  fontWeight: 400,
  color: "#828282",
  whiteSpace: "nowrap",
  "@media": {
    "screen and (max-width: 768px)": {
      display:"none"
    },
  },
});

export const textSection = style({
  fontSize: 20,
  fontWeight: 300,
  color: "#1F1F1F",

  "@media": {
    "screen and (max-width: 768px)": {
     display:"none",
    },
    "screen and (min-width: 1900px)": {
      fontSize:24,
    },
  },
});

export const grid = style({
  display: "grid",
  gridTemplateColumns: "repeat(3, 280px)",
  gap: "16px",
  padding: "0 0 0 360px",

  "@media": {
    "screen and (max-width: 768px)": {
     display:"block",
     padding:0, 
    },
    "screen and (min-width: 1800px)": {
    gridTemplateColumns:"repeat(3, 400px)"    },
  },
});

export const cardWide = style({
  gridColumn: "span 2",
});

export const card = style({
  cursor:"pointer",
  border: "1px solid #e0e0e0",
  borderRadius: "16px",
  padding: "24px 25px",
  
  backgroundColor: "#fff",
  display: "flex",
  flexDirection: "column",
  "@media": {
    "screen and (max-width: 768px)": {
      padding:12,
      marginBottom:12,  
    },
  },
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
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: "20px",
    },
  },
});

export const cardText = style({
  fontSize: "20px",
  fontWeight: 500,
  color: "inherit",
  margin: "100px 0 0 0",
  fontFamily: "Unbounded",
  "@media": {
    "screen and (max-width: 768px)": {
      marginTop:57, 
      fontSize: "14px",
    },
  },
});

// Шестая секция отзывы

export const wrapper = style({
  overflow: "hidden",
  position: "relative",
  padding: " 116px 96px 125px 96px",
  backgroundColor: "#F5F5F5",

  "@media": {
    "screen and (max-width: 768px)": {
      padding:"24px 20px"
    },
  },
});

export const heading = style({
  color: "#001AFF",
  fontWeight: 500,
  fontSize: 30,
  "@media": {
    "screen and (max-width: 768px)": {
      padding:"0  ",
      fontSize:20,
    },
  },
});

export const list = style({
  display: "flex",
  transition: "transform 0.3s ease",
});

export const cardnew = style({
  backgroundColor: "#fff",
  borderRadius: 20,
  padding: "47px 36px",
  width: 300,
  height: 350,
  flexShrink: 0,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-around",
  margin: "0 20px 0 0",

  "@media": {
    "screen and (max-width: 768px)": {
      padding:12,
      width:160,
      height:198,
    },
    "screen and (min-width: 1900px)": {
      width:539,
      height:408,
    },
  },
});

export const name = style({
  fontWeight: 500,
  fontSize: "30px",
  fontFamily: "Unbounded",
  marginBottom: "2px",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});

export const location = style({
  fontSize: "14px",
  color: "#828282",
  fontWeight: 400,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:10,  
    },
  },
});

export const rating = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontWeight: 38,
});

export const ratingValue = style({
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontWeight: 500,
  fontSize: "20px",
  color: "#1F1F1F",
  fontFamily: "Unbounded",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});

export const ratingTime = style({
  fontSize: "14px",
  fontWeight: 400,
  color: "#828282",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:10,
    },
  },
});

export const text = style({
  fontSize: "20px",
  fontWeight: 300,
  color: "#1F1F1F ",
  fontFamily: "Moderustic",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:10,
    },
  },
});

export const navButtons = style({
  display: "flex",
  gap: 12,
});

export const arrowButton = style({
  width: "56px",
  height: "58px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid #828282",
  background: "transparent",
  color: "#828282",
  cursor: "pointer",
  fontSize: 28,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:11,
      width:28,
      height:28,
    },
  },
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
  display: "flex",
  alignItems: "center",
  gap: "6px",
});

export const firstWrapp = style({
  display: "flex",
  justifyContent: "space-between",
});

export const secondWrapp = style({});

export const thirdWrapp = style({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
});

export const starImg = style({
  "@media": {
    "screen and (max-width: 768px)": {
      width:18,
      height:18,
    },
  },
})