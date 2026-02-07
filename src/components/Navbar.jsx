import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { cartCount, toggleCart } = useCart();

    return (
        <nav className="fixed w-full z-50 glass">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-serif font-bold text-gradient">Elegance</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#" className="font-medium hover:text-primary transition-colors">Home</a>
                        <a href="#shop" className="font-medium hover:text-primary transition-colors">Shop</a>
                        <a href="#about" className="font-medium hover:text-primary transition-colors">About</a>
                        <a href="#contact" className="font-medium hover:text-primary transition-colors">Contact</a>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-6">
                        <button className="hover:text-primary transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <button
                            onClick={toggleCart}
                            className="relative hover:text-primary transition-colors"
                            aria-label="Open Cart"
                        >
                            <ShoppingBag className="w-6 h-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            className="md:hidden hover:text-primary transition-colors"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden pt-4 pb-6 mt-4 border-t border-gray-100 animate-fadeIn">
                        <div className="flex flex-col space-y-4">
                            <a href="#" className="font-medium hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>Home</a>
                            <a href="#shop" className="font-medium hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>Shop</a>
                            <a href="#about" className="font-medium hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>About</a>
                            <a href="#contact" className="font-medium hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>Contact</a>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
