import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
    const {
        cartItems,
        isCartOpen,
        toggleCart,
        removeFromCart,
        updateQuantity,
        cartTotal
    } = useCart();

    if (!isCartOpen) return null;

    const handleWhatsAppCheckout = () => {
        const phoneNumber = "237676071957"; // Mrs Wandji
        // const phoneNumber = "237698945916"; // Developer (for testing, but using client's as requested)

        let message = `Hello Mrs Wandji, I would like to place an order from your website:\n\n`;

        cartItems.forEach(item => {
            message += `- ${item.quantity}x ${item.name} (${item.price.toLocaleString()} FCFA)\n`;
        });

        message += `\n*Total Estimate: ${cartTotal.toLocaleString()} FCFA*`;
        message += `\n\nPlease confirm availability. Thank you!`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    };

    return (
        <div className="fixed inset-0 z-[60]">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={toggleCart}
            ></div>

            {/* Drawer Panel */}
            <div className="absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-background">
                    <h2 className="text-2xl font-serif font-bold flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5" /> Your Cart
                    </h2>
                    <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-6 h-6 text-gray-500" />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cartItems.length === 0 ? (
                        <div className="text-center py-20 opacity-50">
                            <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                            <p className="text-lg">Your cart is empty</p>
                            <button onClick={toggleCart} className="mt-4 text-primary hover:underline font-medium">
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="w-20 h-24 rounded-lg overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                                        <p className="text-sm text-gray-500">{item.price.toLocaleString()} FCFA</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center border border-gray-200 rounded-lg">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="p-1 hover:bg-gray-50 text-gray-500"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus className="w-3 h-3" />
                                            </button>
                                            <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="p-1 hover:bg-gray-50 text-gray-500"
                                            >
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-xs text-red-500 hover:text-red-700 font-medium"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer / Checkout */}
                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-gray-100 bg-background">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-gray-500">Subtotal</span>
                            <span className="text-2xl font-bold font-serif">{cartTotal.toLocaleString()} FCFA</span>
                        </div>
                        <p className="text-xs text-center text-gray-400 mb-4">
                            Shipping & taxes calculated at checkout via WhatsApp
                        </p>
                        <button
                            onClick={handleWhatsAppCheckout}
                            className="w-full btn-whatsapp py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                        >
                            Checkout on WhatsApp
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer;
