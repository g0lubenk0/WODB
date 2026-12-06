import { useState } from 'react'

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
    <form className="event-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="event-title">Название</label>
        <input
          id="event-title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Например, выставка роботов"
          required
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'event-title-error' : undefined}
        />
        {errors.title && (
          <span className="form-error" id="event-title-error">
            {errors.title}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="event-date">Дата</label>
        <input
          id="event-date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? 'event-date-error' : undefined}
        />
        {errors.date && (
          <span className="form-error" id="event-date-error">
            {errors.date}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="event-location">Место</label>
        <input
          id="event-location"
          name="location"
          type="text"
          value={form.location}
          onChange={handleChange}
          placeholder="Город, площадка"
          required
          aria-invalid={Boolean(errors.location)}
          aria-describedby={
            errors.location ? 'event-location-error' : undefined
          }
        />
        {errors.location && (
          <span className="form-error" id="event-location-error">
            {errors.location}
          </span>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="event-category">Категория</label>
        <select
          id="event-category"
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="form-submit">
          Добавить
        </button>
      </div>
    </form>
  )
}

export default EventForm
