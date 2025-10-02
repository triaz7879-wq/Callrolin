import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-transparent backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-900 to-sky-600 flex items-center justify-center mr-2">
                <i className="fas fa-phone text-white"></i>
              </div>
              <span className="font-bold text-xl text-white">Callrolin</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link
                to="/"
                className="nav-link border-transparent text-white hover:text-sky-200 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all"
              >
                Home
              </Link>
              <Link
                to="/features"
                className="nav-link border-transparent text-white hover:text-sky-200 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all"
              >
                Features
              </Link>
              <Link
                to="/pricing"
                className="nav-link border-transparent text-white hover:text-sky-200 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all"
              >
                Pricing
              </Link>
              <Link
                to="/docs"
                className="nav-link border-transparent text-white hover:text-sky-200 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all"
              >
                Documentation
              </Link>
              <Link
                to="/blog"
                className="nav-link border-transparent text-white hover:text-sky-200 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all"
              >
                Blog
              </Link>
              <Link
                to="/events"
                className="nav-link border-transparent text-white hover:text-sky-200 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all"
              >
                Events
              </Link>

              {/* Dropdown */}
              <div className="relative group">
                <button className="nav-link border-transparent text-white hover:text-sky-200 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-all flex items-center">
                  Company
                  <i className="fas fa-chevron-down ml-1 text-xs"></i>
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

          {/* Right Side */}
          <div className="flex items-center">
            <Link
              to="/dashboard"
              className="hidden md:block ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-900 to-sky-500 hover:from-sky-600 hover:to-blue-900 transition-all transform hover:-translate-y-1 shadow-lg"
            >
              Dashboard
            </Link>

            {/* Mobile Menu Button */}
            <div className="md:hidden ml-4 flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-sky-200 hover:bg-white/10 focus:outline-none"
              >
                <i className="fas fa-bars"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/70 backdrop-blur-md border-t border-white/10">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              Home
            </Link>
            <Link
              to="/features"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              Features
            </Link>
            <Link
              to="/pricing"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              Pricing
            </Link>
            <Link
              to="/docs"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              Documentation
            </Link>
            <Link
              to="/blog"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              Blog
            </Link>
            <Link
              to="/events"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              Events
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              About Us
            </Link>
            <Link
              to="/careers"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              Careers
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-sky-200 hover:bg-white/10"
            >
              Contact Us
            </Link>
            <Link
              to="/dashboard"
              className="block px-3 py-2 rounded-md text-base font-medium text-white bg-gradient-to-r from-blue-900 to-sky-500 hover:from-sky-600 hover:to-blue-900"
            >
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
