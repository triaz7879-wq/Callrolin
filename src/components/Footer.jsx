import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center mb-4">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-700 to-teal-500 flex items-center justify-center mr-2">
                                <i className="fas fa-phone text-white"></i>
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
    );
};

export default Footer;