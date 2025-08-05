import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const menuItems = [
    { id: "/", label: "Start", icon: "🏠" },
    { id: "/about", label: "Who We Are", icon: "👥" },
    { id: "/academics", label: "Learn with Us", icon: "📚" },
    { id: "/admissions", label: "Join Us", icon: "🎯" },
    { id: "/student-zone", label: "Scholar Space", icon: "🎓" },
    { id: "/gallery", label: "Life at GreenField", icon: "📸" },
    { id: "/contact", label: "Get in Touch", icon: "📞" },
    { id: "/faq", label: "Quick Help", icon: "❓" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => setIsOpen(false)}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-theme-primary to-theme-secondary rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">QB365 School</h1>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.id}
                to={item.id}
                className={`px-4 py-1 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-theme-primary/10 hover:text-theme-primary ${
                  location.pathname === item.id
                    ? "bg-theme-primary text-white shadow-lg"
                    : "text-gray-700"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg bg-theme-primary/10 text-theme-primary"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-2">
              {menuItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.id}
                  onClick={() => setIsOpen(false)}
                  className={`p-3 rounded-lg text-left transition-all duration-200 ${
                    location.pathname === item.id
                      ? "bg-theme-primary text-white"
                      : "bg-blue-100 text-blue-700 hover:bg-theme-primary/10"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span>{item.icon}</span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
