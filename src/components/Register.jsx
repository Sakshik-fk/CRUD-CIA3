import { useState } from 'react'

const Register = ({ events, selectedRegistration, onRegister, onUpdate, onCancel }) => {
  const defaultData = {
    username: '',
    phone: '',
    password: '',
    eventId: '',
    tickets: 1,
  }

  const [formData, setFormData] = useState(() => {
    if (selectedRegistration) {
      const selectedEvent = events.find(
        (event) => event.name === selectedRegistration.eventName,
      )

      return {
        username: selectedRegistration.username,
        phone: selectedRegistration.phone,
        password: '',
        eventId: selectedEvent?.id || '',
        tickets: selectedRegistration.tickets,
      }
    }

    return defaultData
  })

  const [message, setMessage] = useState(
    selectedRegistration ? 'Editing selected registration' : '',
  )

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((current) => ({
      ...current,
      [name]: name === 'tickets' ? Number(value) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const selectedEvent = events.find((event) => event.id === formData.eventId)

    if (!selectedEvent) {
      setMessage('Please choose an event before submitting.')
      return
    }

    const payload = {
      username: formData.username,
      phone: formData.phone,
      eventName: selectedEvent.name,
      tickets: formData.tickets,
      date: selectedEvent.date,
      venue: selectedEvent.venue,
    }

    if (selectedRegistration) {
      onUpdate({ ...payload, id: selectedRegistration.id })
      setMessage(`Updated ${payload.username}`)
    } else {
      onRegister(payload)
      setMessage(`Registered ${payload.username} for ${payload.eventName}`)
    }

    setFormData(defaultData)
  }

  const handleCancel = () => {
    setFormData(defaultData)
    onCancel()
    setMessage('Registration edit cancelled')
  }

  return (
    <section className="card form-card">
      <div className="form-header">
        <div>
          <h2>{selectedRegistration ? 'Update registration' : 'Register for an Event'}</h2>
          <p className="form-description">
            {selectedRegistration
              ? 'Change the values and click Update.'
              : 'Fill the fields and click Register.'}
          </p>
        </div>
        {selectedRegistration && (
          <button type="button" className="button-secondary" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="registration-form">
        <label htmlFor="username">Name</label>
        <input
          id="username"
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <label htmlFor="eventId">Event</label>
        <select
          id="eventId"
          name="eventId"
          value={formData.eventId}
          onChange={handleChange}
          required
        >
          <option value="">Select an event</option>
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name}
            </option>
          ))}
        </select>

        <label htmlFor="tickets">Number of Tickets</label>
        <input
          id="tickets"
          name="tickets"
          type="number"
          min="1"
          value={formData.tickets}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className={selectedRegistration ? 'button-secondary' : 'button-primary'}
        >
          {selectedRegistration ? 'Update' : 'Register'}
        </button>
      </form>

      {message && <p className="notice">{message}</p>}
    </section>
  )
}

export default Register
