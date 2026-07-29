import React from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Users,
  Trophy,
} from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Startup Ideas",
    description:
      "Explore innovative startup ideas and turn your vision into reality.",
    color: "text-yellow-500",
    bg: "bg-yellow-100",
  },
  {
    icon: Users,
    title: "Expert Mentors",
    description:
      "Connect with experienced mentors who can guide your entrepreneurial journey.",
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    icon: Trophy,
    title: "Competitions",
    description:
      "Participate in startup challenges and showcase your innovative ideas.",
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
];

const Features = () => {
  return (
    <motion.section
      className="py-20 bg-slate-50"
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
            Why Choose <span className="text-blue-600">StartupHub?</span>
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to launch, grow, and scale your startup in one
            place.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 text-center border border-slate-100 shadow-md"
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
                  className={`w-20 h-20 ${feature.bg} rounded-full flex items-center justify-center mx-auto`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.8 }}
                >
                  <Icon className={`w-10 h-10 ${feature.color}`} />
                </motion.div>

                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {feature.description}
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

export default Features;