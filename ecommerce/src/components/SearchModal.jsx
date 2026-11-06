import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Loader } from 'lucide-react'
import { API_URL } from '../api';

const SearchModal = ({ onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const inputRef = useRef(null);
    const navigate = useNavigate();

    // Auto focus input on open
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // Close on Escape key
    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    // Debounced search
    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            setSearched(false);
            return;
        }
        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                const res = await fetch(`${API_URL}/api/products/search?q=${encodeURIComponent(query)}`);
                const data = await res.json();
                setResults(data);
                setSearched(true);
            } catch (err) {
                console.error('Search error:', err);
                setResults([]);
            } finally {
                setLoading(false);
            }
        }, 350);
        return () => clearTimeout(timer);
    }, [query]);

    const handleProductClick = (productId) => {
        navigate(`/product/${productId}`);
        onClose();
    };

    return (
        <div
            className='fixed inset-0 z-50 flex items-start justify-center pt-24 px-4'
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className='w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden'>
                {/* Search Input */}
                <div className='flex items-center gap-3 px-5 py-4 border-b border-gray-100'>
                    <Search className='text-gray-400 w-5 h-5 flex-shrink-0' />
                    <input
                        ref={inputRef}
                        type='text'
                        placeholder='Search products...'
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className='flex-1 text-lg text-gray-900 outline-none placeholder-gray-400 bg-transparent'
                    />
                    {loading && <Loader className='w-4 h-4 text-gray-400 animate-spin' />}
                    <button onClick={onClose} className='text-gray-400 hover:text-gray-700 transition-colors cursor-pointer'>
                        <X className='w-5 h-5' />
                    </button>
                </div>

                {/* Results */}
                <div className='max-h-[60vh] overflow-y-auto'>
                    {results.length > 0 ? (
                        <ul className='py-2'>
                            {results.map((product) => (
                                <li
                                    key={product._id}
                                    onClick={() => handleProductClick(product.id)}
                                    className='flex items-center gap-4 px-5 py-3 hover:bg-gray-50 cursor-pointer transition-colors'
                                >
                                    <div className='w-14 h-14 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0'>
                                        <img
                                            src={product.img}
                                            alt={product.name}
                                            className='w-full h-full object-cover'
                                            onError={(e) => e.target.style.display = 'none'}
                                        />
                                    </div>
                                    <div className='flex-1 min-w-0'>
                                        <p className='font-semibold text-gray-900 truncate'>{product.name}</p>
                                        <p className='text-sm text-gray-400 truncate'>{product.subheading}</p>
                                    </div>
                                    <span className='font-bold text-gray-900 flex-shrink-0'>{product.price}</span>
                                </li>
                            ))}
                        </ul>
                    ) : searched && !loading ? (
                        <div className='py-12 text-center text-gray-400'>
                            <p className='text-lg'>No results for "<span className='text-gray-600 font-medium'>{query}</span>"</p>
                            <p className='text-sm mt-1'>Try a different search term</p>
                        </div>
                    ) : !query.trim() ? (
                        <div className='py-10 text-center text-gray-400'>
                            <p className='text-base'>Start typing to search products...</p>
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export default SearchModal;
