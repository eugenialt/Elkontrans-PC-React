import { style } from "@vanilla-extract/css";

export const wrapper = style({
  display: "flex",
  padding: "0px 96px 40px 96px",
  gap: "40px",
});

export const left = style({
  backgroundColor: "#1B18CB",
  color: "#fff",
  padding: "36px",
  borderRadius: "16px",
  flexDirection: "column",
  justifyContent: "space-between",
  width:"40%",
});

export const logo = style({
  gap: 3,
  display: "flex",
  alignItems: "center",
  fontFamily: "Unbounded",
  fontWeight: 700,
  fontSize: "20px",
  padding:"0 0 170px 0"
});

export const logoIcon = style({});

export const logoText = style({});

export const privacy = style({
  fontSize: "20px",
  fontWeight:"300"
});

export const company = style({
  fontSize: "20px",
  fontWeight:"300"

});

export const wrapperTwo = style({
    backgroundColor:"#F5F5F5",
    borderRadius: "16px",
    padding:"55px 76px",
    width:"100%",
})

export const center = style({
  display: "flex",
  justifyContent: "space-between",
});

export const column = style({
  display: "flex",
  flexDirection: "column",
});

export const columnTitle = style({
  fontSize: "30px",
  fontWeight: 500,
  marginBottom: "28px",
  color: "#000",
});

export const list = style({
  listStyle: "none",
  padding: 0,
  margin: 0,
  color: "#828282",
  fontSize: "20px",
  fontWeight: 300,
  lineHeight: "1.8",
});

export const icons = style({
  display: "flex",
  gap: "16px",
  marginTop: "12px",
  fontSize: "20px",
  color: "#001AFF",
});
