import { motion } from "framer-motion";
import { UserPlus } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Register = () => {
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
                    <UserPlus
                        size={60}
                        className="mx-auto mb-6 text-yellow-300"
                    />

                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Join Our <span className="text-yellow-300">Startup Community</span>
                    </h1>

                    <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
                        Register today to discover startup ideas, connect with mentors,
                        and explore government schemes designed to support your
                        entrepreneurial journey.
                    </p>
                </div>
            </motion.section>
            <section className="py-20 bg-gray-50 px-6">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl shadow-xl p-8 md:p-10"
                    >
                        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
                            Register Your Startup
                        </h2>

                        <form className="grid md:grid-cols-2 gap-6">

                            {/* Full Name */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Startup Name */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Startup Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter startup name"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Startup Category
                                </label>

                                <select
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option>Technology</option>
                                    <option>E-Commerce</option>
                                    <option>Healthcare</option>
                                    <option>Education</option>
                                    <option>Agriculture</option>
                                    <option>Finance</option>
                                    <option>Food & Beverage</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            {/* City */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    City
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your city"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    placeholder="Create password"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Confirm Password
                                </label>

                                <input
                                    type="password"
                                    placeholder="Confirm password"
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Register Button */}
                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300"
                                >
                                    Register Now
                                </button>
                            </div>

                        </form>

                        <p className="text-center text-gray-600 mt-6">
                            Already have an account?{" "}
                            <span className="text-blue-600 font-semibold cursor-pointer hover:underline">
                                Sign In
                            </span>
                        </p>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Register;
