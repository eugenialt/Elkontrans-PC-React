import { style } from "@vanilla-extract/css";

export const container = style({
  padding: "0 96px ",
  display: "flex",
  flexDirection: "column",

  "@media": {
    "screen and (max-width: 768px)": {
      display: "block",
      padding:0,
    },
  },
});

export const leftPanel = style({

});

export const rightPanel = style({
  flex: "1",
});

export const title = style({
  fontFamily: "Moderustic",
  fontSize: 30,
  fontWeight: 500,
  padding: "0 0 20px 0",
  color: "#1B18CB",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 20,
      padding: "0 0 8px ",
      color:"black"
    },
  },
});

export const description = style({
  fontSize: 20,
  fontFamily: "Moderustic",
  fontWeight: 300,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});

export const titleBlack = style({
  fontFamily: "Moderustic",
  fontSize: 30,
  fontWeight: 500,
  padding: "0 0 20px 0",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 20,
      padding: "0 0 8px ",
      color:"#1B18CB"
    },
  },
});

export const subtitle = style({
  fontSize: 14,
  fontWeight: 400,
  color: "#828282",
  whiteSpace: "nowrap",
  padding: "0 0 44px 0",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 10,
      padding: "0 0 24px 0",
      fontFamily: "Moderustic",
    },
  },
});

export const radioGroup = style({
  marginBottom: "20px",
  display:"flex",
  flexDirection:"column",
  "@media": {
    "screen and (max-width: 768px)": {
      marginBottom: "0px",
    },
  },
});

export const input = style({
  marginBottom: "18px",
  borderRadius: "16px",
  display: "flex",
  fontSize: 14,
  height: 57,
  width: 380,
  padding: "0 0 0 20px",
  backgroundColor: "#F5F5F5",
  border: "none",
  fontFamily: "Moderustic",

  "@media": {
    "screen and (max-width: 768px)": {
      width: 310,
      fontSize: "10px",
      marginBottom: "8px",
    },
  },
});

export const labelText = style({
  fontFamily: "Moderustic",
  fontSize: 18,
  fontWeight: 300,
  color: "#1F1F1F",
  padding: "0 0 8px 0",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 14,
      display: "flex",
      alignItems: "center",
    },
  },
});

export const button = style({
  backgroundColor: "#1B18CB",
  color: "#fff",
  border: "none",
  borderRadius: "100px",
  cursor: "pointer",
  padding: "17px 60px",
  fontSize: 20,
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "8px 36px ",
      fontSize: 14,
      marginBottom: 20,
    },
  },
});

export const result = style({
  marginTop: "30px",
  fontSize: "20px",
  fontWeight: "bold",
});

export const link = style({
  color: "#1300ff",
  textDecoration: "underline",
});

export const flexDivFour = style({
  padding: "35px",
  border: "1px solid #1F1F1F",
  borderRadius: 24,
  display: "flex",
  flexDirection: "column",
  width: "75%",
  justifyContent: "center",
  "@media": {
    "screen and (max-width: 768px)": {
      width:"auto"
    },
    "screen and (min-width: 1600px)": {
    width:"45%",
    },
  },
});

export const containerThree = style({
  display: "flex",
  gap: 240,
  padding: "0 0 126px 0",
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "36px 20px",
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

export const ulDivContainer = style({});

export const linkStyle = style({
  fontSize: 14,
  color: "#828282",
});

export const imgSmall = style({
  height: "auto",
  borderRadius: "12px",
  objectFit: "cover",
});
export const imageBlock = style({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const subtitleDecription = style({
  fontSize: 20,
  fontFamily: "Moderustic",
  fontWeight: 400,
  marginBottom: 30,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14
    },
  },
});

export const titleLogo = style({
  fontSize: 30,
  fontFamily: "Unbounded",
  fontWeight: 700,
"@media": {
    "screen and (max-width: 768px)": {
      fontSize:20,
    },
  },
});

export const labelTwo = style({
  fontSize: 20,
  fontFamily: "Moderustic",
  fontWeight: 300,
  marginBottom: 20,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});
export const valueNum = style({
  fontSize: 20,
  fontFamily: "Moderustic",
  fontWeight: 700,
  marginBottom: 20,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});

export const buttonTwo = style({
  marginTop: "10px",
  fontFamily: "Moderustic",
  backgroundColor: "#1B18CB",
  color: "white",
  fontSize: 20,
  fontWeight: 500,
  padding: "17px 60px",
  borderRadius: "100px",
  border: "none",
  width: "fit-content",
  cursor: "pointer",
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "8px 36px",
      fontSize: 14,
    },
  },
});

export const imgContainer = style({
  display: "flex",
  alignItems: "flex-start",
  gap: "20px",
});

export const containerLogo = style({
  width: 154,
  height: 105,
  marginBottom: 28,
  "@media": {
    "screen and (max-width: 768px)": {
      width:75,
      height:54,
    },
  },
});

export const flexContainerOne = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 4,
  marginBottom: 44,
});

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
  

  export const flexContBut = style({
    display:"flex",
    flexDirection:"column"
  })