import { Link, useParams } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { formatDate } from '../utils/formatDate'

function EventDetails() {
  const { id } = useParams()
  const { events, toggleFavorite } = useFavorites()

  const event = events.find((item) => String(item.id) === id)

  if (!event) {
    return (
      <section className="not-found">
        <h1 className="page-title">Мероприятие не найдено</h1>
        <p className="page-subtitle">
          Возможно, ссылка устарела или мероприятие было удалено.
        </p>
        <Link className="back-link" to="/">
          ← Вернуться к афише
        </Link>
      </section>
    )
  }

  return (
    <section className="event-details">
      <Link className="back-link" to="/">
        ← Назад к афише
      </Link>

      <div className="event-details__top">
        <span className="event-card__category">{event.category}</span>
        {event.isFavorite && (
          <span className="event-details__favorite">★ В избранном</span>
        )}
      </div>

      <h1 className="event-details__title">{event.title}</h1>

      <dl className="event-details__meta">
        <div>
          <dt>Дата</dt>
          <dd>
            <time dateTime={event.date}>{formatDate(event.date)}</time>
          </dd>
        </div>
        <div>
          <dt>Место</dt>
          <dd>{event.location}</dd>
        </div>
        <div>
          <dt>Категория</dt>
          <dd>{event.category}</dd>
        </div>
        <div>
          <dt>ID мероприятия</dt>
          <dd>{event.id}</dd>
        </div>
      </dl>

      <p className="event-details__description">
        {event.description || 'Описание пока не добавлено.'}
      </p>

      <button
        type="button"
        className={
          event.isFavorite
            ? 'favorite-button favorite-button--active event-details__button'
            : 'favorite-button event-details__button'
        }
        onClick={() => toggleFavorite(event.id)}
      >
        {event.isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </section>
  )
}

export default EventDetails
