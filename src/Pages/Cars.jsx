import React from 'react'
import CarCard  from '../components/CarCard'
import { assets, dummyCarData } from '../assets/assets'

const Cars = () => {

  
  return (
    <div>

    <h1 className='flex flex-col items-center py-20 font-bold'>Available Cars</h1>

        <div className='flex  items-center  bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
         <img src={assets.search_icon} className='w-4 h-4 mr-2  flex items-center'  />
         <input  type='text' placeholder='Search by make ,model' className='w-full h-full outline-none text-gray-500'/>
          </div>

         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 w-full mr-2'>

         {dummyCarData.map((car,index)=>(
           <div key={index}>
            <CarCard car={car}/>
</div>
         ))}


         </div>
 


    </div>
    
  )
}

export default Cars