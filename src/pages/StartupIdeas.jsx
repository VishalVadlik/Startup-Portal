import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
    ArrowRight,
    IndianRupee,
    Rocket,
    Leaf,
    HeartPulse,
    GraduationCap,
    ShoppingCart,
    Recycle,
} from "lucide-react";

const categoryIcons = {
    Technology: <Rocket size={22} className="text-blue-600" />,
    Agriculture: <Leaf size={22} className="text-green-600" />,
    Healthcare: <HeartPulse size={22} className="text-red-500" />,
    Education: <GraduationCap size={22} className="text-purple-600" />,
    "E-Commerce": <ShoppingCart size={22} className="text-orange-500" />,
    Sustainability: <Recycle size={22} className="text-emerald-600" />,
};

const startupIdeas = [
    {
        id: 1,
        title: "AI Resume Builder",
        category: "Technology",
        description:
            "An AI-powered platform that creates professional resumes in minutes.",
        level: "Beginner",
        investment: "₹50K - ₹2L",
    },
    {
        id: 2,
        title: "Smart Farming",
        category: "Agriculture",
        description:
            "IoT-based farming solution for crop monitoring and irrigation.",
        level: "Intermediate",
        investment: "₹2L - ₹5L",
    },
    {
        id: 3,
        title: "Online Health Care",
        category: "Healthcare",
        description:
            "Connect patients with doctors through video consultations.",
        level: "Intermediate",
        investment: "₹3L - ₹8L",
    },
    {
        id: 4,
        title: "E-Learning Platform",
        category: "Education",
        description:
            "Interactive online learning platform with quizzes and certificates.",
        level: "Beginner",
        investment: "₹1L - ₹3L",
    },
    {
        id: 5,
        title: "Local Marketplace",
        category: "E-Commerce",
        description:
            "Support local businesses with an online shopping marketplace.",
        level: "Advanced",
        investment: "₹5L+",
    },
    {
        id: 6,
        title: "Waste Recycling App",
        category: "Sustainability",
        description:
            "Encourage recycling through rewards and smart waste collection.",
        level: "Intermediate",
        investment: "₹2L - ₹6L",
    },
];

const categories = [
    "All",
    "Technology",
    "Agriculture",
    "Healthcare",
    "Education",
    "E-Commerce",
    "Sustainability",
];

const StartupIdeas = () => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredIdeas = startupIdeas.filter((idea) => {
        const matchesSearch = idea.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            idea.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50 pt-24 pb-16">
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-5xl font-extrabold text-slate-900"
                    >
                        Discover Innovative <span className="text-blue-600">Startup Ideas</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-5 max-w-2xl mx-auto text-slate-600 text-lg"
                    >
                        Explore creative startup ideas across different industries and find the
                        perfect business opportunity to begin your entrepreneurial journey.
                    </motion.p>

                    {/* Search Box */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="relative max-w-xl mx-auto mt-10"
                    >
                        <Search
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={20}
                        />

                        <input
                            type="text"
                            placeholder="Search startup ideas..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />
                    </motion.div>

                    {/* Category Buttons */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-wrap justify-center gap-3 mt-8"
                    >
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-5 py-2 rounded-full font-medium transition ${selectedCategory === category
                                    ? "bg-blue-600 text-white"
                                    : "bg-white border border-slate-300 text-slate-700 hover:bg-blue-50"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </motion.div>
                </section>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-7xl mx-auto px-6 mt-16 mb-8 text-center"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                        Explore Startup Ideas
                    </h2>

                    <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
                        Browse innovative business ideas from different industries and discover
                        opportunities that match your interests.
                    </p>
                </motion.div>
                {/* Startup Ideas Grid */}
                <section className="max-w-7xl mx-auto px-6 mt-16">
                    {filteredIdeas.length > 0 ? (
                        <motion.div
                            layout
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {filteredIdeas.map((idea) => (
                                <motion.div
                                    key={idea.id}
                                    layout
                                    whileHover={{
                                        y: -10,
                                        scale: 1.03,
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 hover:shadow-2xl"
                                >
                                    
                                    {/* Category */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            {categoryIcons[idea.category]}
                                            <span className="bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
                                                {idea.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-2xl font-bold text-slate-900 mt-5">
                                        {idea.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-slate-600 mt-3 leading-7">
                                        {idea.description}
                                    </p>

                                    {/* Details */}
                                    <div className="mt-6 flex justify-between items-center">
                                        <div>
                                            <p className="text-slate-500 text-sm mb-2">Difficulty</p>

                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${idea.level === "Beginner"
                                                        ? "bg-green-100 text-green-700"
                                                        : idea.level === "Intermediate"
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {idea.level}
                                            </span>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-slate-500 text-sm mb-2">Investment</p>

                                            <div className="flex items-center justify-end gap-1 text-blue-600 font-semibold">
                                                <IndianRupee size={16} />
                                                <span>{idea.investment}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Button */}
                                    <button className="w-full mt-8 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:gap-3">
                                        Learn More
                                        <ArrowRight size={18} />
                                    </button>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-16"
                        >
                            <h3 className="text-2xl font-bold text-slate-700">
                                No Startup Ideas Found
                            </h3>

                            <p className="text-slate-500 mt-2">
                                Try a different search keyword or select another category.
                            </p>
                        </motion.div>
                    )}
                </section>
            </main>

            <Footer />
        </>
    );
};

export default StartupIdeas;