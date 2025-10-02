// src/components/Layout.js
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPhone, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';

const Layout = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-900 to-sky-500 flex items-center justify-center mr-2">
                  <FaPhone className="text-white" />
                </div>
                <Link to="/" className="font-bold text-xl">Callrolin</Link>
              </div>
              
              {/* Desktop Navigation */}
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                <Link
                  to="/"
                  className={`border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                    isActive('/') ? 'border-blue-900 text-blue-900' : ''
                  }`}
                >
                  Home
                </Link>
                <Link
                  to="/features"
                  className={`border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                    isActive('/features') ? 'border-blue-900 text-blue-900' : ''
                  }`}
                >
                  Features
                </Link>
                <Link
                  to="/pricing"
                  className={`border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                    isActive('/pricing') ? 'border-blue-900 text-blue-900' : ''
                  }`}
                >
                  Pricing
                </Link>
                <Link
                  to="/docs"
                  className={`border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                    isActive('/docs') ? 'border-blue-900 text-blue-900' : ''
                  }`}
                >
                  Documentation
                </Link>
                <Link
                  to="/blog"
                  className={`border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                    isActive('/blog') ? 'border-blue-900 text-blue-900' : ''
                  }`}
                >
                  Blog
                </Link>
                <Link
                  to="/events"
                  className={`border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                    isActive('/events') ? 'border-blue-900 text-blue-900' : ''
                  }`}
                >
                  Events
                </Link>
                <div className="relative group">
                  <button className="nav-link border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all flex items-center">
                    Company
                    <FaChevronDown className="ml-1 text-xs" />
                  </button>
                  <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0">
                    <div className="py-1">
                      <Link
                        to="/about"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        About Us
                      </Link>
                      <Link
                        to="/careers"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Careers
                      </Link>
                      <Link
                        to="/contact"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Contact Us
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center">
              {/* Dashboard Button */}
              <Link
                to="/dashboard"
                className="hidden md:block ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-900 to-sky-500 hover:from-blue-800 hover:to-sky-600 transition-all"
              >
                Dashboard
              </Link>
              
              {/* Mobile menu button */}
              <div className="md:hidden ml-4 flex items-center">
                <button
                  onClick={toggleMobileMenu}
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
                >
                  {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link
                to="/"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Home
              </Link>
              <Link
                to="/features"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Features
              </Link>
              <Link
                to="/pricing"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Pricing
              </Link>
              <Link
                to="/docs"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Documentation
              </Link>
              <Link
                to="/blog"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Blog
              </Link>
              <Link
                to="/events"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Events
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                About Us
              </Link>
              <Link
                to="/careers"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Careers
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Contact Us
              </Link>
              <Link
                to="/dashboard"
                className="block px-3 py-2 rounded-md text-base font-medium text-white bg-gradient-to-r from-blue-900 to-sky-500"
                onClick={toggleMobileMenu}
              >
                Dashboard
              </Link>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-900 to-sky-500 flex items-center justify-center mr-2">
                  <FaPhone className="text-white" />
                </div>
                <span className="font-bold text-xl">Callrolin</span>
              </div>
              <p className="text-gray-400 mb-4">AI-powered voice agents for smarter conversations across all channels.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-all">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-all">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-all">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-all">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                <li><Link to="/features" className="text-gray-400 hover:text-white transition-all">Features</Link></li>
                <li><Link to="/pricing" className="text-gray-400 hover:text-white transition-all">Pricing</Link></li>
                <li><Link to="/docs" className="text-gray-400 hover:text-white transition-all">Documentation</Link></li>
                <li><Link to="/events" className="text-gray-400 hover:text-white transition-all">Events</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-gray-400 hover:text-white transition-all">About Us</Link></li>
                <li><Link to="/careers" className="text-gray-400 hover:text-white transition-all">Careers</Link></li>
                <li><Link to="/blog" className="text-gray-400 hover:text-white transition-all">Blog</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white transition-all">Contact Us</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-all">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-all">Terms of Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-all">Cookie Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-all">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2023 Callrolin. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;