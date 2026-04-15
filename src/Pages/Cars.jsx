import React from "react";
import CarCard from "../components/CarCard";
import { assets, dummyCarData } from "../assets/assets";

const Cars = () => {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="py-8 md:py-12 px-4 md:px-6 lg:px-16 xl:px-24 bg-white border-b border-gray-200">
				<h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
					Available Cars
				</h1>
				<p className="text-gray-600 text-sm md:text-base">
					Browse our premium collection of rental vehicles
				</p>
			</div>

			<div className="px-4 md:px-6 lg:px-16 xl:px-24 py-8">
				<div className="flex items-center gap-2 bg-white px-4 py-3 rounded-lg border border-gray-300 shadow-sm max-w-md mb-8">
					<img
						src={assets.search_icon}
						className="w-4 h-4 text-gray-500"
						alt="search"
					/>
					<input
						type="text"
						placeholder="Search by make or model"
						className="w-full h-full outline-none text-gray-700 placeholder-gray-400 text-sm"
					/>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full">
					{dummyCarData.map((car, index) => (
						<div key={index}>
							<CarCard car={car} />
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default Cars;
