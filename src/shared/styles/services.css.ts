import { style } from "@vanilla-extract/css";

export const container = style({
  display: "flex",
  flexDirection: "column",
  padding: "0 96px",
});

export const containerTwo = style({
  display: "flex",
  padding: "0 96px",
  backgroundColor: "#F5F5F5",
  alignItems:"center",
  gap:23
});

export const containerThree = style({
    display: "flex",
    padding: "0 96px",
    alignItems:"center",
    gap:23
  });

export const nav = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "20px",
  marginBottom: "45px",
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
});

export const wrapperNav = style({
  display: "flex",
  gap: 12,
  padding: "0 96px",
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
});

export const sectionTwo = style({
  scrollMarginTop: "100px",
  padding: "126px 0 ",
  width: "50%",
});

export const sectionThree = style({
    scrollMarginTop: "100px",
    padding: "126px 0 ",
    display:"flex",
    alignItems:"center",
    gap:38,
  });

export const title = style({
  color: "#1B18CB",
  fontSize: 30,
  fontWeight: 500,
  fontFamily: "Moderustic",
  marginBottom: 12,
});

export const subTitle = style({
  color: "#828282",
  fontSize: 14,
  fontWeight: 400,
  fontFamily: "Moderustic",
  marginBottom: 44,
  width:"65%"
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
  });

export const ulContainer = style({
    marginBottom:44,
    listStyle: "none",
  paddingLeft: 0,
  display: "flex",
  flexDirection: "column",
  gap: "20px",
})

export const ulDivContainer = style({

})

export const linkStyle = style({
  fontSize: 14,
  color: "#828282",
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
  width: "50%",
});

export const imgLarge = style({
  height: "auto",
  borderRadius: "12px",
  objectFit: "cover",
});

export const imgGrid = style({
  display: "flex",
  gap: "20px",
});

export const imgGridFlex = style({
    display:"flex",
    flexDirection:"column",
    gap:35,
})

export const imgSmall = style({
  height: "auto",
  borderRadius: "12px",
  objectFit: "cover",
});

export const imgSmallFour = style({
    height: "auto",
    borderRadius: "12px",
    objectFit: "cover",
  });
  


export const flexDiv = style({
    padding:"0 4px 0 51px",
    backgroundColor: "#F5F5F5",
    height:700,
    borderRadius:24,
    display:"flex",
    flexDirection:"column",
    justifyContent:"center"
})

export const flexDivFour = style({
    padding:"0 4px 0 51px",
    border:"1px solid #1F1F1F",
    height:640,
    borderRadius:24,
    display:"flex",
    flexDirection:"column",
    justifyContent:"center"
})