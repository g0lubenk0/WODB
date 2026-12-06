import EventCard from './EventCard'

function EventList({ events, onToggleFavorite, emptyMessage = 'Нет мероприятий' }) {
  if (events.length === 0) {
    return (
      <p className="event-list__empty" role="status">
        {emptyMessage}
      </p>
    )
  }

  return (
    <section className="event-list" aria-label="Список мероприятий">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  )
}

export default EventList
