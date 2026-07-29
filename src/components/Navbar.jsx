import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Rocket, Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Rocket size={20} />
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900">
            Startup<span className="text-blue-600">Hub</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">

          <li>
            <Link
              to="/"
              className="text-slate-700 font-medium hover:text-blue-600 transition"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/startup-ideas"
              className="text-slate-700 font-medium hover:text-blue-600 transition"
            >
              Startup Ideas
            </Link>
          </li>

          <li>
            <Link
              to="/mentorship"
              className="text-slate-700 font-medium hover:text-blue-600 transition"
            >
              Mentorship
            </Link>
          </li>

          <li>
            <Link
              to="/government-schemes"
              className="text-slate-700 font-medium hover:text-blue-600 transition"
            >
              Schemes
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className="text-slate-700 font-medium hover:text-blue-600 transition"
            >
              Contact
            </Link>
          </li>

        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">

          <Link
            to="/login"
            className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg font-medium hover:bg-blue-50 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:bg-blue-700 transition"
          >
            Get Started
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md">

          <ul className="flex flex-col items-center gap-6 py-6">

            <li>
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="text-slate-700 font-medium hover:text-blue-600"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/startup-ideas"
                onClick={() => setMenuOpen(false)}
                className="text-slate-700 font-medium hover:text-blue-600"
              >
                Startup Ideas
              </Link>
            </li>

            <li>
              <Link
                to="/mentorship"
                onClick={() => setMenuOpen(false)}
                className="text-slate-700 font-medium hover:text-blue-600"
              >
                Mentorship
              </Link>
            </li>

            <li>
              <Link
                to="/government-schemes"
                onClick={() => setMenuOpen(false)}
                className="text-slate-700 font-medium hover:text-blue-600"
              >
                Schemes
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="text-slate-700 font-medium hover:text-blue-600"
              >
                Contact
              </Link>
            </li>

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg font-medium"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium"
            >
              Get Started
            </Link>

          </ul>

        </div>
      )}
    </nav>
  );
};

export default Navbar;