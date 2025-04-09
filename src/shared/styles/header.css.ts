import { style } from "@vanilla-extract/css";

export const headerContainer = style({
    padding: "40px 96px 45px 96px",
    display: "flex",
    justifyContent:"space-between",
     '@media': {
    'screen and (max-width: 768px)':{
        padding: "36px 20px 36px 25px",
    },
  },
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
    cursor:"pointer",
    '@media': {
        'screen and (max-width: 768px)':{
            fontSize:10,
        },
      },
})

export const textHeaderContainer = style({
    display: "flex",
    gap:48,
    '@media': {
        'screen and (max-width: 768px)':{
            display: 'none',
        },
      },
})

export const numberTextHeader = style({
    fontWeight:700,
    fontSize:14,
    cursor:"pointer",
    '@media': {
        'screen and (max-width: 768px)':{
            display: 'none',
        },
      },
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
    '@media': {
        'screen and (max-width: 768px)':{
           gap:11,
        },
      },
})

export const headerMediaLogo = style({
    '@media': {
        'screen and (max-width: 768px)':{
            width: 16,
            height:11,
        },
      },
})

export const burgerMenu = style({
    width:20,
    height:20,
})

export const burgerMenuAdaptive = style({
    display:'none',
    '@media': {
        'screen and (max-width: 768px)':{
            display: 'block',
        },
      },
})