async function getEvents() {
  const res = await fetch(process.env.NEXT_PUBLIC_URL + "/api/calendar/events", { cache: "no-store" });
  return res.json();
}

export default async function GlobalCalendar() {
  const events = await getEvents();

  return (
    <div className="text-white">
      <h1 className="text-3xl text-red-500 mb-6">Calendrier global des machines</h1>

      <section className="mb-8">
        <h2 className="text-2xl text-red-400 mb-3">Vue liste</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-red-700/40">
              <th className="p-3">Machine</th>
              <th className="p-3">Titre</th>
              <th className="p-3">Lieu</th>
              <th className="p-3">Début</th>
              <th className="p-3">Fin</th>
            </tr>
          </thead>
          <tbody>
            {events.map(ev => (
              <tr key={ev.id} className="border-b border-red-700/20">
                <td className="p-3">{ev.machine?.name}</td>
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
        <h2 className="text-2xl text-red-400 mb-3">Vue calendrier (simple)</h2>
        <p className="opacity-80">
          Pour une vraie grille type Google Calendar (mois / semaine), tu pourras brancher une librairie
          comme <code>react-big-calendar</code> sur cette API <code>/api/calendar/events</code>. 
          Toute la donnée est déjà prête.
        </p>
      </section>
    </div>
  );
}
