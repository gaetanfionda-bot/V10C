async function getMachines(){
  const res = await fetch(process.env.NEXT_PUBLIC_URL + "/api/machines",{cache:"no-store"});
  return res.json();
}

export default async function Machines(){
  const data = await getMachines();
  return (
    <div className='text-white'>
      <h1 className='text-3xl text-red-500 mb-6'>Machines</h1>

      <table className='w-full text-left border-collapse'>
        <thead>
          <tr className='border-b border-red-700/40'>
            <th className='p-3'>ID</th>
            <th className='p-3'>Machine ID</th>
            <th className='p-3'>Nom</th>
            <th className='p-3'>Lieu</th>
            <th className='p-3'>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map(m=>(
            <tr key={m.id} className='border-b border-red-700/20'>
              <td className='p-3'>{m.id}</td>
              <td className='p-3'>{m.machineId}</td>
              <td className='p-3'>{m.name}</td>
              <td className='p-3'>{m.location}</td>
              <td className='p-3'>{m.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}