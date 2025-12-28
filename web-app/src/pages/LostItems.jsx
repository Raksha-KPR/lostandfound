import React, { useState } from 'react';
import ItemCard from '../components/ItemCard';
import { Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Dummy data
const INITIAL_ITEMS = [
    { id: 1, name: 'Blue Backpack', place: 'Library', date: '2023-10-26', description: 'Nike backpack with books inside', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=300', type: 'lost', status: 'lost', contactName: 'John Doe', contactPhone: '1234567890', uid: 'user1' },
    { id: 2, name: 'Calculator', place: 'Room 304', date: '2023-10-25', description: 'Casio fx-991EX', image: null, type: 'lost', status: 'lost', contactName: 'Jane Smith', contactPhone: '9876543210', uid: 'user2' },
    { id: 3, name: 'Water Bottle', place: 'Canteen', date: '2023-10-27', description: 'Metal bottle, black color', image: 'https://images.unsplash.com/photo-1602143407151-01114192003f?auto=format&fit=crop&q=80&w=300', type: 'lost', status: 'found', contactName: 'Mike Ross', contactPhone: '5555555555', uid: 'user3' },
];

const LostItems = () => {
    const [items, setItems] = useState(INITIAL_ITEMS);
    const [searchTerm, setSearchTerm] = useState('');
    const { user } = useAuth();

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleMarkFound = (id) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, status: 'found' } : item
        ));
        alert('Item marked as found!');
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.place.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">Lost Items</h1>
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
                            isOwner={user && true /* using mock true for demo purposes, normally: user.uid === item.uid */}
                            onMarkFound={handleMarkFound}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default LostItems;
