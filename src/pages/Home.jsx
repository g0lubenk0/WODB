import { useMemo, useState } from 'react'
import { useFavorites } from '../context/FavoritesContext'
import EventForm from '../components/EventForm'
import EventList from '../components/EventList'
import Organizers from '../components/Organizers'

function Home() {
  const { events, addEvent, toggleFavorite } = useFavorites()
  const [filter, setFilter] = useState('all')

  const categories = [...new Set(events.map((event) => event.category))]

  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'favorites', label: 'Избранное' },
    ...categories.map((category) => ({ value: category, label: category })),
  ]

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (filter === 'all') {
        return true
      }
      if (filter === 'favorites') {
        return event.isFavorite
      }
      return event.category === filter
    })
  }, [events, filter])

  const emptyMessage =
    events.length === 0
      ? 'Нет мероприятий'
      : 'Нет мероприятий по этому фильтру'

  return (
    <>
      <div className="page-intro">
        <h1 className="page-title">Afisha — ближайшие мероприятия</h1>
        <p className="page-subtitle">Всего мероприятий: {events.length}</p>
      </div>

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
    </>
  )
}

export default Home
