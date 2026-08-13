import { useState } from 'react'
import './App.css'
import Register from './components/Register'
import EventPage from './components/Events'

const events = [
  {
    id: 'event1',
    name: 'Dance competition',
    type: 'Competition',
    resourcePerson: 'Jane Doe',
    date: '2024-09-15',
    venue: 'Hall A',
    registration: 'Open',
  },
  {
    id: 'event2',
    name: 'Theater Workshop',
    type: 'Workshop',
    resourcePerson: 'John Smith',
    date: '2024-10-02',
    venue: 'Room 12',
    registration: 'Open',
  },
  {
    id: 'event3',
    name: 'Singing Contest',
    type: 'Performance',
    resourcePerson: 'Clara Lee',
    date: '2024-11-05',
    venue: 'Hall B',
    registration: 'Open',
  },
]

function App() {
  const [registrations, setRegistrations] = useState([])
  const [selectedRegistration, setSelectedRegistration] = useState(null)

  const handleRegister = (registration) => {
    setRegistrations((current) => [
      { ...registration, id: Date.now().toString() },
      ...current,
    ])
    setSelectedRegistration(null)
  }

  const handleUpdate = (updatedRegistration) => {
    setRegistrations((current) =>
      current.map((item) =>
        item.id === updatedRegistration.id ? updatedRegistration : item,
      ),
    )
    setSelectedRegistration(null)
  }

  const handleDelete = (id) => {
    setRegistrations((current) => current.filter((item) => item.id !== id))
    setSelectedRegistration((current) => (current?.id === id ? null : current))
  }

  const handleSelect = (id) => {
    const found = registrations.find((item) => item.id === id)
    setSelectedRegistration(found || null)
  }

  const handleClear = () => {
    setSelectedRegistration(null)
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <h1>Event Management</h1>
          <p>
            Register for events and manage registrations with clear read,
            update, and delete actions.
          </p>
        </div>
      </header>

      <div className="page-grid">
        <Register
          key={selectedRegistration?.id || 'new'}
          events={events}
          selectedRegistration={selectedRegistration}
          onRegister={handleRegister}
          onUpdate={handleUpdate}
          onCancel={handleClear}
        />
        <EventPage
          events={events}
          registrations={registrations}
          selectedRegistration={selectedRegistration}
          onEdit={handleSelect}
          onDelete={handleDelete}
          onView={handleSelect}
        />
      </div>
    </main>
  )
}

export default App
