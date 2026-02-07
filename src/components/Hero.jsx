import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
            {/* Background Blob */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 z-0 pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-8 animate-fadeIn">
                    <span className="inline-block px-4 py-2 bg-accent/30 text-text-muted rounded-full text-sm font-medium tracking-wide">
                        New Collection 2026
                    </span>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
                        Discover Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">
                            Unique Style
                        </span>
                    </h1>
                    <p className="text-lg text-text-muted max-w-lg leading-relaxed">
                        Explore our curated collection of premium dresses and artisanal bags. Designed for the modern woman who values elegance and quality.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href="#shop" className="btn-primary flex items-center gap-2 group">
                            Shop Collection
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#contact" className="px-8 py-3 rounded-full border border-gray-200 font-semibold hover:bg-white hover:shadow-lg transition-all">
                            Contact Us
                        </a>
                    </div>
                </div>

                <div className="relative">
                    {/* Image Composition */}
                    <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                        <img
                            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800"
                            alt="Fashion Model"
                            className="w-full h-[600px] object-cover"
                        />
                    </div>
                    <div className="absolute top-10 -right-10 w-full h-full border-2 border-primary/20 rounded-3xl -z-10 hidden md:block"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
