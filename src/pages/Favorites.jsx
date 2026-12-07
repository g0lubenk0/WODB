import { Box, Typography } from '@mui/material'
import { useFavorites } from '../context/FavoritesContext'
import EventList from '../components/EventList'

function Favorites() {
  const { events, toggleFavorite } = useFavorites()
  const favorites = events.filter((event) => event.isFavorite)

  return (
    <>
      <Box className="page-intro">
        <Typography variant="h1" component="h1">
          Избранное
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Мероприятий в избранном: {favorites.length}
        </Typography>
      </Box>

      <EventList
        events={favorites}
        onToggleFavorite={toggleFavorite}
        emptyMessage="Избранных пока нет"
      />
    </>
  )
}

export default Favorites
