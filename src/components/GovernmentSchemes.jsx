import React from "react";
import { motion } from "framer-motion";
import { Landmark, Briefcase, HandCoins } from "lucide-react";

const schemes = [
  {
    icon: Landmark,
    title: "Startup India",
    description:
      "A flagship initiative that supports startups with recognition, funding, and tax benefits.",
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    icon: Briefcase,
    title: "Stand-Up India",
    description:
      "Provides financial assistance to entrepreneurs for setting up new businesses.",
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    icon: HandCoins,
    title: "PM Mudra Yojana",
    description:
      "Offers loans to small businesses and startups to help them grow.",
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
];

const GovernmentSchemes = () => {
  return (
    <motion.section
      className="py-20 bg-gradient-to-b from-slate-50 to-white"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl font-bold text-slate-900">
            Government <span className="text-blue-600">Schemes</span>
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Discover government initiatives that provide funding, mentorship,
            and support to help startups succeed.
          </p>
        </motion.div>

        {/* Scheme Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {schemes.map((scheme, index) => {
            const Icon = scheme.icon;

            return (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 border border-slate-100 shadow-md"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
              >
                <motion.div
                  className={`w-20 h-20 ${scheme.bg} rounded-full flex items-center justify-center`}
                  whileHover={{
                    rotate: 360,
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.8 }}
                >
                  <Icon className={`w-10 h-10 ${scheme.color}`} />
                </motion.div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {scheme.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {scheme.description}
                </p>

                <motion.button
                  className="mt-6 text-blue-600 font-semibold"
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                >
                  Learn More →
                </motion.button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </motion.section>
  );
};

export default GovernmentSchemes;