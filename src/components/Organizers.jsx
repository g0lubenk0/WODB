import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'

const ORGANIZERS_URL = 'https://jsonplaceholder.typicode.com/users'

function Organizers() {
  const [organizers, setOrganizers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false

    fetch(ORGANIZERS_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Сервер вернул ${response.status}`)
        }
        return response.json()
      })
      .then((data) => {
        if (!cancelled) {
          setOrganizers(data)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Не удалось загрузить список организаторов')
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [attempt])

  const retry = () => {
    setLoading(true)
    setError('')
    setAttempt(attempt + 1)
  }

  return (
    <Paper
      variant="outlined"
      sx={{ mt: 3, p: { xs: 2.5, md: 3 } }}
      aria-label="Организаторы"
    >
      <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
        Организаторы
      </Typography>

      {loading && (
        <Stack spacing={2} role="status" aria-label="Загрузка организаторов">
          {[0, 1, 2, 3].map((row) => (
            <Box key={row}>
              <Skeleton variant="text" width="38%" height={24} />
              <Skeleton variant="text" width="55%" height={18} />
            </Box>
          ))}
        </Stack>
      )}

      {!loading && error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={retry}>
              Повторить
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            columnGap: 4,
          }}
        >
          {organizers.map((person) => (
            <Box
              key={person.id}
              sx={{
                py: 1.25,
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {person.name}
              </Typography>
              <Typography
                variant="body2"
                component="a"
                href={`mailto:${person.email}`}
                color="primary"
                sx={{ textDecoration: 'none', fontSize: 13 }}
              >
                {person.email}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Paper>
  )
}

export default Organizers
