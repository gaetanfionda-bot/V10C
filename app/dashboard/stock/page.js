async function getOverview() {
  const res = await fetch(process.env.NEXT_PUBLIC_URL + "/api/stock/overview", { cache: "no-store" });
  return res.json();
}

export default async function StockPage() {
  const data = await getOverview();
  const { products = [], lowStock = [], machines = [] } = data || {};

  return (
    <div className="text-white">
      <h1 className="text-3xl text-red-500 mb-6">Stock global</h1>

      <section className="mb-10">
        <h2 className="text-2xl text-red-400 mb-3">Produits (stock global)</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-red-700/40">
              <th className="p-3">ID</th>
              <th className="p-3">Nom</th>
              <th className="p-3">Catégorie</th>
              <th className="p-3">Stock global</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className="border-b border-red-700/20">
                <td className="p-3">{p.id}</td>
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.category?.name}</td>
                <td className="p-3">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl text-red-400 mb-3">Produits en alerte (stock &lt; 5)</h2>
        {lowStock.length === 0 && <p>Aucune alerte.</p>}
        {lowStock.length > 0 && (
          <ul className="list-disc ml-6">
            {lowStock.map(p => (
              <li key={p.id}>
                {p.name} — stock : {p.stock}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-2xl text-red-400 mb-3">Machines</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-red-700/40">
              <th className="p-3">ID</th>
              <th className="p-3">Machine ID</th>
              <th className="p-3">Nom</th>
              <th className="p-3">Lieu</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {machines.map(m => (
              <tr key={m.id} className="border-b border-red-700/20">
                <td className="p-3">{m.id}</td>
                <td className="p-3">{m.machineId}</td>
                <td className="p-3">{m.name}</td>
                <td className="p-3">{m.location}</td>
                <td className="p-3">{m.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
