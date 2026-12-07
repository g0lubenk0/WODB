import { useState } from 'react'
import { Box, Button, MenuItem, TextField } from '@mui/material'

function EventForm({ categories, onAdd }) {
  const [form, setForm] = useState({
    title: '',
    date: '',
    location: '',
    category: categories[0] ?? '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })

    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.title.trim()) {
      nextErrors.title = 'Введите название'
    } else if (form.title.trim().length <= 3) {
      nextErrors.title = 'Название должно быть длиннее 3 символов'
    }

    if (!form.date) {
      nextErrors.date = 'Укажите дату'
    }

    if (!form.location.trim()) {
      nextErrors.location = 'Укажите место проведения'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onAdd({
      title: form.title.trim(),
      date: form.date,
      location: form.location.trim(),
      category: form.category,
    })

    setForm({
      title: '',
      date: '',
      location: '',
      category: categories[0] ?? '',
    })
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          md: '1.5fr 1fr 1.3fr 0.9fr auto',
        },
        gap: 2,
        alignItems: 'start',
      }}
    >
      <TextField
        label="Название"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Например, выставка роботов"
        error={Boolean(errors.title)}
        helperText={errors.title}
        required
        fullWidth
      />

      <TextField
        label="Дата"
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
        error={Boolean(errors.date)}
        helperText={errors.date}
        required
        fullWidth
        slotProps={{ inputLabel: { shrink: true } }}
      />

      <TextField
        label="Место"
        name="location"
        value={form.location}
        onChange={handleChange}
        placeholder="Город, площадка"
        error={Boolean(errors.location)}
        helperText={errors.location}
        required
        fullWidth
      />

      <TextField
        select
        label="Категория"
        name="category"
        value={form.category}
        onChange={handleChange}
        fullWidth
      >
        {categories.map((category) => (
          <MenuItem key={category} value={category}>
            {category}
          </MenuItem>
        ))}
      </TextField>

      <Button
        type="submit"
        variant="contained"
        size="large"
        sx={{ height: 56, alignSelf: 'flex-start' }}
      >
        Добавить
      </Button>
    </Box>
  )
}

export default EventForm
