// API base URL
const API_URL = 'http://localhost:5183/api/tickets';

// Get all tickets (or filter by status)
export async function getTickets(status = '') {
  const url = status ? `${API_URL}?status=${status}` : API_URL;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Failed to load tickets.');
  }

  return response.json();
}

// Create a new ticket
export async function addTicket(newTicket) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newTicket),
  });

  if (!response.ok) {
    throw new Error('Failed to create ticket.');
  }

  return response.json();
}

// Update ticket status
export async function changeTicketStatus(id, status) {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error('Failed to update status.');
  }

  return response.json();
}

// Delete a ticket
export async function removeTicket(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete ticket.');
  }
}