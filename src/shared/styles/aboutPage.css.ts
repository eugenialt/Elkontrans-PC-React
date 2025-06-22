import { style } from "@vanilla-extract/css";
import backFourSection from "../../assets/about/imageSectionThree_one.png";

//Section First

export const ContainerTologo = style({
  padding: "0 96px 100px 96px",
  display: "flex",
  alignItems: "center",
  gap: 180,
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "0 20px 44px 20px ",
      display: "block",
    },
    "screen and (min-width: 1600px)": {
     gap:545
    },
    "screen and (min-width: 1900px)": {
     gap:639
    },
  },
});

export const WrapperToLogo = style({
  whiteSpace: "nowrap",
  marginBottom: 30,
});

export const subTitlelogo = style({
  fontSize: 20,
  fontWeight: 300,
  marginBottom: 16,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 14,
      color:"#000000",
      fontFamily:"Moderustic"
    },
  },
});

export const logoText = style({
  fontSize: 47,
  fontWeight: 500,
  color: "#1B18CB",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 20,
    },
  },
});

export const logoTextDiscr = style({
  color: "#828282",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 12,
      color:"#828282"
    },
  },
});

//Section Link
export const wrapperNav = style({
  display: "flex",
  gap: 12,
  padding: "0 96px",
  marginBottom: 45,
  "@media": {
    "screen and (max-width: 768px)": {
      display: "none",
    },
  },
});

export const wrapperNavHome = style({
  fontSize: 14,
  color: "#828282",
});

export const wrapperNavStrel = style({});

export const wrapperNavNameLink = style({
  fontSize: 14,
  color: "#1F1F1F",
  fontWeight: 600,
});

// Section Two
export const containerTwo = style({
  display: "flex",
  padding: "0 0 0 96px",
  backgroundColor: "#F5F5F5",
  alignItems: "center",
  gap: 23,
  "@media": {
    "screen and (max-width: 768px)": {
      padding:0,
      display: "block",
    },
  },
});

export const sectionTwo = style({
  scrollMarginTop: "100px",

  "@media": {
    "screen and (max-width: 768px)": {
      padding: "24px 20px 44px 20px"
    },
  },
});

export const title = style({
  color: "#1F1F1F",
  fontSize: 30,
  fontWeight: 500,
  fontFamily: "Moderustic",
  marginBottom: 44,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 20,
      marginBottom: 20,
    },
  },
});
export const imgSmallMob = style({
  height: "auto",
  objectFit: "cover",
  width: "100%",
});

export const subTitle = style({
  color: "#1F1F1F",
  fontSize: 20,
  fontWeight: 300,
  fontFamily: "Moderustic",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 14,
      width: "100%",
    },
  },
});

export const imageBlock = style({
  display: "flex",
  flexDirection: "column",
  gap: "20px",

  "@media": {
    "screen and (max-width: 768px)": {
      display: "none",
    },
  },
});

export const imgLarge = style({
  height: "auto",
  objectFit: "cover",
});

export const imgGridMobile = style({
  display: "none",
  "@media": {
    "screen and (max-width: 768px)": {
      display: "block",
      marginBottom: 24,
    },
  },
});

export const imgSmallMobTwo = style({
  height: 204,
  objectFit: "cover",
  width:350,
  borderRadius:24,
});

export const imgGridMobileTwo = style({
  display: "none",
  "@media": {
    "screen and (max-width: 768px)": {
      display: "flex",
      marginBottom: 44,
      justifyContent:"center"
    },
  },
});

//Section Three

export const flexDivFour = style({
  padding: "45px 42px 45px 96px",
  border: "1px solid #1F1F1F",
  borderRadius: 24,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  "@media": {
    "screen and (max-width: 768px)": {
      border: "none",
      padding: "0px 20px",
    },
    "screen and (min-width: 1800px)": {
      padding: "120px 42px 71px 96px",
    },
  },
});

export const containerThree = style({
  display: "flex",
  padding: "174px 96px 126px 96px",
  alignItems: "center",
  gap: 23,
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "44px 20px 20px 20px",
      display: "block",
    },
  },
});

export const sectionThree = style({
  scrollMarginTop: "100px",
  padding: "126px 0 ",
  display: "flex",
  alignItems: "center",
  gap: 38,
  "@media": {
    "screen and (max-width: 768px)": {
      padding: 0,
    },
  },
});

export const ulContainer = style({
  marginBottom: 44,
  listStyle: "none",
  paddingLeft: 0,
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  "@media": {
    "screen and (max-width: 768px)": {
      gap: 12,
      marginBottom: 24,
    },
  },
});

export const ulDivContainer = style({});

export const linkStyle = style({
  fontSize: 14,
  color: "#828282",
});
export const ulTitle = style({
  position: "relative",
  paddingLeft: "24px",
  color: "#1F1F1F",
  fontSize: 20,
  fontWeight: 300,
  fontFamily: "Moderustic",
  lineHeight: "1.4",

  "::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: "24px",
    width: "8px",
    height: "8px",
    backgroundColor: "#1B18CB",
    borderRadius: "50%",
  },

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 14,
      "::before": {
        width: "6px",
        height: "6px",
        top: 19,
      },
    },
  },
});

export const imgSmall = style({
  height: "auto",
  borderRadius: "12px",
  objectFit: "cover",
});

// Section four
export const homeSecondSection = style({
  padding: "0 0 44px 0",
  opacity: 0.9,
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "0 0 44px ",
    },
  },
});

export const imageContainer = style({
  position: "relative",
  width: "100%",
  height: "600px",
  backgroundImage: `url(${backFourSection})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  overflow: "hidden",

  "@media": {
    "screen and (max-width: 768px)": {
      height: 415,
    },
  },
});

export const overlayBox = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "82px 112px",
  width: "40%",
  background: "#FFFFFF40",
  color: "#fff",
  textAlign: "center",

  borderRadius: "24px",
  backdropFilter: "blur(2 px)",
  WebkitBackdropFilter: "blur(10px)",
  "@media": {
    "screen and (max-width: 768px)": {
      padding: 24,
      width: "80%",
    },
  },
});

export const overlayTitle = style({
  fontSize: 30,
  fontWeight: 500,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 20,
    },
  },
});

export const overlayText = style({
  fontSize: 20,
  fontWeight: 300,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 14,
      fontWeight:300,
    },
  },
});

export const flexContainer = style({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
});
