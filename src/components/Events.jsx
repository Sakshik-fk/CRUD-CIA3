const EventPage = ({
  // events,
  registrations,
  selectedRegistration,
  onEdit,
  onDelete,
  onView,
}) => {
  return (
    <section className="card event-card">
      <h2>Registrations</h2>
      <div className="event-content">
        <div className="registration-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Event</th>
                <th>Tickets</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.length === 0 ? (
                <tr>
                  <td colSpan="4">No registrations yet.</td>
                </tr>
              ) : (
                registrations.map((registration) => (
                  <tr key={registration.id}>
                    <td>{registration.username}</td>
                    <td>{registration.eventName}</td>
                    <td>{registration.tickets}</td>
                    <td className="actions-cell">
                      <button
                        type="button"
                        className="button-secondary button-small"
                        onClick={() => onView(registration.id)}
                      >
                        Read
                      </button>
                      <button
                        type="button"
                        className="button-secondary button-small"
                        onClick={() => onEdit(registration.id)}
                      >
                        Update
                      </button>
                      <button
                        type="button"
                        className="button-danger button-small"
                        onClick={() => onDelete(registration.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="details-card">
          <h3>Registration details</h3>
          {selectedRegistration ? (
            <div className="details-list">
              <p>
                <strong>Name:</strong> {selectedRegistration.username}
              </p>
              <p>
                <strong>Phone:</strong> {selectedRegistration.phone}
              </p>
              <p>
                <strong>Event:</strong> {selectedRegistration.eventName}
              </p>
              <p>
                <strong>Tickets:</strong> {selectedRegistration.tickets}
              </p>
              <p>
                <strong>Venue:</strong> {selectedRegistration.venue}
              </p>
              <p>
                <strong>Date:</strong> {selectedRegistration.date}
              </p>
            </div>
          ) : (
            <p>Select a registration row to read the details.</p>
          )}
        </div>
      </div>
    </section>
  )
}

export default EventPage
