import React from 'react'
import { assets } from '../assets/assets';

const Testimonial = () => {

 const testimonials = [
  {
    id: 1,
    name: "will Rodriguez",
    address: "Barcelona, Spain",
    image: assets.user_profile,
    testimonial:'iv rented cars from various compoanies,but the experience with CarRental was exceptional'
  },
  {
    id: 2,
    name: "Liam Johnson",
    address: "New York, USA",
    image: assets.testimonial_image_2,
    testimonial:"CarRental made my trip so much easier"
  },
  {
    id: 3,
    name: "Sophia Lee",
    address: "Seoul, South Korea",
    image: assets.testimonial_image_1,
    testimonial:'i highly recommend CarRental ,their fleet is amazing'
  },
];
return (
  <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">
    
 
   <h1>what our customers say</h1>   
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18 ">
      {testimonials.map((testimonial,index) => (
        <div key={index} className="bg-white p-6 rounded-xl shadow max-w-xs">
          <div className="flex items-center gap-3">
            <img
              className="w-12 h-12 rounded-full"
              src={testimonial.image}
              alt={testimonial.name}
            />
            <div>
              <p className="font-playfair text-xl">{testimonial.name}</p>
              <p className="text-gray-500 text-sm">{testimonial.address}</p>
              <p>{testimonial.testimonial}</p>
            </div>
          </div>
        
        </div>
      ))}
    </div>
 


    </div>
  )
}

export default Testimonial