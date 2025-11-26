'use client';
import { useState } from "react";

export default function AddMachine(){
  const [machineId,setMachineId]=useState("");
  const [name,setName]=useState("");
  const [location,setLocation]=useState("");

  async function save(e){
    e.preventDefault();
    await fetch("/api/machines",{
      method:"POST",
      body:JSON.stringify({machineId,name,location})
    });
    window.location.href="/dashboard/machines";
  }

  return (
    <div className='text-white p-10 max-w-lg'>
      <h1 className='text-3xl text-red-500 mb-6'>Ajouter une Machine</h1>

      <form onSubmit={save} className='flex flex-col gap-4'>
        <input className='p-2 text-black' placeholder='Machine ID'
            onChange={e=>setMachineId(e.target.value)} />
        <input className='p-2 text-black' placeholder='Nom'
            onChange={e=>setName(e.target.value)} />
        <input className='p-2 text-black' placeholder='Lieu'
            onChange={e=>setLocation(e.target.value)} />

        <button className='bg-red-600 px-6 py-3 rounded-md text-white shadow-[0_0_15px_#ff0000]'>
          Ajouter
        </button>
      </form>
    </div>
  );
}