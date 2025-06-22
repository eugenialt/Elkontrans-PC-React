import { style } from "@vanilla-extract/css";

export const container = style({
  display: "flex",
  flexDirection: "row",
  width: "100%",
  fontFamily: "sans-serif",
  padding: "0 0 44px 0",
  "@media": {
    "screen and (max-width: 768px)": {
      padding:0,
    },
  },
});

export const contactBlock = style({
  width: "440px",
  padding: "60px 96px",
  backgroundColor: "#F5F5F5",
  color: "#1a1a1a",
  display: "flex",
  flexDirection: "column",
  "@media": {
    "screen and (max-width: 768px)": {
      padding:"44px 20px"
    },
    "screen and (min-width: 1800px)": {
      padding:"10px 96px 0px 96px"
    },
  },
});

export const containerImg = style({
  padding: "0 0 44px 0",
});

export const heading = style({
  fontWeight: 500,
  fontSize: 30,
  color: "#1B18CB",
  fontFamily: "Moderustic",
  marginBottom: 44,
  "@media": {
    "screen and (max-width: 768px)": {
     fontSize:20,
     marginBottom:24,
    },
  },
});

export const label = style({
  fontSize: 20,
  color: "#828282",
  marginBottom: 20,
  fontFamily: "Moderustic",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
      
    },
  },
});

export const valueOne = style({
  fontSize: 19,
  fontWeight: 400,
  marginBottom: 10,
  color: "#1F1F1F",
  fontFamily: "Moderustic",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});

export const value = style({
  fontSize: 19,
  fontWeight: 400,
  color: "#1F1F1F",
  marginBottom: 24,
  fontFamily: "Moderustic",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});

export const button = style({
  marginTop: "10px",
  backgroundColor: "#2F3ACF",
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
      padding:"8px 36px",
      fontSize:14,
    },
  },
});

export const imgContainer = style({
  display: "flex",
  alignItems: "flex-start",
  gap: "20px",
});

export const icon = style({
  width: "24px",
  height: "24px",
  padding: "1px 0",
  "@media": {
    "screen and (max-width: 768px)": {
      padding:0,
    },
  },
});

export const labelTwo = style({
  color: "#828282",
  fontFamily: "Moderustic",
  fontSize: 20,
  fontWeight: 300,
  marginBottom: 20,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
      marginBottom:12,
    },
  },
});

export const valueNum = style({
  color: "#1F1F1F",
  fontFamily: "Moderustic",
  fontSize: 20,
  marginBottom: 20,
  fontWeight: 700,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});
export const wrapperNav = style({
  display: "flex",
  gap: 12,
  padding: "0 96px 44px 96px",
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

export const containerYan = style({
    padding:"0 96px 44px 96px",
    "@media": {
    "screen and (max-width: 768px)": {
      padding:"40px 20px"
    },
  },
})

export const imageContBlock = style({
    "@media": {
    "screen and (max-width: 768px)": {
      display: "none",
    },
  },
})

export const imageContImg = style({
  width:885,
  height:1120,
  "@media": {
  "screen and (min-width: 1600px)": {
     width:1300
    },
  }
})