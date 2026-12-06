import { memo } from 'react'
import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'

function EventCard({ event, onToggleFavorite }) {
  const { id, title, date, location, category, description, isFavorite } =
    event

  return (
    <article className="event-card">
      <Link className="event-card__body" to={`/events/${id}`}>
        <div className="event-card__top">
          <span className="event-card__category">{category}</span>
          <time className="event-card__date" dateTime={date}>
            {formatDate(date)}
          </time>
        </div>
        <h2 className="event-card__title">
          {isFavorite && (
            <span className="event-card__star" aria-hidden="true">
              ★
            </span>
          )}
          {title}
        </h2>
        <p className="event-card__location">{location}</p>
        {description && (
          <p className="event-card__description">{description}</p>
        )}
      </Link>
      <div className="event-card__actions">
        <button
          type="button"
          className={
            isFavorite
              ? 'favorite-button favorite-button--active'
              : 'favorite-button'
          }
          aria-label={
            isFavorite
              ? `Убрать из избранного: ${title}`
              : `В избранное: ${title}`
          }
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(id)}
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  )
}

export default memo(EventCard)
