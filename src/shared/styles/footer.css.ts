import { style } from "@vanilla-extract/css";

export const wrapper = style({
  display: "flex",
  padding: "0px 96px 10px 96px",
  gap: "40px",

  "@media": {
    "screen and (max-width: 768px)": {
      flexDirection: "column",
      padding: "0 16px 40px 16px",
      gap: "24px",
      alignItems: "center",
    },
  },
});

export const left = style({
  backgroundColor: "#1B18CB",
  color: "#fff",
  padding: "36px",
  borderRadius: "16px",
  flexDirection: "column",
  justifyContent: "space-between",
  width: "50%",

  display: "flex",

  "@media": {
    "screen and (max-width: 768px)": {
      width: "90%",
      alignItems: "center",
      padding: "32px 24px",
      gap: "24px",
    },
  },
});

export const logo = style({
  gap: 3,
  display: "flex",
  alignItems: "center",
  fontFamily: "Unbounded",
  fontWeight: 700,
  fontSize: "18px",
  padding: "0 0 170px 0",

  "@media": {
    "screen and (max-width: 768px)": {
      flexDirection: "column",
      fontSize: "16px",
      padding: "0",
      textAlign: "center",
    },
  },
});

export const logoIcon = style({
  "@media": {
    "screen and (max-width: 768px)": {
      marginBottom: "12px",
    },
  },
});

export const logoText = style({});

export const privacy = style({
  fontSize: "20px",
  fontWeight: "300",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: "12px",
    },
  },
});

export const company = style({
  fontSize: "20px",
  fontWeight: "300",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: "12px",
    },
  },
});

export const wrapperTwo = style({
  backgroundColor: "#F5F5F5",
  borderRadius: "16px",
  padding: "55px 76px",
  width: "100%",

  "@media": {
    "screen and (max-width: 768px)": {
      padding: "32px 24px",
      backgroundColor:"transparent"
    },
  },
});

export const center = style({
  display: "flex",
  justifyContent: "space-between",

  "@media": {
    "screen and (max-width: 768px)": {
      flexDirection: "column",
      gap: "24px",
    },
  },
});

export const column = style({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  "@media": {
    "screen and (max-width: 768px)": {
      alignItems: "center",
    },
  },
});

export const columnTitle = style({
  fontSize: "30px",
  fontWeight: 500,
  marginBottom: "28px",
  color: "#000",

  "@media": {
    "screen and (max-width: 768px)": {
     display:"none"
    },
  },
});

export const list = style({
  listStyle: "none",
  cursor:"pointer",
  padding: 0,
  margin: 0,
  color: "#828282",
  fontSize: "20px",
  fontWeight: 300,
  lineHeight: "1.8",
  marginBottom: 24,

  "@media": {
    "screen and (max-width: 768px)": {
      display:"none",
    },
  },
});

export const main = style({
  "@media": {
    "screen and (max-width: 768px)": {
      display:"none",
    },
  },
});

export const mobilelist = style({
   display:"none",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: "14px",
      display:"block",
      lineHeight: "1.6",
      textAlign: "center",
      listStyle: "none",
      padding: 0,
      margin: 0,
      color: "white",
      
      fontWeight: 300,
     
      marginBottom: 24,
    },
  },
})

export const mobilelistgray = style({
    display:"none",
 
   "@media": {
     "screen and (max-width: 768px)": {
       fontSize: "14px",
       display:"block",
       lineHeight: "1.6",
       textAlign: "center",
       listStyle: "none",
       padding: 0,
       margin: 0,
       color: "#828282",
       
       fontWeight: 300,
      
       marginBottom: 24,
     },
   },
 })

export const icons = style({
  display: "flex",
  gap: "19px",
  fontSize: "20px",
  color: "#001AFF",

  "@media": {
    "screen and (max-width: 768px)": {
      justifyContent: "center",
      fontSize: "24px",
    },
  },
});

export const lensySt = style({
  color:"#828282",
  display:"flex",
  justifyContent:"center",
  fontSize:14
})