import { style } from "@vanilla-extract/css";

export const homeSection = style({
  padding: "0 96px",
});

export const firstSectionContainer = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "18px",
  flexWrap: "wrap",
});

export const bigText = style({
  padding: " 160px 40px 32px 58px",
  fontSize: 46,
  fontWeight: 500,
});

export const blueColor = style({
  color: "blue",
  padding: 0,
  margin: 0,
});

export const containerToblockGrayFirsSection = style({
    padding:'0 56px',
    display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap:15,
});

export const blockGrayFirsSection = style({
    width:180,
    height:90,
    backgroundColor:"#e8e8e8",
    borderRadius:6,
    display:"flex",
    alignItems:"center",
    justifyContent: "center",   
    textAlign: "center",        
    marginBottom:32,
     
});

export const textGray = style({
    fontSize:14,
    color:'#828282',
   margin:'20px 30px',
});

export const bigButton = style({
    width:283,
    height:58,
    backgroundColor:'#1B18CB',
    color:'white',
    fontSize:20,
     fontFamily:"Moderustic, sans-serif",
    borderRadius:100,
    borderColor:'transparent'
    
});

export const firstBlockSection = style({
  backgroundColor: "#F5F5F5",
  height: 698,
  width: 720,
  borderRadius: 24,
  flex: "1 1 500px",
  display: "flex",
  flexDirection: "column",
});

export const secondBlockSection = style({});
