import React from 'react'
import {headphone} from '../data/style'

const Headphone = ()=> {
  return (
    <div className='bg-black flex justify-center items-center flex-col text-white font-medium '>

      <div className='flex justify-between items-center mt-5 flex-col text-white font-medium '>
         <h1 className='text-4xl mt-7'>Every kind of headphone You Need, All in One Place</h1>
         <p className='mt-10'>Curated collections across fashion, tech, home essentials, and lifestyle—crafted for quality and everyday convenience.</p>
      </div>


     <div className='bg-amber-50 text-black flex justify-between items-center flex-row border-2 p-10 rounded-2xl border-neutral-800 w-200 mt-20' >
         {headphone.map((headphone) => (
        <div key={headphone.index}>

             <div>
                <span>&#8599;</span>
             </div>

             <div><img className='ml-45' src={headphone.image} alt={headphone.name} /></div>

             <h3 className='text-3xl font-bold'>{headphone.name}</h3>

             <p>{headphone.description}</p>

             <button className='bg-black p-6 flex justify-center items-center rounded-2xl text-white mt-10'>{headphone.price}</button>



        </div>
         ))}

    </div>


  </div>
  )
}

export default Headphone  