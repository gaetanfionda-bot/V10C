async function getProducts(){
  const res = await fetch(process.env.NEXT_PUBLIC_URL + "/api/products", {cache:"no-store"});
  return res.json();
}

export default async function Products(){
  const products = await getProducts();
  return (
    <div className='text-white'>
      <h1 className='text-3xl text-red-500 mb-6'>Produits</h1>
      <table className='w-full text-left border-collapse'>
        <thead>
          <tr className='border-b border-red-700/40'>
            <th className='p-3'>ID</th>
            <th className='p-3'>Nom</th>
            <th className='p-3'>Prix</th>
            <th className='p-3'>Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p=>(
            <tr key={p.id} className='border-b border-red-700/20'>
              <td className='p-3'>{p.id}</td>
              <td className='p-3'>{p.name}</td>
              <td className='p-3'>{p.price} €</td>
              <td className='p-3'>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}