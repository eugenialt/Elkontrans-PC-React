import { style } from "@vanilla-extract/css";



export const title = style({
  fontFamily: "Moderustic",
  fontSize: 30,
  fontWeight: 500,
  padding: "0 0 20px 0",
  color: "#1B18CB",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 20,
      padding: "0 0 8px ",
      color:"black"
    },
  },
});

export const description = style({
  fontSize: 20,
  fontFamily: "Moderustic",
  fontWeight: 300,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});

export const titleBlack = style({
  fontFamily: "Moderustic",
  fontSize: 30,
  fontWeight: 500,
  padding: "0 0 20px 0",

  "@media": {
    "screen and (max-width: 768px)": {
      fontSize: 20,
      padding: "0 0 8px ",
      color:"#1B18CB"
    },
  },
});

export const result = style({
  marginTop: "30px",
  fontSize: "20px",
  fontWeight: "bold",
});

export const link = style({
  color: "#1300ff",
  textDecoration: "underline",
});

export const flexDivFour = style({
  padding: "35px",
  border: "1px solid #1F1F1F",
  borderRadius: 24,
  display: "flex",
  flexDirection: "column",
  width: "75%",
  justifyContent: "center",
  "@media": {
    "screen and (max-width: 768px)": {
      width:"auto"
    },
    "screen and (min-width: 1600px)": {
    width:"45%",
    },
  },
});

export const containerThree = style({
  display: "flex",
  padding: "0 0 130px 0",
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "36px 20px",
      display: "block",
    },
  },
});

export const sectionThree = style({
  scrollMarginTop: "100px",
  padding: "126px 0 ",
  display: "flex",
  alignItems: "center",
  gap: 38,
  "@media": {
    "screen and (max-width: 768px)": {
      padding: 0,
    },
  },
});

export const ulDivContainer = style({});

export const linkStyle = style({
  fontSize: 14,
  color: "#828282",
});

export const imgSmall = style({
  height: "auto",
  borderRadius: "12px",
  objectFit: "cover",
});
export const imageBlock = style({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const subtitleDecription = style({
  fontSize: 20,
  fontFamily: "Moderustic",
  fontWeight: 400,
  marginBottom: 30,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14
    },
  },
});

export const titleLogo = style({
  fontSize: 30,
  fontFamily: "Unbounded",
  fontWeight: 700,
"@media": {
    "screen and (max-width: 768px)": {
      fontSize:20,
    },
  },
});

export const labelTwo = style({
  fontSize: 20,
  fontFamily: "Moderustic",
  fontWeight: 300,
  marginBottom: 20,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});
export const valueNum = style({
  fontSize: 20,
  fontFamily: "Moderustic",
  fontWeight: 700,
  marginBottom: 20,
  "@media": {
    "screen and (max-width: 768px)": {
      fontSize:14,
    },
  },
});

export const buttonTwo = style({
  marginTop: "10px",
  fontFamily: "Moderustic",
  backgroundColor: "#1B18CB",
  color: "white",
  fontSize: 20,
  fontWeight: 500,
  padding: "17px 60px",
  borderRadius: "100px",
  border: "none",
  width: "fit-content",
  cursor: "pointer",
  "@media": {
    "screen and (max-width: 768px)": {
      padding: "8px 36px",
      fontSize: 14,
    },
  },
});

export const imgContainer = style({
  display: "flex",
  alignItems: "flex-start",
  gap: "20px",
});

export const containerLogo = style({
  width: 154,
  height: 105,
  marginBottom: 28,
  "@media": {
    "screen and (max-width: 768px)": {
      width:75,
      height:54,
    },
  },
});

export const flexContainerOne = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 4,
  marginBottom: 44,
});

export const wrapperNav = style({
    display: "flex",
    gap: 12,
    padding: "0 96px",
    marginBottom: 45,
    "@media": {
      "screen and (max-width: 768px)": {
        display: "none",
      },
    },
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
  

  export const flexContBut = style({
    display:"flex",
    flexDirection:"column"
  })

  
// Контейнер разделён на три колонки: заголовок, форма, результат
export const container = style({
 display:"flex",
 gap:50,
 padding:"50px 0 0 0",
  '@media': {
    'screen and (max-width: 768px)': {
      display: 'block',
      padding:"10px 0 0 0"
    },
  },
});

export const containerone = style({
  padding:"0 96px",
  '@media': {
    'screen and (max-width: 768px)': {
      padding:0,
    },
  },
});

// Левая панель: заголовки
export const leftPanel = style({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start',
});

// Средняя панель: форма
export const middlePanel = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  alignItems:"flex-start"
});

// Правая панель: параметры и результат
export const rightPanel = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  width:"50%",
  '@media': {
    'screen and (max-width: 768px)': {
width:"100%"    },
  },
});


// Подзаголовок
export const subtitle = style({
  fontFamily: 'Moderustic',
  fontSize: 14,
  fontWeight: 400,
  color: '#828282',
  margin: 0,
  paddingBottom: '1rem',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: 12,
      paddingBottom: '0.75rem',
    },
  },
});

// Группа переключателей (физ/юр, тип двигателя)
export const toggleGroup = style({
  display: 'flex',
  gap: 8,
  flexDirection: 'column',
  alignItems:"flex-start",
});

// Стили для активного и неактивного таба
export const activeButton = style({
  backgroundColor: '#1b18cb',
  color: '#FFFFFF',
  padding: '8px 26px',
  borderRadius: 48,
  border: 'none',
  fontFamily: 'Moderustic',
  fontSize:20,
  fontWeight: 300,
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize:15,
    },
  },
});

export const activeButtonRass = style({
  backgroundColor: '#1b18cb',
  color: '#FFFFFF',
  padding: '17px 60px',
  borderRadius: 48,
  border: 'none',
  fontFamily: 'Moderustic',
  fontSize:20,
  fontWeight: 500,
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize:15,
      padding:"10px 35px"
    },
  },
});

export const button = style({
  backgroundColor: '#FFFFFF',
  color: '#1F1F1F',
  padding: '8px 16px',
  borderRadius: 48,
  border: "1px solid #828282",
  fontFamily: 'Moderustic',
  fontSize:20,
  fontWeight: 300,
  cursor: 'pointer',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize:15,
    },
  },
});

// Поле ввода и селект
export const input = style({
  width: '285px',
  height: '45px',
  padding: '0 20px', // увеличенный внутренний отступ
  boxSizing: 'border-box',
  borderRadius: '16px',
  border: 'none',
  backgroundColor: '#F5F5F5',
  color:"#828282",
  fontFamily: 'Moderustic',
  fontSize: 14,
  outline: 'none',

  selectors: {
    '&:focus': { boxShadow: '0 0 0 2px #1300FF' },
  },
  '@media': {
    'screen and (max-width: 768px)': { fontSize: 10},
  },
});

export const engineTypeBlock = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

export const sectionTitle = style({
  fontSize: '18px',
  fontWeight: 600,
});

export const radioLabel = style({
  display: 'flex',
  alignItems: 'center',
  fontSize: '14px',
  fontWeight:300,
});


// Текст метки
export const labelText = style({
  fontFamily: 'Moderustic',
  fontSize: 20,
  fontWeight: 300,
  color: '#1F1F1F',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize:14,
      marginTop:10
    },
  },
});

// Контейнер для чекбокса
export const checkboxContainer = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
});

export const check = style({
  border:"1px solid #828282",
  borderRadius:2,
})

// Блок результата
export const resultContainer = style({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
});

export const resultLabel = style({
  fontSize: 27,
  fontWeight: 500,
  padding:"0 0 14px 0"
});

export const resultValue = style({
  fontSize: "20px",
  fontWeight: 500,
  color: "#1B18CB",
  fontFamily:"Unbounded",
  textDecoration: "underline",
  '@media': {
    'screen and (max-width: 768px)': {
      padding:"0 0 30px 0",
    },
  },
});
