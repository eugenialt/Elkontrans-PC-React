import { style } from "@vanilla-extract/css";

export const b24Form = style({
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  backgroundColor: "transparent",
  zIndex: 9999,
  padding: "20px",
  boxSizing: "border-box",
});

export const overlay = style({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
});

export const bitrixFormContainer = style({
  background: "transparent",
  display: "block",
});
