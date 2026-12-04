function EventCard({
  id,
  title,
  date,
  location,
  category,
  description,
  isFavorite,
  onToggleFavorite,
}) {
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
      <h2 className="event-card__title">
        {isFavorite && (
          <span className="event-card__star" title="В избранном">
            ★
          </span>
        )}
        {title}
      </h2>
      <p className="event-card__location">{location}</p>
      {description && (
        <p className="event-card__description">{description}</p>
      )}
      <div className="event-card__actions">
        <button
          type="button"
          className={
            isFavorite
              ? 'favorite-button favorite-button--active'
              : 'favorite-button'
          }
          onClick={() => onToggleFavorite(id)}
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  )
}

export default EventCard
