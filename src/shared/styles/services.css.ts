import { style } from "@vanilla-extract/css";

export const container = style({
  display: "flex",
  flexDirection: "column",
  padding: "0 96px",

  "@media": {
    "screen and (max-width: 768px)": {
      padding: "0 20px 60px 20px",
    },
  },
});

export const containerTwo = style({
  display: "flex",
  padding: "0 96px",
  backgroundColor: "#F5F5F5",
  alignItems: "center",
  gap: 23,
  "@media": {
    "screen and (max-width: 768px)": {
      padding:"20px 20px 44px 20px",
      display:"block"
    },
  },
});

export const containerThree = style({
  display: "flex",
  padding: "0 96px",
  alignItems: "center",
  gap: 23,
  "@media": {
    "screen and (max-width: 768px)": {
      padding:"0",
      display:"block"
    },
  },
});

export const imgSmallOne = style({
  width:"100%",
  marginBottom:44,
})

export const nav = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "20px",
  marginBottom: "45px",

  "@media": {
    "screen and (max-width: 768px)": {
      gap: 12,
    },
  },
});

export const navButton = style({
  padding: "12px 47px",
  borderRadius: "100px",
  border: "none",
  backgroundColor: "##F5F5F5",
  color: "#1B18CB",
  fontWeight: 600,
  fontSize: "14px",
  cursor: "pointer",
  transition: "background-color 0.2s ease",
  selectors: {
    "&:hover": {
      backgroundColor: "#e0e7ff",
    },
    "&:focus": {
      outline: "none",
      boxShadow: "0 0 0 2px #a0b4ff",
    },
  },

  "@media": {
    "screen and (max-width: 768px)": {
      width: 350,
      fontSize: 10,
    },
  },
});

export const wrapperNav = style({
  display: "flex",
  gap: 12,
  padding: "0 96px",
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

export const section = style({
  scrollMarginTop: "100px",
  padding: "126px 0 ",
  width: "50%",
  "@media": {
    "screen and (max-width: 768px)": {
      width: "100%",
      padding: 0,
    },
  },
});

export const sectionTwo = style({
  scrollMarginTop: "100px",
  padding: "126px 0 ",
  width: "50%",
  "@media": {
    "screen and (max-width: 768px)": {
      width: "100%",
      padding: " 0",
    },
    "screen and (min-width: 1800px)": {
      width:"auto",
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
      padding:0
    },
  },
});

export const title = style({
  color: "#1B18CB",
  fontSize: 30,
  fontWeight: 500,
  fontFamily: "Moderustic",
  marginBottom: 12,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 20,
    },
  },
});

export const subTitle = style({
  color: "#828282",
  fontSize: 14,
  fontWeight: 400,
  fontFamily: "Moderustic",
  marginBottom: 44,
  width: "65%",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 10,
      width: "100%",
      marginBottom:24,
    },
  },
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
      fontSize:14,
      "::before": {
        width: "6px",
        height: "6px",  
        top:19,
      },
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
      marginBottom:24,
    },
  },
});

export const ulDivContainer = style({});

export const linkStyle = style({
  fontSize: 14,
  color: "#828282",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:12,
    },
  },
});

export const sectionTitle = style({
  fontSize: "24px",
  fontWeight: "bold",
  marginBottom: "16px",
});

export const list = style({
  paddingLeft: "20px",
  listStyle: "disc",
  marginBottom: "16px",
});

export const customsWrapper = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "48px",
});

export const imageBlock = style({
  display: "flex",
  flexDirection: "column",
  gap: "20px",

  "@media": {
    "screen and (max-width: 768px)": {
      display:"none"
    },
    "screen and (min-width: 1700px)": {
     width:"740px"
    },
  },
});

export const imageBlockTwo = style({
  display: "flex",
  gap: "20px",
  width: "50%",

  "@media": {
    "screen and (max-width: 768px)": {
      display:"none"
    },
    "screen and (mшт-width: 1900px)": {
      width:"auto"
    },
  },
});

export const imgLarge = style({
  height: "auto",
  objectFit: "cover",
});

export const imgGrid = style({
  display: "flex",
  gap: "20px",
});

export const imgGridMobile = style({
    display:"none",
    "@media": {
    "screen and (max-width: 768px)": {
        display:"block",
    },
  },
})

export const imgGridFlex = style({
  display: "flex",
  flexDirection: "column",
  gap: 35,
  "@media": {
    "screen and (max-width: 768px)": {
      display:"none"
    },
  },
});

export const imgSmall = style({
  height: "auto",
  borderRadius: "12px",
  objectFit: "cover",
  "@media": {
  "screen and (min-width: 1600px)": {
      width:414,
      height:200,
    },
    "screen and (max-width: 768px)": {
      width:"100%"
    },
  }
});

export const imgSmallMob = style({
    height: "auto",
    objectFit: "cover",
    width:"100%"
  });

export const imgSmallFour = style({
  height: "auto",
  borderRadius: "12px",
  objectFit: "cover",
});

export const flexDiv = style({
  padding: "0 50px",
  backgroundColor: "#F5F5F5",
  height: 700,
  borderRadius: 24,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  "@media": {
    "screen and (max-width: 768px)": {
      backgroundColor:"transparent",
      padding:"44px 20px",
      display:"block",
      height:210,
    },
    "screen and (min-width: 1600px)": {
    height:"740px"
    },
        "screen and (min-width: 1900px)": {
    height:"785px"
    },
  },
});

export const flexDivFour = style({
  padding: "0 50px",
  border: "1px solid #1F1F1F",
  height: 640,
  borderRadius: 24,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  "@media": {
    "screen and (max-width: 768px)": {
      height:210,
      border:"none",
      padding:"44px 20px",
    },
    "screen and (min-width: 1600px)": {
     padding:"72px 157px",
     height:487
    },
  },
});
