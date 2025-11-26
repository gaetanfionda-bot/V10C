'use client';
import { useState } from "react";

export default function Register(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  async function onSubmit(e){
    e.preventDefault();
    await fetch("/api/auth/register",{
      method:"POST",
      body:JSON.stringify({email,password})
    });
    window.location.href="/auth/login";
  }

  return(<div className='h-screen flex items-center justify-center flex-col gap-4'>
    <h1 className='text-3xl text-nv-accent'>Register</h1>
    <form onSubmit={onSubmit} className='flex flex-col gap-4'>
      <input className='p-2 text-black' placeholder='Email' onChange={e=>setEmail(e.target.value)}/>
      <input className='p-2 text-black' type='password' placeholder='Password' onChange={e=>setPassword(e.target.value)}/>
      <button className='bg-nv-accent text-black p-2'>Register</button>
    </form>
  </div>);
}