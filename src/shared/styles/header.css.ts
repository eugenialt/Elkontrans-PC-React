import { style } from "@vanilla-extract/css";

export const headerContainer = style({
    padding: "40px 96px 45px 96px",
    display: "flex",
    justifyContent:"space-between"
})

export const textHeader = style({
    fontWeight:400,
    fontSize:14,
    cursor:"pointer",
    ':hover': {
        fontWeight:600,
    }
})

export const logoTextHeader = style({
    fontFamily:"Unbounded, sans-serif",
    fontWeight:700,
    fontSize:14,
    cursor:"pointer"
})

export const textHeaderContainer = style({
    display: "flex",
    gap:48,
})

export const numberTextHeader = style({
    fontWeight:700,
    fontSize:14,
    cursor:"pointer"
})

export const imageLogogContainer = style({
    display:"flex",
    alignContent:'center',
    gap:3,
    flexWrap:"wrap"
})

export const headerContainertoNumber = style({
    display: "flex",
    justifyContent:"space-between",
    gap:30,
})