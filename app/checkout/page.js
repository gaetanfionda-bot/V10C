'use client';
import { useCart } from "../../components/cart/CartContext";

export default function Checkout(){
  const {total,clearCart} = useCart();

  async function pay(){
    clearCart();
    alert("Commande validée (simulation).");
    window.location.href='/';
  }

  return(
    <div className='p-10 text-white'>
      <h1 className='text-4xl text-red-500 font-bold mb-6'>Paiement</h1>
      <p>Total : {total} €</p>
      <button onClick={pay} className='bg-red-600 mt-6 px-8 py-3 rounded-md text-white shadow-[0_0_15px_#ff0000]'>
        Valider la commande
      </button>
    </div>
  );
}