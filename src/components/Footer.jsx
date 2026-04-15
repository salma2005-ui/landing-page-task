import React from 'react'

const Footer = () => {
  return (
    <div>

<footer className="bg-white pt-16 pb-8 px-6 md:px-16 border-t border-gray-200">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
    
    {/* Logo & About */}
    <div className="col-span-1">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          {/* Car Icon SVG */}
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
          </svg>
        </div>
        <span className="text-xl font-bold italic text-gray-800">CarRental</span>
      </div>
      <p className="text-gray-500 text-sm leading-relaxed mb-6">
        Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
      </p>
      {/* Social Media Icons */}
      <div className="flex gap-4">
        <a href="#" className="text-gray-400 hover:text-blue-600"><i className="fab fa-facebook"></i></a>
        <a href="#" className="text-gray-400 hover:text-blue-400"><i className="fab fa-twitter"></i></a>
        <a href="#" className="text-gray-400 hover:text-pink-500"><i className="fab fa-instagram"></i></a>
      </div>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="font-bold text-gray-800 mb-6 uppercase text-sm tracking-wider">Quick Links</h3>
      <ul className="space-y-4 text-gray-600 text-sm">
        <li><a href="#" className="hover:text-blue-600 transition">Home</a></li>
        <li><a href="#" className="hover:text-blue-600 transition">Browse Cars</a></li>
        <li><a href="#" className="hover:text-blue-600 transition">List Your Car</a></li>
        <li><a href="#" className="hover:text-blue-600 transition">About Us</a></li>
      </ul>
    </div>

    {/* Resources */}
    <div>
      <h3 className="font-bold text-gray-800 mb-6 uppercase text-sm tracking-wider">Resources</h3>
      <ul className="space-y-4 text-gray-600 text-sm">
        <li><a href="#" className="hover:text-blue-600 transition">Help Center</a></li>
        <li><a href="#" className="hover:text-blue-600 transition">Terms of Service</a></li>
        <li><a href="#" className="hover:text-blue-600 transition">Privacy Policy</a></li>
        <li><a href="#" className="hover:text-blue-600 transition">Insurance</a></li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h3 className="font-bold text-gray-800 mb-6 uppercase text-sm tracking-wider">Contact</h3>
      <ul className="space-y-4 text-gray-600 text-sm">
        <li className="flex items-start gap-2">
          <span>1234 Luxury Drive, San Francisco, CA 94107</span>
        </li>
        <li>+1 (555) 123-4567</li>
        <li>car@example.com</li>
      </ul>
    </div>
  </div>

  {/* Bottom Copyright */}
  <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
    <p>© 2026 CarRental. All rights reserved.</p>
    <div className="flex gap-6">
      <a href="#" className="hover:text-gray-600">Terms</a>
      <a href="#" className="hover:text-gray-600">Privacy</a>
      <a href="#" className="hover:text-gray-600">Cookies</a>
    </div>
  </div>
</footer>


    </div>
  )
}

export default Footer