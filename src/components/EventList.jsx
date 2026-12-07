import { Box, Paper, Typography } from '@mui/material'
import EventCard from './EventCard'

function EventList({ events, onToggleFavorite, emptyMessage = 'Нет мероприятий' }) {
  if (events.length === 0) {
    return (
      <Paper
        variant="outlined"
        role="status"
        sx={{
          py: 8,
          px: 3,
          textAlign: 'center',
          borderStyle: 'dashed',
          bgcolor: 'background.paper',
        }}
      >
        <Typography variant="body1" color="text.secondary">
          {emptyMessage}
        </Typography>
      </Paper>
    )
  }

  return (
    <Box
      component="section"
      aria-label="Список мероприятий"
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, minmax(0, 1fr))',
          lg: 'repeat(3, minmax(0, 1fr))',
        },
        gap: 2.5,
        alignItems: 'stretch',
      }}
    >
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </Box>
  )
}

export default EventList
