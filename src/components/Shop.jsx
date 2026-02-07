import { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const Shop = () => {
    const [filter, setFilter] = useState('all');

    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <section id="shop" className="py-24 bg-surface">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold mb-4">Curated Collection</h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Handpicked items that define elegance and personal style.
                    </p>

                    {/* Filter Tabs */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${filter === 'all'
                                    ? 'bg-primary text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter('dresses')}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${filter === 'dresses'
                                    ? 'bg-primary text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Dresses
                        </button>
                        <button
                            onClick={() => setFilter('bags')}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${filter === 'bags'
                                    ? 'bg-primary text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Bags
                        </button>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Shop;
