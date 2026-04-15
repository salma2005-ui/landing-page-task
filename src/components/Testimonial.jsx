import React from "react";
import { assets } from "../assets/assets";

const Testimonial = () => {
	const testimonials = [
		{
			id: 1,
			name: "will Rodriguez",
			address: "Barcelona, Spain",
			image: assets.user_profile,
			testimonial:
				"iv rented cars from various compoanies,but the experience with CarRental was exceptional",
		},
		{
			id: 2,
			name: "Liam Johnson",
			address: "New York, USA",
			image: assets.testimonial_image_2,
			testimonial: "CarRental made my trip so much easier",
		},
		{
			id: 3,
			name: "Sophia Lee",
			address: "Seoul, South Korea",
			image: assets.testimonial_image_1,
			testimonial: "i highly recommend CarRental ,their fleet is amazing",
		},
	];
	return (
		<div className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-16 xl:px-24">
			<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center">
				What Our Customers Say
			</h2>
			<p className="text-gray-600 text-sm md:text-base text-center mb-8 md:mb-12">
				Real experiences from our valued clients
			</p>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
				{testimonials.map((testimonial, index) => (
					<div
						key={index}
						className="bg-white p-5 md:p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
					>
						<p className="text-gray-700 text-sm md:text-base italic mb-4 leading-relaxed">
							"{testimonial.testimonial}"
						</p>
						<div className="flex items-center gap-3 pt-4 border-t border-gray-100">
							<img
								className="w-12 h-12 rounded-full object-cover"
								src={testimonial.image}
								alt={testimonial.name}
							/>
							<div>
								<p className="font-semibold text-gray-900 text-sm md:text-base">
									{testimonial.name}
								</p>
								<p className="text-gray-500 text-xs md:text-sm">
									{testimonial.address}
								</p>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Testimonial;
