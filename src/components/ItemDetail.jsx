export default function ItemDetail({ item, onClose }) {
  return (
    <section>
      <h2>Details: {item.name}</h2>
      <p>Price: {item.price != null ? `$${item.price.toFixed(2)}` : 'not set'}</p>
      <button type="button" onClick={onClose}>Close</button>
    </section>
  );
}