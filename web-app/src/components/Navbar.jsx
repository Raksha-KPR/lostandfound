import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Search, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <span className="text-2xl font-bold text-primary">Lost&Found</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex md:items-center md:space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</Link>
                        <Link to="/lost-items" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Lost Items</Link>
                        <Link to="/found-items" className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Found Items</Link>

                        {user ? (
                            <div className="flex items-center space-x-4 ml-4">
                                <Link to="/profile" className="flex items-center space-x-2 text-gray-700 hover:text-primary">
                                    <img src={user.photoURL} alt="Profile" className="h-8 w-8 rounded-full border border-gray-200" />
                                    <span className="text-sm font-medium">{user.name}</span>
                                </Link>
                                <button onClick={handleLogout} className="text-gray-500 hover:text-red-500" title="Logout">
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
                                Login
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary hover:bg-gray-50 px-3 py-2 rounded-md text-base font-medium">Home</Link>
                        <Link to="/lost-items" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary hover:bg-gray-50 px-3 py-2 rounded-md text-base font-medium">Lost Items</Link>
                        <Link to="/found-items" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary hover:bg-gray-50 px-3 py-2 rounded-md text-base font-medium">Found Items</Link>
                        {user ? (
                            <>
                                <Link to="/profile" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary hover:bg-gray-50 px-3 py-2 rounded-md text-base font-medium">Profile</Link>
                                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full text-left text-red-500 hover:bg-red-50 px-3 py-2 rounded-md text-base font-medium">Logout</button>
                            </>
                        ) : (
                            <Link to="/login" onClick={() => setIsOpen(false)} className="block text-primary hover:bg-indigo-50 px-3 py-2 rounded-md text-base font-medium">Login</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
