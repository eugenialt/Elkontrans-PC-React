import { style } from "@vanilla-extract/css";

export const headerContainer = style({
  padding: "40px 96px 45px 96px",
  display: "flex",
  justifyContent: "space-between",
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "36px 20px 36px 25px",
    },
  },
});

export const textHeader = style({
  fontWeight: 400,
  fontSize: 14,
  cursor: "pointer",
  ":hover": {
    fontWeight: 600,
  },
});

export const logoTextHeader = style({
  fontFamily: "Unbounded, sans-serif",
  fontWeight: 700,
  fontSize: 14,
  cursor: "pointer",
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 10,
    },
  },
});

export const textHeaderContainer = style({
  display: "flex",
  gap: 48,
  "@media": {
    "screen and (max-width: 768px)": {
      display: "none",
    },
  },
});

export const numberTextHeader = style({
  fontWeight: 700,
  fontSize: 14,
  cursor: "pointer",
  "@media": {
    "screen and (max-width: 768px)": {
      display: "none",
    },
  },
});

export const imageLogogContainer = style({
  display: "flex",
  alignContent: "center",
  gap: 3,
  flexWrap: "wrap",
});

export const headerContainertoNumber = style({
  display: "flex",
  justifyContent: "space-between",
  gap: 30,
  "@media": {
    "screen and (max-width: 768px)": {
      gap: 11,
    },
  },
});

export const headerMediaLogo = style({
  "@media": {
    "screen and (max-width: 768px)": {
      width: 16,
      height: 11,
    },
  },
});

export const burgerMenu = style({
  width: 20,
  height: 20,
});

export const titleMenu = style({
  fontSize: 10,
  fontWeight: 700,
  fontFamily: "Unbounded",
});

export const burgerMenuAdaptive = style({
  display: "none",
  "@media": {
    "screen and (max-width: 768px)": {
      display: "block",
    },
  },
});

export const mobileMenu = style({
  display: "flex",
  flexDirection: "column",
  gap: 4,
  marginBottom: 100,
});

export const mobileMenuItem = style({
  fontSize: "10px",
  fontWeight: "300",
  fontFamily: "Moderustic",
});

export const mobileMenuOverlay = style({
  position: "fixed",
  top: 0,
  right: 0,
  height: "100vh",
  width: 136,
  backgroundColor: "#fff",
  zIndex: 1000,
  display: "flex",
  flexDirection: "column",
  padding: "36px 20px 32px 20px",
  boxShadow: "-4px 0 12px rgba(0,0,0,0.1)",
  transition: "transform 0.3s ease-in-out",
});

export const mobileMenuHidden = style({
  transform: "translateX(100%)",
});

export const mobileMenuVisible = style({
  transform: "translateX(0)",
});
