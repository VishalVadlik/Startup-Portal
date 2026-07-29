import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
    Search,
    Star,
    Briefcase,
    ArrowRight,
} from "lucide-react";
const mentors = [
    {
        id: 1,
        name: "Rahul Sharma",
        expertise: "Technology",
        experience: "10 Years",
        rating: 4.9,
        company: "Google",
        image: "https://i.pravatar.cc/300?img=11",
    },
    {
        id: 2,
        name: "Priya Patel",
        expertise: "Marketing",
        experience: "8 Years",
        rating: 4.8,
        company: "Amazon",
        image: "https://i.pravatar.cc/300?img=32",
    },
    {
        id: 3,
        name: "Amit Verma",
        expertise: "Finance",
        experience: "12 Years",
        rating: 5.0,
        company: "Deloitte",
        image: "https://i.pravatar.cc/300?img=15",
    },
    {
        id: 4,
        name: "Sneha Joshi",
        expertise: "Healthcare",
        experience: "9 Years",
        rating: 4.7,
        company: "Apollo",
        image: "https://i.pravatar.cc/300?img=47",
    },
    {
        id: 5,
        name: "Vikram Singh",
        expertise: "Agriculture",
        experience: "11 Years",
        rating: 4.9,
        company: "AgriTech",
        image: "https://i.pravatar.cc/300?img=58",
    },
    {
        id: 6,
        name: "Neha Kapoor",
        expertise: "Education",
        experience: "7 Years",
        rating: 4.8,
        company: "Byju's",
        image: "https://i.pravatar.cc/300?img=25",
    },
];
const categories = [
    "All",
    "Technology",
    "Marketing",
    "Finance",
    "Healthcare",
    "Agriculture",
    "Education",
];

const Mentors = () => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredMentors = mentors.filter((mentor) => {
        const matchesSearch = mentor.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            mentor.expertise === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <Navbar />
            <motion.section
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white py-20 px-6"
            >
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Connect with Expert <span className="text-yellow-300">Mentors</span>
                    </h1>

                    <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10">
                        Learn from experienced professionals, receive personalized guidance,
                        and accelerate your startup journey with industry experts.
                    </p>

                    {/* Search & Filter */}
                    <div className="flex flex-col md:flex-row gap-4 justify-center max-w-3xl mx-auto">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                size={20}
                            />

                            <input
                                type="text"
                                placeholder="Search mentors..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
                            />
                        </div>

                        {/* Filter */}
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-4 py-3 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
                        >
                            {categories.map((category) => (
                                <option key={category}>{category}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </motion.section>

            <section className="py-16 bg-slate-50 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredMentors.length > 0 ? (
                            filteredMentors.map((mentor) => (
                                <motion.div
                                    key={mentor.id}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.15}}
                                    className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:shadow-2xl hover:border-blue-300 transition-all duration-200"
                                >
                                    {/* Profile */}
                                    <div className="flex flex-col items-center text-center">
                                        <img
                                            src={mentor.image}
                                            alt={mentor.name}
                                            className="w-24 h-24 rounded-full object-cover border-4 border-blue-100 shadow-lg"
                                        />

                                        <h3 className="text-xl font-bold mt-4">
                                            {mentor.name}
                                        </h3>

                                        <p className="text-gray-500 mt-1">
                                            {mentor.company}
                                        </p>

                                        <span className="mt-3 bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
                                            {mentor.expertise}
                                        </span>
                                    </div>

                                    {/* Details */}
                                    <div className="mt-6 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Star
                                                    size={18}
                                                    className="text-yellow-500 fill-yellow-500"
                                                />
                                                <span>Rating</span>
                                            </div>

                                            <span className="font-semibold text-gray-800">
                                                {mentor.rating}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Briefcase
                                                    size={18}
                                                    className="text-blue-600"
                                                />
                                                <span>Experience</span>
                                            </div>

                                            <span className="font-semibold text-gray-800">
                                                {mentor.experience}
                                            </span>
                                        </div>
                                    </div>
                                    

                                    {/* Button */}
                                    <button className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300">
                                        Book Session
                                        <ArrowRight size={18} />
                                    </button>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16">
                                <h2 className="text-3xl font-bold text-gray-700">
                                    No Mentors Found
                                </h2>
                                <p className="text-gray-500 mt-3">
                                    Try a different search keyword or category.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </>

    )
}

export default Mentors
