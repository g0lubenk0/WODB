function EventCard({ title, date, location, category, description }) {
  const formattedDate = new Date(date).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <article className="event-card">
      <div className="event-card__top">
        <span className="event-card__category">{category}</span>
        <time className="event-card__date" dateTime={date}>
          {formattedDate}
        </time>
      </div>
      <h2 className="event-card__title">{title}</h2>
      <p className="event-card__location">{location}</p>
      <p className="event-card__description">{description}</p>
    </article>
  )
}

export default EventCard
