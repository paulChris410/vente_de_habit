import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Shop from "./components/Shop";
import About from "./components/About";
import Contact from "./components/Contact";
import CartDrawer from "./components/CartDrawer";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-text selection:bg-primary/30">
        <Navbar />
        <CartDrawer />

        <main>
          <Hero />

          {/* Promotions Banner */}
          <div className="bg-primary text-white py-3 overflow-hidden">
            <div className="container mx-auto px-6 text-center text-sm font-medium tracking-wide animate-pulse">
              ✨ FREE LOCAL DELIVERY ON ORDERS OVER 100,000 FCFA • NEW ARRIVALS JUST LANDED ✨
            </div>
          </div>

          <Shop />
          <About />
          <Contact />
        </main>

        <footer className="py-8 bg-surface border-t border-gray-100 text-center text-text-muted text-sm">
          <div className="container mx-auto px-6">
            <p>© {new Date().getFullYear()} Elegance Boutique. Designed with ❤️ by Bashimiki Paul Chris.</p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}

export default App;
