import { style } from '@vanilla-extract/css';

export const container = style({
  display: 'flex',
  flexDirection: 'row',
  width: '100%',
  height: '100vh',
  fontFamily: 'sans-serif',
});

export const contactBlock = style({
  width: '440px',
  padding: '60px 40px',
  backgroundColor: '#f8f8f8',
  color: '#1a1a1a',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
});

export const heading = style({
  fontWeight: 600,
  fontSize: '18px',
  color: '#2F3ACF',
});

export const label = style({
  fontSize: '14px',
  color: '#777',
  marginBottom: '4px',
});

export const value = style({
  fontSize: '15px',
  fontWeight: 500,
  color: '#000',
  marginBottom: '8px',
});

export const button = style({
  marginTop: '10px',
  backgroundColor: '#2F3ACF',
  color: 'white',
  fontSize: '14px',
  fontWeight: 'bold',
  padding: '10px 20px',
  borderRadius: '20px',
  border: 'none',
  width: 'fit-content',
  cursor: 'pointer',
});
