
'use client';
import { useState } from 'react';

export default function VR(){
  const [angle, setAngle] = useState(0);
  const images = [
    "/vr/1.jpg",
    "/vr/2.jpg",
    "/vr/3.jpg",
    "/vr/4.jpg"
  ];

  const rotate = (dir)=>{
    setAngle(prev => prev + (dir === 'left' ? -45 : 45));
  };

  return (
    <div className='text-white h-screen w-full flex flex-col items-center justify-center gap-6'>
      <h1 className='text-4xl text-red-500 font-bold'>VR Viewer</h1>

      <div className='relative w-96 h-96 overflow-hidden rounded-xl border border-red-600 shadow-[0_0_25px_#ff0000] flex items-center justify-center'>
        <img 
          src={images[((Math.abs(Math.round(angle/45))) % images.length)]} 
          className='w-full h-full object-cover transition'
          style={{transform:`rotateY(${angle}deg)`}}
        />
      </div>

      <div className='flex gap-6'>
        <button 
          onClick={()=>rotate('left')}
          className='bg-red-600 px-6 py-3 rounded-md text-white shadow-[0_0_15px_#ff0000]'>
          ◀ Tourner
        </button>

        <button 
          onClick={()=>rotate('right')}
          className='bg-red-600 px-6 py-3 rounded-md text-white shadow-[0_0_15px_#ff0000]'>
          Tourner ▶
        </button>
      </div>
    </div>
  );
}
