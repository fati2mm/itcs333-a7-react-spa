import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      setMessage('Name is required.');
      return;
    }
    try {
      await onAdd({ name: name.trim() });
      setName('');
      setMessage('');
    } catch {
      setMessage('Failed to add item.');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        Name <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <button type="submit">Add item</button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}