import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import logoImage from "../../imports/image.png";

type Page = "home" | "personal" | "business" | "money-changer";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({
  currentPage,
  onNavigate,
}: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);
  const [selectedRole, setSelectedRole] = useState<Page | null>(
    null,
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync selected role with current page
  useEffect(() => {
    if (currentPage === "personal") {
      setSelectedRole("Personal");
    } else if (currentPage === "business") {
      setSelectedRole("Business");
    } else if (currentPage === "money-changer") {
      setSelectedRole("Money-Changer");
    } else {
      setSelectedRole(null);
    }
  }, [currentPage]);

  const navLinks = [
    { name: "Services", page: "services" },
    { name: "Location", page: "location" },
    { name: "About Us", page: "about" },
    { name: "Contact Us", page: "contact" },
  ];

  const roles: Page[] = [
    "Personal",
    "Business",
    "Money-Changer",
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleRoleClick = (role: Page) => {
    setSelectedRole(role);
    const page = role.toLowerCase();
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
          ? "bg-[#0A0E27]/98 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "bg-[#0A0E27]/60 backdrop-blur-xl border-b border-white/[0.05]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Logo + Role Toggle */}
          <div className="flex items-center gap-8">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("home")}
              className="flex items-center gap-3 group"
            >
              <img
                src={logoImage}
                alt="MONEY HOME"
                className="h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <span className="text-lg text-white group-hover:text-emerald-300 transition-colors duration-300">
                MONEY HOME
              </span>
            </button>

            {/* Role Toggle - Pill Style */}
            <div className="hidden lg:flex items-center bg-white/[0.03] rounded-full p-1.5 border border-white/[0.08] backdrop-blur-xl">
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => handleRoleClick(role)}
                  className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedRole === role
                      ? "text-white"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {selectedRole === role && (
                    <motion.div
                      layoutId="role-bg"
                      className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full shadow-lg shadow-emerald-500/25"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                  <span className="relative z-10">{role}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Nav Links + Auth */}
          <div className="hidden lg:flex items-center gap-10">
            {/* Navigation Links */}
            <div className="flex items-center gap-10">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`text-[15px] font-medium transition-colors duration-300 ${
                    currentPage === link.page
                      ? "text-emerald-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Auth Links */}
            <div className="flex items-center gap-5">
              <a
                href="/login"
                className="text-[15px] text-gray-300 hover:text-white transition-colors duration-300 font-medium"
              >
                Log In
              </a>

              {/* Sign Up Button */}
              <Button
                size="default"
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-300 px-7 py-2.5 rounded-lg"
                asChild
              >
                <a href="#signup">Sign Up</a>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() =>
              setIsMobileMenuOpen(!isMobileMenuOpen)
            }
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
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
            className="lg:hidden border-t border-white/[0.08] bg-[#0A0E27]/98 backdrop-blur-2xl"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
              {/* Role Toggle - Mobile */}
              <div className="space-y-3">
                <p className="text-xs text-gray-400 px-1 uppercase tracking-wider">
                  Select Role
                </p>
                <div className="flex items-center bg-white/[0.03] rounded-full p-1.5 border border-white/[0.08]">
                  {roles.map((role) => (
                    <button
                      key={role}
                      onClick={() => handleRoleClick(role)}
                      className={`flex-1 px-4 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                        selectedRole === role
                          ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/25"
                          : "text-gray-400"
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-1 pt-2 border-t border-white/[0.08]">
                {navLinks.map((link) => (
                  <button
                    key={link.page}
                    onClick={() => handleNavClick(link.page)}
                    className={`block w-full text-left px-4 py-3.5 hover:bg-white/[0.05] rounded-xl transition-colors font-medium ${
                      currentPage === link.page
                        ? "text-emerald-400 bg-white/[0.05]"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>

              {/* Auth Section */}
              <div className="pt-2 space-y-3 border-t border-white/[0.08]">
                <a
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3.5 text-gray-300 hover:text-white hover:bg-white/[0.05] rounded-xl transition-colors text-center font-medium"
                >
                  Log In
                </a>
                <Button
                  className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/20 rounded-xl py-6"
                  asChild
                >
                  <a
                    href="#signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Up
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}