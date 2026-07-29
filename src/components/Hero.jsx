import React from "react";
import { motion } from "framer-motion";
import heroImage from "../assets/images/hero.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <motion.section
      className="py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 items-center gap-10">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-slate-900">
              Launch Your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Startup Journey
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Connect with mentors, discover government schemes, find investors,
              and transform your innovative ideas into successful startups.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/register"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-lg hover:bg-blue-700 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center"
              >
                Get Started
              </Link>

              <Link
                to="/government-schemes"
                className="px-8 py-3 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-100 hover:scale-105 transition-all duration-300 text-center"
              >
                Explore Schemes
              </Link>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-300 rounded-full blur-3xl opacity-30"></div>

            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-300 rounded-full blur-3xl opacity-30"></div>

            <motion.img
              src={heroImage}
              alt="Startup Illustration"
              className="relative w-full max-w-md mx-auto rounded-2xl shadow-2xl drop-shadow-xl"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.05 }}
            />

            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-slate-200"
              whileHover={{ scale: 1.08 }}
            >
              <p className="text-2xl font-bold text-blue-600">500+</p>
              <p className="text-sm text-slate-600">Startups Launched</p>
            </motion.div>

            <motion.div
              className="absolute -top-6 -right-6 bg-white rounded-xl shadow-xl p-4 border border-slate-200"
              whileHover={{ scale: 1.08 }}
            >
              <p className="text-2xl font-bold text-green-600">₹10Cr+</p>
              <p className="text-sm text-slate-600">Funding Raised</p>
            </motion.div>

          </motion.div>

        </div>

      </div>
    </motion.section>
  );
};

export default Hero;