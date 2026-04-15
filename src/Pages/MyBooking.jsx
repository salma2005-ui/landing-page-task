import React from "react";

const MyBooking = () => {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="py-8 md:py-12 px-4 md:px-6 lg:px-16 xl:px-24 bg-white border-b border-gray-200">
				<h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
					My Bookings
				</h1>
				<p className="text-gray-600 text-sm md:text-base">
					View and manage your rental reservations
				</p>
			</div>

			<div className="px-4 md:px-6 lg:px-16 xl:px-24 py-12">
				<div className="max-w-4xl">
					<div className="flex gap-4 mb-8">
						<button className="px-6 py-2 border-b-2 border-blue-600 text-blue-600 font-medium">
							Upcoming
						</button>
						<button className="px-6 py-2 border-b-2 border-transparent text-gray-600 font-medium hover:text-gray-900 transition-colors">
							Past
						</button>
					</div>

					<div className="bg-white rounded-lg shadow-sm p-8 text-center">
						<p className="text-gray-500 text-lg">No bookings yet</p>
						<p className="text-gray-400 text-sm mt-2">
							Start renting a car to see your bookings here
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default MyBooking;
