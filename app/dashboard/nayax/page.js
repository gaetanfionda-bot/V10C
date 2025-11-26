async function getTransactions(){
  const res = await fetch(process.env.NEXT_PUBLIC_URL + "/api/nayax/transactions",{cache:"no-store"});
  return res.json();
}

export default async function Nayax(){
  const data = await getTransactions();
  return (
    <div className='text-white'>
      <h1 className='text-3xl text-red-500 mb-6'>Nayax - Transactions</h1>
      <table className='w-full text-left border-collapse'>
        <thead>
          <tr className='border-b border-red-700/40'>
            <th className='p-3'>ID</th>
            <th className='p-3'>Machine</th>
            <th className='p-3'>Produit</th>
            <th className='p-3'>Qté</th>
            <th className='p-3'>Montant</th>
            <th className='p-3'>Date</th>
          </tr>
        </thead>
        <tbody>
          {data.map(t=>(
            <tr key={t.id} className='border-b border-red-700/20'>
              <td className='p-3'>{t.id}</td>
              <td className='p-3'>{t.machineId}</td>
              <td className='p-3'>{t.product}</td>
              <td className='p-3'>{t.qty}</td>
              <td className='p-3'>{t.amount} €</td>
              <td className='p-3'>{t.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}