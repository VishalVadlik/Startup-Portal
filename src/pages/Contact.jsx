import { motion } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin,
    Send,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white py-20 px-6"
            >
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Contact <span className="text-yellow-300">Us</span>
                    </h1>

                    <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
                        Have questions or need guidance? We'd love to hear from you. Reach
                        out to us and we'll help you on your entrepreneurial journey.
                    </p>
                </div>
            </motion.section>

            <section className="py-20 bg-gray-50 px-6">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">

                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-gray-800 mb-6">
                            Get In Touch
                        </h2>

                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Whether you're an aspiring entrepreneur, startup founder, or
                            student with an innovative idea, we're here to help. Feel free
                            to contact us for guidance, mentorship, or any queries related
                            to startups and government schemes.
                        </p>

                        <div className="space-y-6">

                            {/* Email */}
                            <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md">
                                <div className="bg-blue-100 p-3 rounded-full">
                                    <Mail className="text-blue-600" size={24} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-800">Email</h3>
                                    <p className="text-gray-600">
                                        support@startupportal.com
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md">
                                <div className="bg-green-100 p-3 rounded-full">
                                    <Phone className="text-green-600" size={24} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-800">Phone</h3>
                                    <p className="text-gray-600">
                                        +91 98765 43210
                                    </p>
                                </div>
                            </div>

                            {/* Address */}
                            <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md">
                                <div className="bg-purple-100 p-3 rounded-full">
                                    <MapPin className="text-purple-600" size={24} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-800">Address</h3>
                                    <p className="text-gray-600">
                                        Entrepreneurship Development Cell,
                                        <br />
                                        Your College Name,
                                        <br />
                                        India
                                    </p>
                                </div>
                            </div>

                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 rounded-2xl shadow-lg"
                    >
                        <h2 className="text-3xl font-bold text-gray-800 mb-6">
                            Send a Message
                        </h2>

                        <form className="space-y-5">

                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <input
                                type="text"
                                placeholder="Subject"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <textarea
                                rows="5"
                                placeholder="Your Message"
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></textarea>

                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition flex justify-center items-center gap-2"
                            >
                                Send Message
                                <Send size={18} />
                            </button>

                        </form>
                    </motion.div>

                </div>
            </section>

            <Footer />
        </>
    );
};

export default Contact;