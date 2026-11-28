import { useState } from 'react';

// Form to create a new support ticket
export default function CreateTicketForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [formError, setFormError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setFormError('Please fill in both title and description.');
      return;
    }

    setFormError('');
    const ok = await onAdd({
      title: title.trim(),
      description: description.trim(),
      priority,
    });

    if (ok) {
      setTitle('');
      setDescription('');
      setPriority('Medium');
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>New Ticket</h2>

      {formError && <p className="error-text">{formError}</p>}

      <div className="form-row">
        <div className="field">
          <label>Title</label>
          <input
            type="text"
            placeholder="Write a short title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label>Description</label>
        <textarea
          rows="3"
          placeholder="Describe the problem"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-blue">
        Add Ticket
      </button>
    </form>
  );
}