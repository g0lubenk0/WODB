import { useState } from 'react'
import initialEvents from './data/events'
import EventForm from './components/EventForm'
import EventList from './components/EventList'
import Organizers from './components/Organizers'
import './App.css'

function App() {
  const [events, setEvents] = useState(initialEvents)
  const [filter, setFilter] = useState('all')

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

  const categories = [...new Set(events.map((event) => event.category))]

  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'favorites', label: 'Избранное' },
    ...categories.map((category) => ({ value: category, label: category })),
  ]

  const filteredEvents = events.filter((event) => {
    if (filter === 'all') {
      return true
    }
    if (filter === 'favorites') {
      return event.isFavorite
    }
    return event.category === filter
  })

  const emptyMessage =
    events.length === 0
      ? 'Нет мероприятий'
      : 'Нет мероприятий по этому фильтру'

  return (
    <div className="app">
      <header className="app-header">
        <p className="app-header__label">Афиша</p>
        <h1 className="app-header__title">Afisha — ближайшие мероприятия</h1>
        <p className="app-header__count">Всего мероприятий: {events.length}</p>
      </header>

      <main className="app-content">
        <section className="panel">
          <h2 className="panel__title">Добавить мероприятие</h2>
          <EventForm categories={categories} onAdd={addEvent} />
        </section>

        <div className="toolbar">
          <div className="filters">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                className={
                  item.value === filter
                    ? 'filter-button filter-button--active'
                    : 'filter-button'
                }
                onClick={() => setFilter(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="toolbar__counter">
            Показано: {filteredEvents.length} из {events.length}
          </p>
        </div>

        <EventList
          events={filteredEvents}
          onToggleFavorite={toggleFavorite}
          emptyMessage={emptyMessage}
        />

        <Organizers />
      </main>
    </div>
  )
}

export default App
