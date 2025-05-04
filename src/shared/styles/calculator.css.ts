import { style } from "@vanilla-extract/css";

// Контейнер разделён на три колонки: заголовок, форма, результат
export const container = style({
  display: 'grid',
  gridTemplateColumns: '2fr 1fr 1fr',
  gap: '2rem',
  '@media': {
    'screen and (max-width: 768px)': {
      display: 'block',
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
});

// Заголовок калькулятора
export const title = style({
  fontFamily: 'Moderustic',
  fontSize: 30,
  fontWeight: 500,
  margin: 0,
  paddingBottom: '0.5rem',
  '@media': {
    'screen and (max-width: 768px)': {
      fontSize: 24,
      paddingBottom: '0.25rem',
    },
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
});
