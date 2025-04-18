import { style } from "@vanilla-extract/css";

export const container = style({
  display: "flex",
  justifyContent: "space-between",

  "@media": {
    "screen and (max-width: 768px)": {
      display:"block",
    },
    "screen and (min-width: 1480px)": {
    justifyContent:"normal",
    gap:475,
    },
  },
});

export const leftPanel = style({});

export const rightPanel = style({});

export const title = style({
  fontFamily: "Moderustic",
  fontSize: 30,
  fontWeight: 500,
  padding: "0 0 18px 0",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:20,
      padding:"0 0 8px "
    },
  },
});

export const subtitle = style({
  fontSize: 14,
  fontWeight: 400,
  color: "#828282",
  whiteSpace: "nowrap",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:10,
      padding:"0 0 24px 0",
      fontFamily:"Moderustic"
    },
  },
});

export const radioGroup = style({
  display: "flex",
  flexDirection: "column",
  marginBottom: "20px",
  "@media": {
    "screen and (max-width: 768px)": {
      marginBottom:"0px"
    },
  },
});

export const input = style({
  marginBottom: "18px",
  borderRadius: "16px",
  display: "flex",
  fontSize: 14,
  height:57,
  width:380,
  padding:"0 0 0 20px",
  backgroundColor:"#F5F5F5",
  border:"none",
  fontFamily: "Moderustic",

  "@media": {
    "screen and (max-width: 768px)": {
      width:310,
      fontSize:"10px",
      marginBottom:"8px"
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
      fontSize:14,
      display:"flex",
      alignItems:"center"
    },
  },
});

export const button = style({
  backgroundColor: "#1B18CB",
  color: "#fff",
  border: "none",
  borderRadius: "100px",
  cursor: "pointer",
  padding:"17px 60px",
  fontSize:20,
  "@media": {
    "screen and (max-width: 768px)": {
      padding:"8px 36px ",
      fontSize:14,
      marginBottom:20,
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

export const flexContBut = style({
  display:"flex",
  flexDirection:"column"
})