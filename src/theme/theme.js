import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#7a2c46',
      dark: '#4f1b2f',
      light: '#a35c79',
    },
    secondary: {
      main: '#d9a441',
    },
    background: {
      default: '#f6f3ee',
      paper: '#ffffff',
    },
    text: {
      primary: '#2b2523',
      secondary: '#6d625b',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
    h1: { fontSize: '2.1rem', fontWeight: 700, lineHeight: 1.2 },
    h2: { fontSize: '1.35rem', fontWeight: 700 },
    h3: { fontSize: '1.15rem', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minWidth: 320,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 14,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
  },
})

export default theme
