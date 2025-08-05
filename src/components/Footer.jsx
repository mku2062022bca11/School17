import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer = ({ theme, setTheme, themes }) => {
  const themeColors = {
    blue: { bg: "bg-blue-600", border: "border-blue-600", emoji: "🔵" },
    green: { bg: "bg-green-600", border: "border-green-600", emoji: "🟢" },
    purple: { bg: "bg-purple-600", border: "border-purple-600", emoji: "🟣" },
    red: { bg: "bg-red-600", border: "border-red-600", emoji: "🔴" },
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-theme-primary">
              QB365 School Academy
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Nurturing young minds with excellence in education, character
              building, and holistic development since 2010.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-theme-primary cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-theme-primary cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-theme-primary cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-theme-primary cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/admissions"
                  className="text-gray-300 hover:text-theme-primary transition-colors"
                >
                  Admissions Open
                </Link>
              </li>
              <li>
                <Link
                  to="/academics"
                  className="text-gray-300 hover:text-theme-primary transition-colors"
                >
                  Academic Calendar
                </Link>
              </li>
              <li>
                <Link
                  to="/admissions"
                  className="text-gray-300 hover:text-theme-primary transition-colors"
                >
                  Fee Structure
                </Link>
              </li>
              <li>
                <Link
                  to="/student-zone"
                  className="text-gray-300 hover:text-theme-primary transition-colors"
                >
                  Student Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-theme-primary transition-colors"
                >
                  Career Opportunities
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-theme-primary" />
                <span className="text-gray-300">
                  123 Education Street, Knowledge City
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-theme-primary" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-theme-primary" />
                <span className="text-gray-300">
                  info@greenfieldscholars.edu
                </span>
              </div>
            </div>
          </div>

          {/* Theme Switcher */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Choose Your Theme</h4>
            <p className="text-gray-300 text-sm">Personalize your experience</p>
            <div className="flex space-x-3">
              {Object.entries(themeColors).map(([key, colors]) => (
                <button
                  key={key}
                  onClick={() => setTheme(key)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 hover:scale-110 ${
                    theme === key
                      ? `${colors.bg} shadow-lg ring-4 ring-white/30`
                      : `${colors.bg} opacity-70 hover:opacity-100`
                  }`}
                  title={`Switch to ${key} theme`}
                >
                  {colors.emoji}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 QB365 School Academy. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>for education excellence</span>
            </div>
            <div className="flex space-x-4 text-sm">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-theme-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-theme-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
