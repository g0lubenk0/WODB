import { useFavorites } from '../context/FavoritesContext'
import EventList from '../components/EventList'

function Favorites() {
  const { events } = useFavorites()
  const favorites = events.filter((event) => event.isFavorite)

  return (
    <>
      <div className="page-intro">
        <h1 className="page-title">Избранное</h1>
        <p className="page-subtitle">
          Мероприятий в избранном: {favorites.length}
        </p>
      </div>

      <EventList events={favorites} emptyMessage="Избранных пока нет" />
    </>
  )
}

export default Favorites
