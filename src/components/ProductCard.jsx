import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            {/* Image Container */}
            <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Quick Add Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                        onClick={handleAddToCart}
                        className="bg-white text-text px-6 py-3 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-all hover:bg-primary hover:text-white flex items-center gap-2 shadow-lg"
                    >
                        <Plus className="w-4 h-4" /> Add to Cart
                    </button>
                </div>
            </div>

            {/* Product Info */}
            <div className="p-5">
                <div className="text-xs text-primary font-bold uppercase tracking-wider mb-1">
                    {product.category}
                </div>
                <h3 className="text-lg font-serif font-semibold mb-2 text-gray-800">{product.name}</h3>
                <p className="text-sm text-text-muted line-clamp-2 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">
                        {product.price.toLocaleString()} FCFA
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
