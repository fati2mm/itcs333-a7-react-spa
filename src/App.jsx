import { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadItems() {
      try {
        const res = await fetch('/api/items');
        if (!res.ok) throw new Error();
        setItems(await res.json());
      } catch {
        setError('Failed to load items.');
      } finally {
        setLoading(false);
      }
    }
    loadItems();
  }, []);

  async function addItem(newItem) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });
    if (!res.ok) throw new Error();
    const created = await res.json();
    setItems((current) => [...current, created]);
  }

  if (loading) return <p role="status">Loading...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <div>
      <h1>Items</h1>
      <ItemList items={items} onSelect={setSelected} />
      {selected && <ItemDetail item={selected} onClose={() => setSelected(null)} />}
      <AddItemForm onAdd={addItem} />
    </div>
  );
}