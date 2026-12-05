import { createContext, useContext, useState } from 'react'
import initialEvents from '../data/events'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(initialEvents)

  const toggleFavorite = (id) => {
    setEvents(
      events.map((event) =>
        event.id === id
          ? { ...event, isFavorite: !event.isFavorite }
          : event,
      ),
    )
  }

  const addEvent = (fields) => {
    const newEvent = {
      id: Date.now(),
      ...fields,
      description: '',
      isFavorite: false,
    }

    setEvents(
      [...events, newEvent].sort(
        (first, second) => new Date(first.date) - new Date(second.date),
      ),
    )
  }

  return (
    <FavoritesContext.Provider value={{ events, toggleFavorite, addEvent }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)

  if (!context) {
    throw new Error('useFavorites используется вне FavoritesProvider')
  }

  return context
}
