"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type Category = "eyeglasses" | "sunglasses";

interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  image: string;
  brand?: string;
}

// Sample products - you'll replace with real data
const products: Product[] = [
  {
    id: 1,
    name: "Classic Aviator",
    price: 189,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
  },
  {
    id: 2,
    name: "Urban Frame",
    price: 159,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
  },
  {
    id: 3,
    name: "Vintage Round",
    price: 199,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
  },
  {
    id: 4,
    name: "Modern Square",
    price: 169,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
  },
  {
    id: 5,
    name: "Sport Edition",
    price: 209,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
  },
  {
    id: 6,
    name: "Executive Style",
    price: 179,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
  },
  {
    id: 7,
    name: "Elite Collection",
    price: 249,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
  },
  {
    id: 8,
    name: "Premium Shade",
    price: 229,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
  },
];

export function BestSellers() {
  const [activeCategory, setActiveCategory] = useState<Category>("eyeglasses");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);
  const [isPaused, setIsPaused] = useState(false);

  const filteredProducts = products.filter(
    (p) => p.category === activeCategory
  );

  // Responsive cards per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1); // Mobile: 1 card
      } else if (window.innerWidth < 768) {
        setCardsPerView(2); // Tablet: 2 cards
      } else if (window.innerWidth < 1024) {
        setCardsPerView(3); // Small desktop: 3 cards
      } else {
        setCardsPerView(4); // Large desktop: 4 cards
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  });

  // Auto-play carousel
  useEffect(() => {
    if (isPaused || filteredProducts.length <= cardsPerView) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = filteredProducts.length - cardsPerView;
        if (prev >= maxIndex) {
          return 0; // Loop back to start
        }
        return prev + 1;
      });
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [isPaused, filteredProducts.length, cardsPerView]);

  const nextSlide = () => {
    if (currentIndex < filteredProducts.length - cardsPerView) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(filteredProducts.length - cardsPerView);
    }
  };

  const canGoNext = currentIndex < filteredProducts.length - cardsPerView;
  const canGoPrev = currentIndex > 0;

  return (
    <section className="relative min-h-screen overflow-hidden bg-white py-24 will-change-transform" id="best-sellers">

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-3 font-serif text-5xl font-light text-gray-900 sm:text-6xl lg:text-7xl"
          >
            Meilleures Ventes
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-gray-600"
          >
            Découvrez notre collection exclusive
          </motion.p>
        </motion.div>

        {/* Filter Tabs - Clean Filter Design */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20 flex justify-center"
        >
          <div className="inline-flex gap-8 border-b border-gray-200">
            <button
              onClick={() => {
                setActiveCategory("eyeglasses");
                setCurrentIndex(0);
              }}
              className={`group relative pb-4 px-2 transition-all duration-300 ${
                activeCategory === "eyeglasses"
                  ? "text-[#4A7568]"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {/* Bottom Accent Line - Active State */}
              <motion.div
                initial={false}
                animate={{
                  scaleX: activeCategory === "eyeglasses" ? 1 : 0,
                  opacity: activeCategory === "eyeglasses" ? 1 : 0,
                }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A7568] origin-center"
              />

              <span className="relative text-sm font-semibold uppercase tracking-[0.15em]">
                Lunettes de Vue
              </span>
            </button>

            <button
              onClick={() => {
                setActiveCategory("sunglasses");
                setCurrentIndex(0);
              }}
              className={`group relative pb-4 px-2 transition-all duration-300 ${
                activeCategory === "sunglasses"
                  ? "text-[#4A7568]"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {/* Bottom Accent Line - Active State */}
              <motion.div
                initial={false}
                animate={{
                  scaleX: activeCategory === "sunglasses" ? 1 : 0,
                  opacity: activeCategory === "sunglasses" ? 1 : 0,
                }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A7568] origin-center"
              />

              <span className="relative text-sm font-semibold uppercase tracking-[0.15em]">
                Lunettes de Soleil
              </span>
            </button>
          </div>
        </motion.div>

        {/* Carousel Container */}
        <div 
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Product Cards Carousel */}
          <div className="px-4 md:px-12">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="overflow-visible">
                <motion.div
                  drag="x"
                  dragConstraints={{
                    left: 0,
                    right: 0,
                  }}
                  dragElastic={0.2}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipe = offset.x * velocity.x;
                    if (swipe < -500 && canGoNext) {
                      nextSlide();
                    } else if (swipe > 500 && canGoPrev) {
                      prevSlide();
                    }
                  }}
                  animate={{
                    x: -currentIndex * (100 / cardsPerView) + "%",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                  className="flex cursor-grab gap-6 active:cursor-grabbing"
                >
                  {filteredProducts.map((product, idx) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ 
                        delay: idx * 0.05, 
                        duration: 0.4, 
                        ease: [0.25, 0.46, 0.45, 0.94] 
                      }}
                      style={{
                        minWidth: `calc(${100 / cardsPerView}% - 18px)`,
                      }}
                      className="group relative will-change-transform"
                    >
                      <Link href={`/product/${product.id}`} prefetch={true}>
                        <div className="relative h-full">
                          {/* Main Card */}
                          <div className="relative h-full overflow-hidden border border-gray-100 bg-white transition-all duration-300 group-hover:border-gray-200 group-hover:shadow-xl group-hover:shadow-gray-900/5">
                            
                            {/* Content */}
                            <div className="relative h-full p-8">
                              {/* Brand Logo */}
                              <div className="absolute left-8 top-8 z-10">
                                <div className="relative h-4 w-24 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                                  <Image
                                    src="/jasmin optic svg.svg"
                                    alt="Jasmine Optic"
                                    fill
                                    className="object-contain object-left"
                                  />
                                </div>
                              </div>

                              {/* Image Section */}
                              <div className="relative mb-8 mt-12 aspect-square overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <motion.div
                                    className="absolute h-32 w-32 rounded-full bg-[#4A7568]/5"
                                    animate={{
                                      scale: [1, 1.2, 1],
                                      opacity: [0.5, 0.2, 0.5],
                                    }}
                                    transition={{
                                      duration: 3,
                                      repeat: Infinity,
                                      ease: "easeInOut",
                                    }}
                                  />
                                </div>
                                <div className="relative h-full w-full">
                                  <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-110"
                                    loading="lazy"
                                    quality={85}
                                  />
                                </div>
                              </div>

                              {/* Product Info - Minimalist */}
                              <div className="space-y-4">
                                <div className="flex items-start justify-between gap-4">
                                  <h3 className="font-serif text-xl font-light tracking-wide text-gray-900">
                                    {product.name}
                                  </h3>
                                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#4A7568]/20 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:bg-[#4A7568] group-hover:border-[#4A7568]">
                                    <svg
                                      className="h-4 w-4 text-[#4A7568] transition-colors group-hover:text-white"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      strokeWidth={2}
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M9 5l7 7-7 7"
                                      />
                                    </svg>
                                  </div>
                                </div>

                                <div className="flex items-baseline justify-between border-t border-gray-100 pt-4">
                                  <div className="flex items-baseline gap-2">
                                    <span className="font-serif text-3xl font-light text-gray-900">{product.price}</span>
                                    <span className="text-sm font-medium uppercase tracking-wider text-gray-400">TND</span>
                                  </div>
                                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                </div>
                              </div>
                            </div>

                            {/* Hover Overlay Effect */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#4A7568]/3 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Auto-play indicator */}
          <div className="mt-8 flex justify-center">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className={`h-2 w-2 rounded-full transition-colors ${isPaused ? 'bg-gray-300' : 'bg-[#4A7568] animate-pulse'}`} />
              <span>{isPaused ? 'Pause' : 'Lecture automatique'}</span>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({
              length: Math.max(0, filteredProducts.length - cardsPerView + 1),
            }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-8 bg-gray-900"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View All Button - Enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <Link href="/collection">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden bg-[#4A7568] px-12 py-5 font-serif text-lg font-light tracking-wide text-white shadow-lg shadow-[#4A7568]/20 transition-all duration-500 hover:shadow-xl hover:shadow-[#4A7568]/30"
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#3d5f54] to-[#4A7568] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              {/* Slide effect */}
              <div className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-700 group-hover:translate-x-full" />
              
              {/* Button text */}
              <span className="relative flex items-center gap-3">
                Voir Toute la Collection
                <motion.svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </motion.svg>
              </span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

