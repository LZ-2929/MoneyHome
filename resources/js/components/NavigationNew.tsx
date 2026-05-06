import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import logoImage from "../../imports/Art_1.png";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function NavigationNew({
  currentPage,
  onNavigate,
}: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Personal", page: "personal" },
    { name: "Business", page: "business" },
    { name: "Services", page: "services" },
    { name: "Exchange", page: "rates" },
    { name: "Location", page: "location" },
    { name: "About Us", page: "about" },
    { name: "Contact", page: "contact" },
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-2xl border-b border-gray-200 shadow-[0_8px_32px_rgba(0,0,0,0.08)]"
          : "bg-white/70 backdrop-blur-xl border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-1 group"
          >
            <img
              src={logoImage}
              alt="Money Home"
              className="h-8 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </button>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex justify-center items-center gap-1 ml-1">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                className={`px-5 py-2.5 rounded-xl text-[15px] font-medium transition-all duration-300 ${
                  currentPage === link.page
                    ? "text-[#DA291C] bg-[#DA291C]/10"
                    : "text-gray-600 hover:text-black hover:bg-gray-100"
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Right: Auth Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-[15px] text-gray-600 hover:text-black transition-colors duration-300 font-medium px-5 py-2.5">
              Login
            </button>

            <Button
              size="default"
              className="bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-lg shadow-[#DA291C]/20 hover:shadow-[#DA291C]/30 transition-all duration-300 px-8 py-2.5 rounded-xl"
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() =>
              setIsMobileMenuOpen(!isMobileMenuOpen)
            }
            className="lg:hidden text-black p-2.5 hover:bg-gray-100 rounded-xl transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-gray-200 bg-white/98 backdrop-blur-2xl"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
              {/* Navigation Links */}
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.page}
                    onClick={() => handleNavClick(link.page)}
                    className={`block w-full text-left px-5 py-4 hover:bg-gray-100 rounded-xl transition-all duration-300 font-medium ${
                      currentPage === link.page
                        ? "text-[#DA291C] bg-[#DA291C]/10"
                        : "text-gray-600 hover:text-black"
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>

              {/* Auth Section */}
              <div className="pt-4 space-y-3 border-t border-gray-200">
                <button className="block w-full px-5 py-4 text-gray-600 hover:text-black hover:bg-gray-100 rounded-xl transition-colors text-center font-medium">
                  Login
                </button>
                <Button className="w-full bg-[#DA291C] hover:bg-[#8F0202] text-white shadow-lg shadow-[#DA291C]/30 rounded-xl py-6">
                  Sign Up
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}