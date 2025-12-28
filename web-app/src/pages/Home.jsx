import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, PlusCircle } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative bg-primary text-white py-20 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-90"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-extrabold tracking-tight"
                    >
                        Lost Something? <br />
                        Let's Find It Together.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 text-xl md:text-2xl max-w-3xl text-indigo-100"
                    >
                        The official central hub for reporting and finding lost items on campus.
                        Connects students, faculty, and staff to recover belongings efficiently.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mt-10 flex flex-col sm:flex-row gap-4"
                    >
                        <Link to="/lost-items" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-primary bg-white hover:bg-indigo-50 md:text-lg transition-transform hover:scale-105">
                            <Search className="mr-2" size={20} />
                            Browse Lost Items
                        </Link>
                        <Link to="/report-lost" className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded-full text-white hover:bg-white hover:text-primary md:text-lg transition-all hover:scale-105">
                            <PlusCircle className="mr-2" size={20} />
                            Report Lost Item
                        </Link>
                        <Link to="/report-found" className="inline-flex items-center justify-center px-8 py-3 border-2 border-secondary bg-secondary text-base font-medium rounded-full text-white hover:bg-pink-600 hover:border-pink-600 md:text-lg transition-all hover:scale-105">
                            <PlusCircle className="mr-2" size={20} />
                            Report Found Item
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Feature Section with Image */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">How it Works</h2>
                            <div className="space-y-8">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                                            1
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium text-gray-900">Report an Item</h3>
                                        <p className="mt-2 text-gray-500">Lost something? Post details, location, and a photo. Found something? List it so the owner can find it.</p>
                                    </div>
                                </div>
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-secondary text-white">
                                            2
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium text-gray-900">Search & Match</h3>
                                        <p className="mt-2 text-gray-500">Browse the latest listings or search by category and date to find matches.</p>
                                    </div>
                                </div>
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <div className="flex items-center justify-center h-12 w-12 rounded-md bg-accent text-white">
                                            3
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-medium text-gray-900">Connect & Recover</h3>
                                        <p className="mt-2 text-gray-500">Contact the finder or owner directly through provided details to arrange a return.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-10 lg:mt-0 relative">
                            <div className="rounded-2xl shadow-xl overflow-hidden">
                                {/* Placeholder for standard image related to lost and found */}
                                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2670&auto=format&fit=crop" alt="Students on campus" className="object-cover w-full h-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
