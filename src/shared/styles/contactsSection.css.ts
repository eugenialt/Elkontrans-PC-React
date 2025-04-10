import { style } from '@vanilla-extract/css';

export const wrapper = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: '40px',
  padding: '60px 0',
});

export const info = style({
  flex: '1',
  maxWidth: '320px',
});

export const title = style({
  fontSize: '24px',
  fontWeight: 700,
  color: '#001AFF',
  marginBottom: '20px',
});

export const label = style({
  color: '#aaa',
  fontSize: '14px',
  marginTop: '16px',
});

export const text = style({
  fontSize: '16px',
  color: '#222',
  marginTop: '4px',
  lineHeight: 1.5,
});

export const map = style({
  flex: '2',
  height: '320px',
  borderRadius: '16px',
  overflow: 'hidden',
});
