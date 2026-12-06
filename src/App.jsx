import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext'
import Home from './pages/Home'
import EventDetails from './pages/EventDetails'
import Favorites from './pages/Favorites'
import './App.css'

function App() {
  return (
    <FavoritesProvider>
      <div className="app">
        <a className="skip-link" href="#main-content">
          Перейти к содержимому
        </a>

        <header className="app-header">
          <div className="app-header__inner">
            <Link className="app-header__brand" to="/">
              Afisha
              <span>афиша мероприятий</span>
            </Link>

            <nav className="app-nav" aria-label="Основная навигация">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
                }
              >
                Главная
              </NavLink>
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link'
                }
              >
                Избранное
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="app-content" id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </div>
    </FavoritesProvider>
  )
}

export default App
