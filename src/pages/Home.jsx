import { useMemo, useState } from 'react'
import {
  Box,
  Button,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useFavorites } from '../context/FavoritesContext'
import { useToast } from '../context/ToastContext'
import EventForm from '../components/EventForm'
import EventList from '../components/EventList'
import Organizers from '../components/Organizers'

function Home() {
  const { events, addEvent, toggleFavorite } = useFavorites()
  const showToast = useToast()
  const [filter, setFilter] = useState('all')

  const categories = [...new Set(events.map((event) => event.category))]

  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'favorites', label: 'Избранное' },
    ...categories.map((category) => ({ value: category, label: category })),
  ]

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (filter === 'all') {
        return true
      }
      if (filter === 'favorites') {
        return event.isFavorite
      }
      return event.category === filter
    })
  }, [events, filter])

  const emptyMessage =
    events.length === 0
      ? 'Нет мероприятий'
      : 'Нет мероприятий по этому фильтру'

  const handleAdd = (fields) => {
    addEvent(fields)
    showToast('Мероприятие добавлено')
  }

  return (
    <>
      <Box className="page-intro">
        <Typography variant="h1" component="h1">
          Afisha — ближайшие мероприятия
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Всего мероприятий: {events.length}
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, mb: 3.5 }}>
        <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
          Добавить мероприятие
        </Typography>
        <EventForm categories={categories} onAdd={handleAdd} />
      </Paper>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{
          mb: 3,
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'center' },
        }}
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {filters.map((item) => (
            <Button
              key={item.value}
              size="small"
              variant={item.value === filter ? 'contained' : 'outlined'}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </Button>
          ))}
        </Box>
        <Typography variant="body2" color="text.secondary">
          Показано: {filteredEvents.length} из {events.length}
        </Typography>
      </Stack>

      <EventList
        events={filteredEvents}
        onToggleFavorite={toggleFavorite}
        emptyMessage={emptyMessage}
      />

      <Organizers />
    </>
  )
}

export default Home
