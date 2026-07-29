import { useState } from "react";
import { motion } from "framer-motion";
import {
    Search,
    Building2,
    IndianRupee,
    Users,
    ArrowRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const schemes = [
  {
    id: 1,
    name: "Startup India",
    category: "Startup",
    benefit: "Tax Benefits & Funding Support",
    eligibility: "Registered Startups",
    description:
      "Supports startups with funding, tax exemptions, and easier compliance.",
    link: "https://www.startupindia.gov.in/",
  },
  {
    id: 2,
    name: "PMEGP",
    category: "Business",
    benefit: "Subsidy up to ₹25 Lakhs",
    eligibility: "New Entrepreneurs",
    description:
      "Financial assistance for setting up micro-enterprises in rural and urban areas.",
    link: "https://www.kviconline.gov.in/pmegp/",
  },
  {
    id: 3,
    name: "Stand-Up India",
    category: "Loan",
    benefit: "Loan from ₹10 Lakhs to ₹1 Crore",
    eligibility: "Women & SC/ST Entrepreneurs",
    description:
      "Provides bank loans to promote entrepreneurship among women and SC/ST communities.",
    link: "https://www.standupmitra.in/",
  },
  {
    id: 4,
    name: "MUDRA Loan",
    category: "Loan",
    benefit: "Loan up to ₹10 Lakhs",
    eligibility: "Small Business Owners",
    description:
      "Supports small businesses with collateral-free loans under Shishu, Kishor, and Tarun categories.",
    link: "https://www.mudra.org.in/",
  },
  {
    id: 5,
    name: "Atal Innovation Mission",
    category: "Innovation",
    benefit: "Innovation & Startup Support",
    eligibility: "Students & Startups",
    description:
      "Promotes innovation through incubation centers and startup support.",
    link: "https://aim.gov.in/",
  },
  {
    id: 6,
    name: "Digital India",
    category: "Technology",
    benefit: "Digital Infrastructure Support",
    eligibility: "Citizens & Businesses",
    description:
      "Encourages digital transformation and technology adoption across India.",
    link: "https://www.digitalindia.gov.in/",
  },
];

const categories = [
    "All",
    "Startup",
    "Business",
    "Loan",
    "Innovation",
    "Technology",
];

const FeaturesSchemes = () => {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredSchemes = schemes.filter((scheme) => {
        const matchesSearch = scheme.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            scheme.category === selectedCategory;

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
                        Explore <span className="text-yellow-300">Government Schemes</span>
                    </h1>

                    <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10">
                        Discover government initiatives, funding opportunities, and startup
                        support programs designed to help entrepreneurs grow and succeed.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center max-w-3xl mx-auto">
                        <div className="relative flex-1">
                            <Search
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                size={20}
                            />

                            <input
                                type="text"
                                placeholder="Search schemes..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
                            />
                        </div>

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

            {/* Scheme Cards */}
            <section className="py-16 bg-gray-50 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredSchemes.length > 0 ? (
                            filteredSchemes.map((scheme) => (
                                <motion.div
                                    key={scheme.id}
                                    whileHover={{ scale: 1.03 }}
                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                    className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-xl"
                                >
                                    {/* Header */}
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-blue-100 p-3 rounded-full">
                                                <Building2 className="text-blue-600" size={24} />
                                            </div>

                                            <h3 className="text-xl font-bold text-gray-800">
                                                {scheme.name}
                                            </h3>
                                        </div>

                                        <span className="bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
                                            {scheme.category}
                                        </span>
                                    </div>

                                    {/* Benefit */}
                                    <div className="flex items-start gap-3 mb-4">
                                        <IndianRupee
                                            className="text-green-600 mt-1 flex-shrink-0"
                                            size={20}
                                        />

                                        <div>
                                            <h4 className="font-semibold text-gray-800">Benefit</h4>
                                            <p className="text-gray-600 text-sm">
                                                {scheme.benefit}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Eligibility */}
                                    <div className="flex items-start gap-3 mb-4">
                                        <Users
                                            className="text-purple-600 mt-1 flex-shrink-0"
                                            size={20}
                                        />

                                        <div>
                                            <h4 className="font-semibold text-gray-800">
                                                Eligibility
                                            </h4>
                                            <p className="text-gray-600 text-sm">
                                                {scheme.eligibility}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {scheme.description}
                                    </p>

                                    {/* Button */}
                                    <a
                                        href={scheme.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition"
                                    >
                                        Official Website
                                        <ArrowRight size={18} />
                                    </a>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16">
                                <h3 className="text-2xl font-semibold text-gray-700">
                                    No Schemes Found
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Try searching with another keyword or category.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default FeaturesSchemes;