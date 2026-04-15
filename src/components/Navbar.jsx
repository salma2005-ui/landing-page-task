import React from "react";
import { assets, menuLinks } from "../assets/assets";
import { Link } from "react-router-dom";

const Navbar = () => {
	return (
		<div
			className={` bg-blue-100 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all`}
		>
			<Link to="/">
				<img src={assets.logo} alt="logo" className="h-8" />
			</Link>

			<div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 max-sm:p-4 transition-all">
				{menuLinks.map((link, index) => (
					<Link key={index} to={link.path}>
						{link.name}
					</Link>
				))}
				<div className=" hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56">
					<input
						type="text"
						className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
						placeholder="Search Products"
					/>
					<img src={assets.search_icon} alt="search" />
				</div>
			</div>
			<button className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-blue-700 transition-colors min-h-11 flex items-center justify-center">
				Login
			</button>
		</div>
	);
};
export default Navbar;
