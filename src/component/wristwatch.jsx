import React from 'react'
import { wristwatch } from '../data/style'

const Wristwatch = () => {
    return(
    <div className='bg-black flex justify-center items-center flex-col text-white font-medium '>

        <div className='flex justify-center flex-col text-white font-medium '>
         <h1 className='text-4xl mt-7'>Every kind of wristwatch You Need, All in One Place</h1>
         <p className='mt-10'>Curated collections across fashion, tech, home essentials, and lifestyle—crafted for quality and everyday convenience.</p>
        </div>

        
            <div className='bg-amber-50 text-black flex justify-between flex-row border-2 p-10 rounded-2xl border-neutral-800 w-200 mt-20' >
                {wristwatch.map((wristwatch) => (
                <div key={wristwatch.index}>
        
                     <div>
                        <span>&#8599;</span>
                     </div>
        
                     <div className='ml-10'><img className='ml-45' src={wristwatch.image} alt={wristwatch.name} /></div>
        
                     <h3 className='text-3xl font-bold'>{wristwatch.name}</h3>
        
                     <p>{wristwatch.description}</p>
        
                     <button className='bg-black p-6 flex justify-center rounded-2xl text-white mt-10'>{wristwatch.price}</button>
        
        
        
                </div>
                 ))}
        
            </div>


    </div>
    )
}

export default Wristwatch
