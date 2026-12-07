import { Link as RouterLink, NavLink, Route, Routes } from 'react-router-dom'
import {
  AppBar,
  Box,
  Button,
  Toolbar,
  Typography,
} from '@mui/material'
import { FavoritesProvider } from './context/FavoritesContext'
import { ToastProvider } from './context/ToastContext'
import Home from './pages/Home'
import EventDetails from './pages/EventDetails'
import Favorites from './pages/Favorites'
import './App.css'

function App() {
  return (
    <ToastProvider>
      <FavoritesProvider>
        <Box className="app">
          <a className="skip-link" href="#main-content">
            Перейти к содержимому
          </a>

          <AppBar
            position="sticky"
            elevation={0}
            sx={{
              background: 'linear-gradient(120deg, #7a2c46 0%, #4f1b2f 100%)',
            }}
          >
            <Toolbar
              sx={{
                width: '100%',
                maxWidth: 1120,
                mx: 'auto',
                gap: 1,
                px: { xs: 2, sm: 3 },
              }}
            >
              <Box
                component={RouterLink}
                to="/"
                sx={{
                  color: 'inherit',
                  textDecoration: 'none',
                  mr: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, lineHeight: 1.1 }}
                >
                  Afisha
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: 10,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    opacity: 0.65,
                  }}
                >
                  афиша мероприятий
                </Typography>
              </Box>

              <Button
                color="inherit"
                component={NavLink}
                to="/"
                end
                sx={{ '&.active': { bgcolor: 'rgba(255,255,255,0.16)' } }}
              >
                Главная
              </Button>
              <Button
                color="inherit"
                component={NavLink}
                to="/favorites"
                sx={{ '&.active': { bgcolor: 'rgba(255,255,255,0.16)' } }}
              >
                Избранное
              </Button>
            </Toolbar>
          </AppBar>

          <Box component="main" className="app-content" id="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events/:id" element={<EventDetails />} />
              <Route path="/favorites" element={<Favorites />} />
            </Routes>
          </Box>
        </Box>
      </FavoritesProvider>
    </ToastProvider>
  )
}

export default App
