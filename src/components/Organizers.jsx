import { useEffect, useState } from 'react'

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
    <section className="organizers">
      <h2 className="organizers__title">Организаторы</h2>

      {loading && (
        <p className="organizers__status" role="status">
          Загрузка...
        </p>
      )}

      {!loading && error && (
        <div className="organizers__error" role="alert">
          <p>{error}</p>
          <button
            type="button"
            className="retry-button"
            onClick={retry}
          >
            Повторить
          </button>
        </div>
      )}

      {!loading && !error && (
        <ul className="organizers__list" aria-label="Список организаторов">
          {organizers.map((person) => (
            <li key={person.id} className="organizer">
              <span className="organizer__name">{person.name}</span>
              <a className="organizer__email" href={`mailto:${person.email}`}>
                {person.email}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Organizers
