import React, { useState } from 'react';
import ItemCard from '../components/ItemCard';
import { Search } from 'lucide-react';

// Dummy data
const INITIAL_ITEMS = [
    { id: 1, name: 'Umbrella', place: 'Main Gate', date: '2023-10-24', description: 'Black umbrella found near security desk', image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&q=80&w=300', type: 'found', status: 'found', contactName: 'Security', contactPhone: '1112223333', uid: 'admin' },
    { id: 2, name: 'ID Card', place: 'Lab 2', date: '2023-10-28', description: 'Student ID card of Rahul K.', image: null, type: 'found', status: 'found', contactName: 'Lab Assistant', contactPhone: '4445556666', uid: 'admin' },
];

const FoundItems = () => {
    const [items, setItems] = useState(INITIAL_ITEMS);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.place.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">Found Items</h1>
                <div className="relative w-full md:w-96">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
                        placeholder="Search by name or place..."
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>
            </div>

            {filteredItems.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                    No items found matching your search.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredItems.map(item => (
                        <ItemCard
                            key={item.id}
                            item={item}
                            isOwner={false} // Found items usually managed by admin or finder, but 'mark as found' isn't really applicable the same way
                            onMarkFound={() => { }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default FoundItems;
