import EventCard from './EventCard'

function EventList({ events, emptyMessage = 'Нет мероприятий' }) {
  if (events.length === 0) {
    return <p className="event-list__empty">{emptyMessage}</p>
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}

export default EventList
