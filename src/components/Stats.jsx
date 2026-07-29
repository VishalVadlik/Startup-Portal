import React from "react";
import { motion } from "framer-motion";
import {
  Rocket,
  Users,
  IndianRupee,
  Trophy,
} from "lucide-react";

// Stats Data
const stats = [
  {
    icon: Rocket,
    number: "500+",
    title: "Startups",
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    icon: Users,
    number: "100+",
    title: "Mentors",
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    icon: IndianRupee,
    number: "50+",
    title: "Investors",
    color: "text-yellow-600",
    bg: "bg-yellow-100",
  },
  {
    icon: Trophy,
    number: "200+",
    title: "Competitions",
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
];

const Stats = () => {
  return (
    <motion.section
      className="py-20 bg-gradient-to-b from-white to-slate-100"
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
            Our <span className="text-blue-600">Impact</span>
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Empowering startups with mentors, investors, funding opportunities,
            and innovation challenges.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 text-center shadow-md border border-slate-100"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
              >
                <motion.div
                  className={`w-20 h-20 ${item.bg} rounded-full flex items-center justify-center mx-auto`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                >
                  <Icon className={`w-10 h-10 ${item.color}`} />
                </motion.div>

                <h3 className="mt-6 text-4xl font-extrabold text-slate-900">
                  {item.number}
                </h3>

                <p className="mt-2 text-slate-600 font-medium">
                  {item.title}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default Stats;