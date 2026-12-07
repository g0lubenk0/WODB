import { memo, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Star from '@mui/icons-material/Star'
import StarBorder from '@mui/icons-material/StarBorder'
import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  Chip,
  Stack,
  Typography,
} from '@mui/material'
import RemoveFavoriteDialog from './RemoveFavoriteDialog'
import { useToast } from '../context/ToastContext'
import { formatDate } from '../utils/formatDate'

function EventCard({ event, onToggleFavorite }) {
  const { id, title, date, location, category, description, isFavorite } =
    event
  const showToast = useToast()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const handleFavoriteClick = () => {
    if (isFavorite) {
      setConfirmOpen(true)
      return
    }

    onToggleFavorite(id)
    showToast('Добавлено в избранное')
  }

  const handleConfirmRemove = () => {
    onToggleFavorite(id)
    setConfirmOpen(false)
    showToast('Удалено из избранного')
  }

  return (
    <Card
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'border-color 0.15s, box-shadow 0.15s',
        '&:hover': {
          borderColor: 'primary.light',
          boxShadow: '0 6px 18px rgba(58, 38, 30, 0.08)',
        },
      }}
    >
      <CardActionArea
        component={RouterLink}
        to={`/events/${id}`}
        sx={{ flexGrow: 1, alignItems: 'stretch' }}
      >
        <CardContent
          sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
        >
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Chip
              label={category}
              size="small"
              color="primary"
              variant="outlined"
            />
            <Typography variant="caption" color="text.secondary">
              {formatDate(date)}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={0.5}
            sx={{ alignItems: 'flex-start' }}
          >
            {isFavorite && (
              <Star
                fontSize="small"
                color="secondary"
                sx={{ mt: 0.4 }}
                aria-hidden="true"
              />
            )}
            <Typography
              variant="h6"
              component="h2"
              sx={{ fontSize: '1.15rem', lineHeight: 1.3 }}
            >
              {title}
            </Typography>
          </Stack>

          <Typography variant="body2" color="text.secondary">
            {location}
          </Typography>

          {description && (
            <Typography variant="body2" sx={{ lineHeight: 1.55 }}>
              {description}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>

      <CardActions sx={{ p: 2, pt: 1.5 }}>
        <Button
          fullWidth
          variant={isFavorite ? 'contained' : 'outlined'}
          color="primary"
          startIcon={isFavorite ? <Star /> : <StarBorder />}
          aria-label={
            isFavorite
              ? `Убрать из избранного: ${title}`
              : `В избранное: ${title}`
          }
          aria-pressed={isFavorite}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </Button>
      </CardActions>

      <RemoveFavoriteDialog
        open={confirmOpen}
        title={title}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmRemove}
      />
    </Card>
  )
}

export default memo(EventCard)
