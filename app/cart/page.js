'use client';
import { useCart } from "../../components/cart/CartContext";

export default function CartPage(){
  const {cart,removeItem,clearCart,total} = useCart();

  return (
    <div className='p-10 text-white'>
      <h1 className='text-4xl text-red-500 font-bold mb-6'>Panier</h1>

      {cart.length===0 && <p>Ton panier est vide.</p>}

      <div className='flex flex-col gap-4'>
        {cart.map(item=>(
          <div key={item.id} className='border border-red-700/40 p-4 rounded-xl shadow-[0_0_15px_#ff0000] flex justify-between'>
            <div>
              <h2 className='text-xl text-red-400'>{item.name}</h2>
              <p>{item.price} € x {item.qty}</p>
            </div>
            <button onClick={()=>removeItem(item.id)} className='text-red-400 hover:text-red-600'>Supprimer</button>
          </div>
        ))}
      </div>

      {cart.length>0 && (
        <div className='mt-8'>
          <h2 className='text-2xl mb-4'>Total : {total} €</h2>
          <a href='/checkout' className='bg-red-600 px-8 py-3 rounded-md text-white shadow-[0_0_15px_#ff0000]'>
            Passer au paiement
          </a>
        </div>
      )}
    </div>
  );
}