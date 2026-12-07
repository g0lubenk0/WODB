import { useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import ArrowBack from '@mui/icons-material/ArrowBack'
import Star from '@mui/icons-material/Star'
import StarBorder from '@mui/icons-material/StarBorder'
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useFavorites } from '../context/FavoritesContext'
import { useToast } from '../context/ToastContext'
import RemoveFavoriteDialog from '../components/RemoveFavoriteDialog'
import { formatDate } from '../utils/formatDate'

function EventDetails() {
  const { id } = useParams()
  const { events, toggleFavorite } = useFavorites()
  const showToast = useToast()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const event = events.find((item) => String(item.id) === id)

  if (!event) {
    return (
      <Box sx={{ py: 6 }}>
        <Typography variant="h1" component="h1" sx={{ mb: 2 }}>
          Мероприятие не найдено
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Возможно, ссылка устарела или мероприятие было удалено.
        </Typography>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          startIcon={<ArrowBack />}
        >
          Вернуться к афише
        </Button>
      </Box>
    )
  }

  const handleFavoriteClick = () => {
    if (event.isFavorite) {
      setConfirmOpen(true)
      return
    }

    toggleFavorite(event.id)
    showToast('Добавлено в избранное')
  }

  const handleConfirmRemove = () => {
    toggleFavorite(event.id)
    setConfirmOpen(false)
    showToast('Удалено из избранного')
  }

  return (
    <Box sx={{ maxWidth: 860 }}>
      <Button
        component={RouterLink}
        to="/"
        startIcon={<ArrowBack />}
        sx={{ mb: 2 }}
      >
        Назад к афише
      </Button>

      <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 4 } }}>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: 'center', mb: 2 }}
        >
          <Chip label={event.category} color="primary" variant="outlined" />
          {event.isFavorite && (
            <Chip
              icon={<Star />}
              label="В избранном"
              color="secondary"
              variant="outlined"
            />
          )}
        </Stack>

        <Typography
          variant="h1"
          component="h1"
          sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, mb: 3 }}
        >
          {event.title}
        </Typography>

        <Box
          component="dl"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 2.5,
            m: 0,
            py: 2.5,
            borderTop: '1px solid',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <div>
            <Typography
              component="dt"
              variant="caption"
              color="text.secondary"
              sx={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}
            >
              Дата
            </Typography>
            <Typography component="dd" sx={{ m: 0 }}>
              <time dateTime={event.date}>{formatDate(event.date)}</time>
            </Typography>
          </div>
          <div>
            <Typography
              component="dt"
              variant="caption"
              color="text.secondary"
              sx={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}
            >
              Место
            </Typography>
            <Typography component="dd" sx={{ m: 0 }}>
              {event.location}
            </Typography>
          </div>
          <div>
            <Typography
              component="dt"
              variant="caption"
              color="text.secondary"
              sx={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}
            >
              Категория
            </Typography>
            <Typography component="dd" sx={{ m: 0 }}>
              {event.category}
            </Typography>
          </div>
          <div>
            <Typography
              component="dt"
              variant="caption"
              color="text.secondary"
              sx={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}
            >
              ID мероприятия
            </Typography>
            <Typography component="dd" sx={{ m: 0 }}>
              {event.id}
            </Typography>
          </div>
        </Box>

        <Typography sx={{ mt: 3, mb: 3, lineHeight: 1.7 }}>
          {event.description || 'Описание пока не добавлено.'}
        </Typography>

        <Button
          variant={event.isFavorite ? 'contained' : 'outlined'}
          startIcon={event.isFavorite ? <Star /> : <StarBorder />}
          onClick={handleFavoriteClick}
        >
          {event.isFavorite
            ? 'Убрать из избранного'
            : 'В избранное'}
        </Button>
      </Paper>

      <RemoveFavoriteDialog
        open={confirmOpen}
        title={event.title}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmRemove}
      />
    </Box>
  )
}

export default EventDetails
