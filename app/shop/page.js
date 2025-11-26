import Image from "next/image";

async function getProducts(){
  const res = await fetch(process.env.NEXT_PUBLIC_URL + "/api/products", {cache:"no-store"});
  return res.json();
}

export default async function Shop(){
  const products = await getProducts();
  return (
    <div className="p-10 text-white">
      <h1 className="text-4xl text-red-500 font-bold mb-10">E‑Shop</h1>
      <div className="grid grid-cols-3 gap-8">
        {products.map(p=>(
          <a key={p.id} href={"/shop/"+p.id} className="bg-black border border-red-700/40 p-5 rounded-xl shadow-[0_0_15px_#ff0000] hover:scale-105 transition">
            {p.image && <img src={p.image} className="w-full h-40 object-cover mb-4"/>}
            <h2 className="text-xl text-red-400">{p.name}</h2>
            <p className="opacity-80">{p.price} €</p>
          </a>
        ))}
      </div>
    </div>
  );
}