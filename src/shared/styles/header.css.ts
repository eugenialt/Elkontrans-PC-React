import { style } from "@vanilla-extract/css";

export const headerContainer = style({
    padding: "53px 96px 50px 96px",
    display: "flex",
    justifyContent:"space-between"
})

export const textHeader = style({
    fontWeight:400,
    fontSize:14,
    cursor:"pointer"
})

export const logoTextHeader = style({
    fontFamily:"Unbounded, sans-serif",
    fontWeight:700,
    fontSize:14,
    cursor:"pointer"
})

export const textHeaderContainer = style({
    display: "flex",
    gap:64,
})

export const numberTextHeader = style({
    fontWeight:700,
    fontSize:14,
    cursor:"pointer"
})

export const imageLogogContainer = style({
    display:"flex",
    gap:3,
    flexWrap:"wrap"
})