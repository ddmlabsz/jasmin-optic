"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, User, Menu, X, Search } from "lucide-react";

const navigationLinks = [
  {
    name: "Collection",
    href: "/collection",
    dropdown: [
      { name: "Nouvelle Collection", href: "/collection/new" },
      { name: "Best Sellers", href: "/collection/bestsellers" },
      { name: "Édition Limitée", href: "/collection/limited" },
      { name: "Tout Voir", href: "/collection" },
    ],
  },
  {
    name: "Lunettes de Soleil",
    href: "/sunglasses",
    dropdown: [
      { name: "Femme", href: "/sunglasses/women" },
      { name: "Homme", href: "/sunglasses/men" },
      { name: "Unisexe", href: "/sunglasses/unisex" },
      { name: "Polarisées", href: "/sunglasses/polarized" },
    ],
  },
  {
    name: "Lunettes de Vue",
    href: "/eyeglasses",
    dropdown: [
      { name: "Femme", href: "/eyeglasses/women" },
      { name: "Homme", href: "/eyeglasses/men" },
      { name: "Progressifs", href: "/eyeglasses/progressive" },
      { name: "Lecture", href: "/eyeglasses/reading" },
    ],
  },
  {
    name: "Sur Mesure",
    href: "/custom",
    dropdown: [
      { name: "Créer Votre Style", href: "/custom/create" },
      { name: "Gravure Personnalisée", href: "/custom/engraving" },
      { name: "Consultation", href: "/custom/consultation" },
    ],
  },
  { name: "Maison", href: "/about" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Detect if scrolled past hero section (viewport height)
      const heroHeight = window.innerHeight;
      setIsScrolled(window.scrollY > heroHeight - 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 z-50 w-full bg-white shadow-sm transition-all duration-500 ease-out"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`flex items-center justify-between transition-all duration-500 ease-out ${
            isScrolled ? "h-16 lg:h-18" : "h-24 lg:h-28"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="group relative z-10">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className={`relative transition-all duration-500 ease-out ${
                isScrolled 
                  ? "h-8 w-32 sm:h-9 sm:w-36" 
                  : "h-10 w-40 sm:h-12 sm:w-48"
              }`}
            >
              <Image
                src="/jasmin optic svg.svg"
                alt="Jasmine Optic"
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-2 lg:flex">
            {navigationLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="group relative flex items-center gap-1 px-4 py-2 font-sans text-sm font-medium uppercase tracking-wider text-[#4A7568] transition-all duration-300 hover:text-[#3d5f54]"
                >
                  <span className="relative z-10">{link.name}</span>
                  {link.dropdown && (
                    <motion.svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      animate={{ rotate: activeDropdown === link.name ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </motion.svg>
                  )}
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#4A7568] transition-all duration-300 ease-out group-hover:w-full" />
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border border-[#4A7568]/10 bg-white shadow-xl"
                    >
                      <div className="p-2">
                        {link.dropdown.map((item, idx) => (
                          <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                          >
                            <Link
                              href={item.href}
                              className="group relative flex items-center gap-3 px-4 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[#4A7568] transition-all duration-200 hover:text-[#3d5f54]"
                            >
                              <span className="absolute left-0 h-full w-0.5 bg-[#4A7568] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                              <span className="relative z-10">{item.name}</span>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4 sm:gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-[#4A7568] transition-colors hover:text-[#3d5f54]"
              aria-label="Search"
            >
              <Search className={`transition-all duration-500 ${isScrolled ? "h-5 w-5" : "h-6 w-6"}`} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden text-[#4A7568] transition-colors hover:text-[#3d5f54] sm:block"
              aria-label="Account"
            >
              <User className={`transition-all duration-500 ${isScrolled ? "h-5 w-5" : "h-6 w-6"}`} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative text-[#4A7568] transition-colors hover:text-[#3d5f54]"
              aria-label="Shopping bag"
            >
              <ShoppingBag className={`transition-all duration-500 ${isScrolled ? "h-5 w-5" : "h-6 w-6"}`} />
              <span className={`absolute -right-1 -top-1 flex items-center justify-center rounded-full bg-[#4A7568] font-medium text-white transition-all duration-500 ${
                isScrolled ? "h-4 w-4 text-[10px]" : "h-5 w-5 text-[11px]"
              }`}>
                0
              </span>
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#4A7568] lg:hidden"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-7 w-7" />
              ) : (
                <Menu className="h-7 w-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-sage-200 bg-white lg:hidden"
          >
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col gap-4">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group relative px-4 py-3 font-sans text-base font-medium uppercase tracking-wider text-[#4A7568] transition-all duration-300 hover:text-[#3d5f54]"
                  >
                    <span className="relative z-10">{link.name}</span>
                    <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#4A7568] transition-all duration-300 ease-out group-hover:w-full" />
                  </Link>
                ))}
                <div className="mt-4 border-t border-sage-200 pt-4">
                  <Link
                    href="/account"
                    className="flex items-center gap-2 font-sans text-sm font-medium uppercase tracking-wider text-[#4A7568]"
                  >
                    <User className="h-5 w-5" />
                    Mon Compte
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

