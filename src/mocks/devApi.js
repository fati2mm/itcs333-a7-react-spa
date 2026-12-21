const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 },
];
const realFetch = window.fetch.bind(window);

window.fetch = async (url, options) => {
  if (url !== '/api/items') return realFetch(url, options);
  if (options?.method === 'POST') {
    const item = { id: items.length + 1, ...JSON.parse(options.body) };
    items.push(item);
    return Response.json(item, { status: 201 });
  }
  return Response.json(items);
};