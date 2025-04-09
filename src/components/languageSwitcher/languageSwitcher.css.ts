import { style } from '@vanilla-extract/css';

export const switcherContainer = style({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '#f5f5f5',
  borderRadius: '9999px',
  width: 'fit-content',
});

export const button = style({
  padding: '2px 13px',
  fontSize: '14px',
  fontWeight: 600,
  border: 'none',
  cursor: 'pointer',
  background: 'transparent',
  transition: 'all 0.3s ease',
});

export const active = style({
  backgroundColor: '#1B18CB',
  color: '#ffffff',
  borderRadius: '9999px',
});

export const inactive = style({
  color: '#111111',
});
