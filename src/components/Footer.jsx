import React from "react";

const Footer = () => {
	return (
		<div>
			<footer className="bg-white py-12 md:py-16 px-4 md:px-6 lg:px-16 xl:px-24 border-t border-gray-200">
				<div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
					{/* Logo & About */}
					<div className="col-span-1 md:col-span-1">
						<div className="flex items-center gap-2 mb-6">
							<div className="bg-blue-600 p-2 rounded-lg">
								{/* Car Icon SVG */}
								<svg
									className="w-5 h-5 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth="2"
										d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
									></path>
								</svg>
							</div>
							<span className="text-lg md:text-xl font-bold italic text-gray-900">
								CarRental
							</span>
						</div>
						<p className="text-gray-500 text-sm leading-relaxed mb-6">
							Premium car rental service with a wide selection of luxury and
							everyday vehicles for all your driving needs.
						</p>
						{/* Social Media Icons */}
						<div className="flex gap-4">
							<a
								href="#"
								className="text-gray-500 hover:text-blue-600 transition-colors"
							>
								<i className="fab fa-facebook"></i>
							</a>
							<a
								href="#"
								className="text-gray-500 hover:text-blue-400 transition-colors"
							>
								<i className="fab fa-twitter"></i>
							</a>
							<a
								href="#"
								className="text-gray-500 hover:text-pink-500 transition-colors"
							>
								<i className="fab fa-instagram"></i>
							</a>
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<h3 className="font-semibold text-gray-900 mb-6 text-sm uppercase tracking-wider">
							Quick Links
						</h3>
						<ul className="space-y-3 text-gray-600 text-xs md:text-sm\">
							<li>
								<a href="#" className="hover:text-blue-600 transition">
									Home
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-blue-600 transition">
									Browse Cars
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-blue-600 transition">
									List Your Car
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-blue-600 transition">
									About Us
								</a>
							</li>
						</ul>
					</div>

					{/* Resources */}
					<div>
						<h3 className="font-semibold text-gray-900 mb-6 text-sm uppercase tracking-wider">
							Resources
						</h3>
						<ul className="space-y-3 text-gray-600 text-xs md:text-sm">
							<li>
								<a href="#" className="hover:text-blue-600 transition">
									Help Center
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-blue-600 transition">
									Terms of Service
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-blue-600 transition">
									Privacy Policy
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-blue-600 transition">
									Insurance
								</a>
							</li>
						</ul>
					</div>

					{/* Contact */}
					<div>
						<h3 className="font-semibold text-gray-900 mb-6 text-sm uppercase tracking-wider">
							Contact
						</h3>
						<ul className="space-y-3 text-gray-600 text-xs md:text-sm">
							<li className="flex items-start gap-2">
								<span>1234 Luxury Drive, San Francisco, CA 94107</span>
							</li>
							<li>+1 (555) 123-4567</li>
							<li>car@example.com</li>
						</ul>
					</div>
				</div>

				{/* Bottom Copyright */}
				<div className="max-w-7xl mx-auto mt-12 md:mt-16 pt-6 md:pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-gray-500\">
					<p>© 2026 CarRental. All rights reserved.</p>
					<div className="flex gap-6">
						<a href="#" className="hover:text-gray-600">
							Terms
						</a>
						<a href="#" className="hover:text-gray-600">
							Privacy
						</a>
						<a href="#" className="hover:text-gray-600">
							Cookies
						</a>
					</div>
				</div>
			</footer>
		</div>
	);
};

export default Footer;
