import React from "react";
import { motion } from "framer-motion";
import { Rocket, Mail, Phone, MapPin } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <motion.footer
      className="bg-slate-950 text-white pt-16 pb-8"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo & About */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="bg-blue-600 p-2 rounded-lg">
                <Rocket size={20} />
              </div>

              <h2 className="text-2xl font-bold">
                Startup<span className="text-blue-500">Hub</span>
              </h2>
            </motion.div>

            <p className="mt-5 text-slate-400 leading-7">
              Empowering entrepreneurs with mentorship, funding,
              innovation, and government startup initiatives.
            </p>

            {/* Social Icons */}
            <div className="flex gap-5 mt-6 text-2xl">
              {[FaFacebook, FaInstagram, FaLinkedin, FaTwitter].map(
                (Icon, index) => (
                  <motion.div
                    key={index}
                    whileHover={{
                      y: -6,
                      scale: 1.2,
                      rotate: 10,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon className="cursor-pointer hover:text-blue-500 transition-colors duration-300" />
                  </motion.div>
                )
              )}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-5">Quick Links</h3>

            <ul className="space-y-3 text-slate-400">
              {["Home", "Features", "Schemes", "Contact"].map((item) => (
                <motion.li
                  key={item}
                  className="cursor-pointer"
                  whileHover={{ x: 8, color: "#ffffff" }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold mb-5">Resources</h3>

            <ul className="space-y-3 text-slate-400">
              <motion.li whileHover={{ x: 8 }}>
                <Link
                  to="/startup-ideas"
                  className="hover:text-white transition-colors"
                >
                  Startup Ideas
                </Link>
              </motion.li>

              <motion.li whileHover={{ x: 8 }}>
                <Link
                  to="/mentorship"
                  className="hover:text-white transition-colors"
                >
                  Mentorship
                </Link>
              </motion.li>

              <motion.li whileHover={{ x: 8 }}>
                <Link
                  to="/government-schemes"
                  className="hover:text-white transition-colors"
                >
                  Government Schemes
                </Link>
              </motion.li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h3 className="text-xl font-semibold mb-5">Contact</h3>

            <div className="space-y-4 text-slate-400">

              <motion.div
                className="flex items-center gap-3"
                whileHover={{ x: 6 }}
              >
                <Mail size={18} />
                <span>startuphub@gmail.com</span>
              </motion.div>

              <motion.div
                className="flex items-center gap-3"
                whileHover={{ x: 6 }}
              >
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </motion.div>

              <motion.div
                className="flex items-center gap-3"
                whileHover={{ x: 6 }}
              >
                <MapPin size={18} />
                <span>Pune, Maharashtra</span>
              </motion.div>

            </div>
          </motion.div>

        </div>

        {/* Bottom */}
        <motion.div
          className="border-t border-slate-800 mt-12 pt-6 text-center text-slate-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p>© 2026 StartupHub. All Rights Reserved.</p>
        </motion.div>

      </div>
    </motion.footer>
  );
};

export default Footer;