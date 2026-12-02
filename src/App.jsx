import events from './data/events'
import EventList from './components/EventList'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <p className="app-header__label">Афиша</p>
        <h1 className="app-header__title">Afisha — ближайшие мероприятия</h1>
        <p className="app-header__count">
          Всего мероприятий: {events.length}
        </p>
      </header>

      <main className="app-content">
        <EventList events={events} />
      </main>
    </div>
  )
}

export default App
