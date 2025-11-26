import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";

export default async function Dashboard(){
  const session = await getServerSession(authOptions);
  return(
    <div>
      <h1 className="text-4xl text-red-500 font-bold mb-6">Dashboard Overview</h1>
      <p className="text-white/80 mb-4">Bienvenue {session?.user?.email}</p>

      <div className="grid grid-cols-3 gap-6">
        <div className="p-6 bg-black border border-red-700/40 rounded-xl shadow-[0_0_15px_#ff0000]">
          <h2 className="text-xl text-red-400 mb-2">Ventes</h2>
          <p className="text-3xl font-bold">0€</p>
        </div>

        <div className="p-6 bg-black border border-red-700/40 rounded-xl shadow-[0_0_15px_#ff0000]">
          <h2 className="text-xl text-red-400 mb-2">Machines Actives</h2>
          <p className="text-3xl font-bold">0</p>
        </div>

        <div className="p-6 bg-black border border-red-700/40 rounded-xl shadow-[0_0_15px_#ff0000]">
          <h2 className="text-xl text-red-400 mb-2">Produits</h2>
          <p className="text-3xl font-bold">0</p>
        </div>
      </div>
    </div>
  );
}