'use client';
import React from 'react';
import { useCart } from "../../../components/cart/CartContext";

async function fetchProduct(id){
  const res = await fetch(`/api/products/${id}`, {cache:"no-store"});
  return res.json();
}

export default function ProductPage({params}){
  const {addToCart} = useCart();
  const [product,setProduct] = React.useState(null);

  React.useEffect(()=>{
    fetchProduct(params.id).then(setProduct);
  },[]);

  if(!product) return <div className='text-white p-10'>Chargement...</div>;

  return (
    <div className="p-10 text-white">
      <h1 className="text-4xl text-red-500 font-bold mb-6">{product.name}</h1>
      {product.image && <img src={product.image} className="w-80 rounded-xl mb-6"/>}
      <p className="text-xl mb-3">{product.price} €</p>
      <p className="opacity-80 mb-6">Stock : {product.stock}</p>

      <button 
        onClick={()=>addToCart(product)}
        className="bg-red-600 px-6 py-3 rounded-md text-white shadow-[0_0_15px_#ff0000]">
        Ajouter au panier
      </button>

      <a href="/cart" className="block mt-6 text-red-400 hover:text-red-600 underline">
        Voir mon panier →
      </a>
    </div>
  );
}