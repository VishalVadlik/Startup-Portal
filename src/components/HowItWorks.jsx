import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Sign Up",
    description:
      "Create your account and become a part of our startup community.",
  },
  {
    number: "02",
    title: "Build Your Profile",
    description:
      "Showcase your startup idea, skills, achievements, and interests.",
  },
  {
    number: "03",
    title: "Launch & Grow",
    description:
      "Connect with mentors, investors, and funding opportunities to scale your startup.",
  },
];

const HowItWorks = () => {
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
            How It <span className="text-blue-600">Works</span>
          </h2>

          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Start your entrepreneurial journey in just three simple steps.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative bg-white p-8 rounded-2xl border border-slate-100 shadow-md text-center"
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
                className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto text-3xl font-bold shadow-lg"
                whileHover={{
                  rotate: 360,
                  scale: 1.1,
                }}
                transition={{ duration: 0.8 }}
              >
                {step.number}
              </motion.div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-7">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
};

export default HowItWorks;