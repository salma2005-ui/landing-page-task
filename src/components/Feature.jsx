import React from 'react'
import { assets, dummyCarData } from '../assets/assets'
import CarCard from './CarCard'

const Feature = () => {
  return (
    <div className='flex flex-col items-center py-24 px-6 md:px-16 lg:px-24 xl:px-32'>

    <h3>Features</h3>
<div className='grid grid-cols-1 sm:grid-cols-4 lg:grid-col-3 gap-8 mt-18'>
{
  dummyCarData.slice(0,6).map((car)=>(
    <div key={car._id}>
     <CarCard car={car}/>
    </div>
  ))
}
</div>

<button>explore all cars<img src={assets.arrow_icon}/></button>
    </div>
  )
}

export default Feature