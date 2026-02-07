import { ShieldCheck, Calendar, Heart } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-background relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10"></div>

            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1">
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800"
                                alt="Boutique Shop"
                                className="rounded-2xl shadow-xl w-full"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                                <p className="font-serif italic text-lg text-gray-800">"Fashion is the armor to survive the reality of everyday life."</p>
                            </div>
                        </div>
                    </div>

                    <div className="order-1 md:order-2">
                        <h2 className="text-4xl font-serif font-bold mb-6">Our Story</h2>
                        <p className="text-text-muted mb-6 leading-relaxed">
                            Welcome to Elegance, where style meets sophistication. Founded with a passion for high-quality fashion, we curate a selection of dresses and bags that empower women to feel their best.
                        </p>
                        <p className="text-text-muted mb-8 leading-relaxed">
                            We believe that luxury shouldn't be out of reach. That's why we source unique pieces that offer premium quality at accessible prices. Every item in our collection is chosen with love and attention to detail.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Quality Guarantee</h4>
                                    <p className="text-sm text-text-muted">Authentic & premium materials.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                    <Heart className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">Curated with Love</h4>
                                    <p className="text-sm text-text-muted">Handpicked fashion items.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
