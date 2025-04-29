import { style } from "@vanilla-extract/css";

export const wrapper = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "44px 96px",
  "@media": {
    "screen and (max-width: 768px)": {
      display:"block",
      padding:"44px 20px"
    },
  },
});

export const info = style({
  flex: "1",
});

export const divAdd = style ({
  padding:"0 0 20px 0"
})

export const title = style({
  fontFamily: "Moderustic",
  fontSize: "30px",
  fontWeight: 500,
  color: "#1B18CB",
  marginBottom: "20px",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:20,
    },
  },
});

export const label = style({
  fontFamily: "Moderustic",
  fontWeight: 300,
  color: "#828282",
  fontSize: "20px",
  marginTop: "16px",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:12,
    },
  },
});

export const text = style({
  fontFamily: "Moderustic",
  fontWeight: 300,
  fontSize: "20px",
  color: "#1F1F1F",
  marginTop: "4px",
  lineHeight: 1.5,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
      marginBottom:10,
    },
  },
});

export const map = style({
  flex: "2",
  height: "500px",
  borderRadius: "16px",
  overflow: "hidden",
  "@media": {
    "screen and (max-width: 768px)": {
      height:160,
    },
  },
});
