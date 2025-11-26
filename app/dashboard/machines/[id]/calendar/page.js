async function getEvents(id) {
  const res = await fetch(process.env.NEXT_PUBLIC_URL + `/api/machines/${id}/events`, { cache: "no-store" });
  return res.json();
}

export default async function MachineCalendar({ params }) {
  const events = await getEvents(params.id);

  return (
    <div className="text-white">
      <h1 className="text-3xl text-red-500 mb-6">Calendrier Machine #{params.id}</h1>

      <section className="mb-8">
        <h2 className="text-2xl text-red-400 mb-3">Évènements</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-red-700/40">
              <th className="p-3">Titre</th>
              <th className="p-3">Lieu</th>
              <th className="p-3">Début</th>
              <th className="p-3">Fin</th>
            </tr>
          </thead>
          <tbody>
            {events.map(ev => (
              <tr key={ev.id} className="border-b border-red-700/20">
                <td className="p-3">{ev.title}</td>
                <td className="p-3">{ev.location}</td>
                <td className="p-3">{new Date(ev.startDate).toLocaleString("fr-FR")}</td>
                <td className="p-3">{new Date(ev.endDate).toLocaleString("fr-FR")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section>
        <h2 className="text-2xl text-red-400 mb-3">Ajout / édition</h2>
        <p className="opacity-80">
          Tu pourras brancher ici un formulaire client-side qui appelle <code>/api/machines/{'{id}'}/events</code>
          en POST/PUT/DELETE pour gérer les événements directement depuis l'admin.
        </p>
      </section>
    </div>
  );
}
