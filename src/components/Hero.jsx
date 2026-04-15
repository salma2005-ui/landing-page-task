import React from "react";
import { assets, cityList } from "../assets/assets";

const Hero = () => {
	return (
		<div className="h-screen flex flex-col items-center justify-center gap-14 bg-light text-center">
			<h1 className="text-4xl md:text-5xl font-semibold">
				Luxury Cars On Rent
			</h1>

			<form className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 md:p-6 rounded-lg md:rounded-full w-full max-w-full md:max-w-7xl mx-auto px-4 md:px-0 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]">
				<div className="flex flex-col md:flex-row justify-center items-center w-full gap-12">
					<div className="w-full md:w-auto">
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Pickup Location
						</label>
						<select
							required
							className="w-full md:w-auto py-2.5 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
						>
							<option value="">Select a location</option>
							{cityList.map((city) => (
								<option key={city} value={city}>
									{city}
								</option>
							))}
						</select>
					</div>

					<div className="flex flex-col items-start gap-2 w-full md:w-auto">
						<label
							htmlFor="pickup-date"
							className="text-sm font-medium text-gray-700"
						>
							Pick-up Date
						</label>
						<input
							type="date"
							id="pickup-date"
							min={new Date().toISOString().split("T")[0]}
							className="py-2.5 px-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-auto"
							required
						/>
					</div>

					<div className="flex flex-col items-start gap-2 w-full md:w-auto">
						<label
							htmlFor="return-date"
							className="text-sm font-medium text-gray-700"
						>
							Return Date
						</label>
						<input
							type="date"
							id="return-date"
							className="py-2.5 px-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-auto"
							required
						/>
					</div>

					<button className="flex items-center justify-center gap-2 px-8 py-2.5 mt-4 md:mt-0 w-full md:w-auto bg-blue-600 text-white rounded-full cursor-pointer font-medium hover:bg-blue-700 transition-colors min-h-11">
						<img
							src={assets.search_icon}
							className="brightness-300 h-4"
							alt="search"
						/>
						search
					</button>
				</div>
			</form>

			<img src={assets.main_car} alt="car" className="max-h-74" />
		</div>
	);
};

export default Hero;
