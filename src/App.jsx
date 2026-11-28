import { useEffect, useState } from 'react';
import {
  getTickets,
  addTicket,
  changeTicketStatus,
  removeTicket,
} from './services/ticketsApi';
import CreateTicketForm from './components/CreateTicketForm';
import TicketFilters from './components/TicketFilters';
import TicketsTable from './components/TicketsTable';
import './App.css';

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load tickets from the server
  async function loadTickets() {
    setLoading(true);
    setError('');
    try {
      const data = await getTickets(statusFilter);
      setTickets(data);
    } catch {
      setError('Cannot connect to server. Make sure the API is running.');
    }
    setLoading(false);
  }

  useEffect(() => {
    loadTickets();
  }, [statusFilter]);

  // Add a new ticket
  async function handleAdd(newTicket) {
    setError('');
    try {
      const created = await addTicket(newTicket);
      if (!statusFilter || created.status === statusFilter) {
        setTickets([created, ...tickets]);
      }
      return true;
    } catch {
      setError('Could not add ticket.');
      return false;
    }
  }

  // Change ticket status
  async function handleStatusChange(id, newStatus) {
    setError('');
    try {
      const updated = await changeTicketStatus(id, newStatus);
      setTickets(
        tickets
          .map((t) => (t.id === id ? updated : t))
          .filter((t) => !statusFilter || t.status === statusFilter)
      );
    } catch {
      setError('Could not update status.');
    }
  }

  // Delete ticket
  async function handleDelete(id) {
    setError('');
    try {
      await removeTicket(id);
      setTickets(tickets.filter((t) => t.id !== id));
    } catch {
      setError('Could not delete ticket.');
    }
  }

  // Filter list by title
  const visibleTickets = tickets.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Support Tickets</h1>

      {error && (
        <div className="error-box">
          <span>{error}</span>
          <button type="button" className="btn" onClick={loadTickets}>
            Retry
          </button>
        </div>
      )}

      <CreateTicketForm onAdd={handleAdd} />

      <TicketFilters
        status={statusFilter}
        onStatusChange={setStatusFilter}
        search={search}
        onSearchChange={setSearch}
      />

      {loading ? (
        <div className="card center">
          <p>Loading...</p>
        </div>
      ) : (
        <TicketsTable
          tickets={visibleTickets}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}