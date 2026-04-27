import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Globe, Mail, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-border mt-auto pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary-600 mb-4 inline-flex">
                            <div className="bg-primary-100 p-1.5 rounded-lg">
                                <Car size={24} className="text-primary-600" />
                            </div>
                            CarRent <span className="font-light text-text-muted text-sm">Pro</span>
                        </Link>
                        <p className="text-sm text-text-muted mb-6">
                            Premium car rental made effortless. Experience the journey of a lifetime with our highly maintained modern fleet.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors"><Globe size={16} /></a>
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors"><Mail size={16} /></a>
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:text-primary-600 hover:bg-primary-50 transition-colors"><Phone size={16} /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link to="/" className="hover:text-primary-600 transition">Home</Link></li>
                            <li><Link to="/vehicles" className="hover:text-primary-600 transition">Our Fleet</Link></li>
                            <li><Link to="/about" className="hover:text-primary-600 transition">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-primary-600 transition">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Services</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>Long-term Rentals</li>
                            <li>Corporate Accounts</li>
                            <li>Chauffeur Services</li>
                            <li>Airport Transfers</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Get in Touch</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li>123 Mobility Avenue</li>
                            <li>Tech District, NY 10001</li>
                            <li>+1 (555) 123-4567</li>
                            <li>support@carrentpro.com</li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} CarRent Pro SaaS. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-gray-900 transition">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-900 transition">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
