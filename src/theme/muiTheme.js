// Настройки темы
import { createTheme } from '@mui/material/styles';

export function makeTheme(mode) {
  // Цветовая палитра зависит от светлого или тёмного режима
  return createTheme({
    palette: {
      mode,
      primary: { main: mode === 'dark' ? '#f49ab8' : '#a61e4d' },
      secondary: { main: mode === 'dark' ? '#9ec5ac' : '#355844' },
      background: {
        default: mode === 'dark' ? '#18191b' : '#ffffff',
        paper: mode === 'dark' ? '#242527' : '#fff'
      },
    },
    // Единые шрифты и оформление заголовков и кнопок
    typography: {
      fontFamily: 'Arial, sans-serif',
      h3: { fontWeight: 700 },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      button: { textTransform: 'none', fontWeight: 600 }
    },
    shape: { borderRadius: 10 },
    // Общие настройки компонентов Material UI
    components: { MuiButton: { defaultProps: { disableElevation: true } } },
  });
}
