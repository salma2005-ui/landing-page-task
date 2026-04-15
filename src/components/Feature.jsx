import React from "react";
import { assets, dummyCarData } from "../assets/assets";
import CarCard from "./CarCard";

const Feature = () => {
	return (
		<div className="flex flex-col items-center py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-16 xl:px-24">
			<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
				Featured Cars
			</h2>
			<p className="text-gray-600 text-sm md:text-base mb-8 md:mb-12">
				Explore our premium selection of luxury vehicles
			</p>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full max-w-7xl">
				{dummyCarData.slice(0, 6).map((car) => (
					<div key={car._id}>
						<CarCard car={car} />
					</div>
				))}
			</div>

			<button className="mt-10 md:mt-12 px-8 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-colors flex items-center gap-2 min-h-[44px]">
				Explore all cars
				<img src={assets.arrow_icon} alt="arrow" className="h-4" />
			</button>
		</div>
	);
};

export default Feature;
