"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden will-change-transform" id="hero">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src="/vid4.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-end pb-20 pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:items-end">
            {/* Left Side - Main Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3"
              >
                <div className="h-px w-12 bg-sage-400" />
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-sage-300">
                  Jasmine Optique
                </span>
              </motion.div>

              {/* Headline */}
              <div className="space-y-6">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  className="font-serif text-6xl font-light leading-[1.1] text-white sm:text-7xl xl:text-8xl will-change-transform"
                >
                  Vision
                  <br />
                  <span className="font-normal italic">Extraordinaire</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="max-w-lg font-serif text-xl italic leading-relaxed text-white/90 will-change-transform"
                >
                  La perfection se cache dans les détails
                </motion.p>
              </div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <Link href="/collection">
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="group inline-flex items-center gap-4 border-b-2 border-white pb-2 text-lg font-medium text-white transition-all hover:border-sage-400"
                  >
                    <span>Découvrir la Collection</span>
                    <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-20 flex flex-wrap items-center justify-between gap-8 border-t border-white/10 pt-8"
          >
            <div className="flex flex-wrap gap-12">
              <div>
                <div className="mb-1 text-2xl font-light text-white">200+</div>
                <div className="text-sm text-white/50">Modèles</div>
              </div>
              <div>
                <div className="mb-1 text-2xl font-light text-white">10+</div>
                <div className="text-sm text-white/50">Marques</div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden lg:block"
            >
              <div className="flex flex-col items-center gap-2 text-white/40">
                <span className="text-xs uppercase tracking-widest">
                  Scroll
                </span>
                <div className="h-8 w-px bg-white/30" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

