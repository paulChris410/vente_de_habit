import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-surface">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold mb-4">Visit Our Boutique</h2>
                    <p className="text-text-muted">We'd love to meet you in person.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary/10 text-primary rounded-full">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Our Location</h3>
                                <p className="text-text-muted">Douala, Cameroun</p>
                                <p className="text-text-muted text-sm">(Exact address to be updated)</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary/10 text-primary rounded-full">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Phone & WhatsApp</h3>
                                <p className="text-text-muted">+237 6 76 07 19 57 (Mrs Wandji)</p>
                                <p className="text-text-muted">+237 6 98 94 59 16 (Support)</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary/10 text-primary rounded-full">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Email</h3>
                                <p className="text-text-muted">bashimikipaulchris@gmail.com</p>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-gray-100">
                            <h4 className="font-bold mb-4">Follow Us</h4>
                            <div className="flex gap-4">
                                <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-colors">
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a href="#" className="p-3 bg-gray-100 rounded-full hover:bg-primary hover:text-white transition-colors">
                                    <Facebook className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="bg-gray-100 rounded-2xl h-[400px] w-full flex items-center justify-center relative overflow-hidden group">
                        {/* Simulated Map */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127357.54605490219!2d9.658604632599763!3d4.047822602737677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1061128be2e1ce6d%3A0x23a31c50e04270d1!2sDouala%2C%20Cameroon!5e0!3m2!1sen!2sus!4v1707320000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale group-hover:grayscale-0 transition-all duration-700"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
