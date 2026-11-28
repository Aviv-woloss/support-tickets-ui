// Table that shows all tickets and action buttons
export default function TicketsTable({ tickets, onStatusChange, onDelete }) {
  if (tickets.length === 0) {
    return (
      <div className="card center">
        <p>No tickets found.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td><strong>{ticket.title}</strong></td>
              <td>{ticket.description}</td>
              <td>{ticket.priority}</td>
              <td>{ticket.status}</td>
              <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
              <td className="actions">
                {ticket.status === 'Open' && (
                  <button
                    type="button"
                    className="btn btn-gray"
                    onClick={() => onStatusChange(ticket.id, 'InProgress')}
                  >
                    In Progress
                  </button>
                )}

                {ticket.status !== 'Closed' && (
                  <button
                    type="button"
                    className="btn btn-green"
                    onClick={() => onStatusChange(ticket.id, 'Closed')}
                  >
                    Close
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-red"
                  onClick={() => onDelete(ticket.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}