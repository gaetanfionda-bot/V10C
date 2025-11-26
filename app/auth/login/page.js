'use client';
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  async function onSubmit(e){
    e.preventDefault();
    await signIn("credentials",{email,password,callbackUrl:"/dashboard"});
  }

  return(<div className='h-screen flex items-center justify-center flex-col gap-4'>
    <h1 className='text-3xl text-nv-accent'>Login</h1>
    <form onSubmit={onSubmit} className='flex flex-col gap-4'>
      <input className='p-2 text-black' placeholder='Email' onChange={e=>setEmail(e.target.value)}/>
      <input className='p-2 text-black' type='password' placeholder='Password' onChange={e=>setPassword(e.target.value)}/>
      <button className='bg-nv-accent text-black p-2'>Login</button>
    </form>
  </div>);
}