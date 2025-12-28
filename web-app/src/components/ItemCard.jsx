import React from 'react';
import { MapPin, Calendar, User } from 'lucide-react';
import { motion } from 'framer-motion';

const ItemCard = ({ item, isOwner, onMarkFound }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full"
        >
            <div className="relative h-48 bg-gray-200">
                {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        No Image
                    </div>
                )}
                <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold text-white ${item.type === 'lost' ? 'bg-red-500' : 'bg-green-500'}`}>
                    {item.type === 'lost' ? 'LOST' : 'FOUND'}
                </div>
            </div>

            <div className="p-5 flex-grow flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{item.description}</p>

                <div className="space-y-2 mb-4 flex-grow">
                    <div className="flex items-center text-sm text-gray-600">
                        <MapPin size={16} className="mr-2 text-primary" />
                        {item.place}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                        <Calendar size={16} className="mr-2 text-primary" />
                        {item.date}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                        <User size={16} className="mr-2 text-primary" />
                        {item.contactName} ({item.contactPhone})
                    </div>
                </div>

                {item.status === 'found' && item.type === 'lost' ? (
                    <div className="mt-auto bg-green-100 text-green-800 text-center py-2 rounded-lg font-medium">
                        Recovered
                    </div>
                ) : isOwner ? (
                    <button
                        onClick={() => onMarkFound(item.id)}
                        className="mt-auto w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-lg transition-colors"
                    >
                        Mark as Found
                    </button>
                ) : (
                    <a href={`tel:${item.contactPhone}`} className="mt-auto w-full block text-center bg-primary hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition-colors">
                        Contact
                    </a>
                )}
            </div>
        </motion.div>
    );
};

export default ItemCard;
