import { createContext, useContext, useCallback, useMemo, useState } from 'react'
import initialEvents from '../data/events'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(initialEvents)

  const toggleFavorite = useCallback((id) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id
          ? { ...event, isFavorite: !event.isFavorite }
          : event,
      ),
    )
  }, [])

  const addEvent = useCallback((fields) => {
    setEvents((prevEvents) => {
      const newEvent = {
        id: Date.now(),
        ...fields,
        description: '',
        isFavorite: false,
      }

      return [...prevEvents, newEvent].sort(
        (first, second) => new Date(first.date) - new Date(second.date),
      )
    })
  }, [])

  const value = useMemo(
    () => ({ events, toggleFavorite, addEvent }),
    [events, toggleFavorite, addEvent],
  )

  return (
    <FavoritesContext.Provider value={value}>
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
