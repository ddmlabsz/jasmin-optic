"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Brand {
  id: string;
  name: string;
  logo: string;
}

const brands: Brand[] = [
  {
    id: "ray-ban",
    name: "Ray-Ban",
    logo: "/ray-ban (1).svg",
  },
  {
    id: "oakley",
    name: "Oakley",
    logo: "/oakley-4.svg",
  },
  {
    id: "persol",
    name: "Persol",
    logo: "/persol.svg",
  },
  {
    id: "tom-ford",
    name: "Tom Ford",
    logo: "/tom ford.svg",
  },
  {
    id: "gucci",
    name: "Gucci",
    logo: "/gucci.svg",
  },
  {
    id: "prada",
    name: "Prada",
    logo: "/prada.svg",
  },
  {
    id: "maui-jim",
    name: "Maui Jim",
    logo: "/maui_jim.svg",
  },
  {
    id: "dior",
    name: "Dior",
    logo: "/dior.svg",
  },
];

export function BrandsShowcase() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zMCAxMGMxMS4wNDYgMCAyMCA4Ljk1NCAyMCAyMHMtOC45NTQgMjAtMjAgMjBTMTAgNDEuMDQ2IDEwIDMwcy44OTUtMjAgMjAtMjB6IiBzdHJva2U9IiM0QTc1NjgiIHN0cm9rZS13aWR0aD0iMSIvPjwvZz48L3N2Zz4=')] repeat"></div>
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full bg-[#4A7568]/10 blur-2xl"
              />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#4A7568]/10 backdrop-blur-sm">
                <Sparkles className="h-8 w-8 text-[#4A7568]" strokeWidth={1.5} />
              </div>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 font-serif text-5xl font-light text-gray-900 lg:text-6xl"
          >
            Nos Marques
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg leading-relaxed text-gray-600 lg:text-xl"
          >
            Découvrez les plus grandes marques de lunetterie, sélectionnées pour leur
            excellence et leur savoir-faire exceptionnel
          </motion.p>
        </div>

        {/* Brands Grid */}
        <div className="mb-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="group relative flex items-center justify-center"
            >
              <Link href={`/brands/${brand.id}`} className="w-full">
                <div className="relative flex h-32 items-center justify-center transition-all duration-300 group-hover:opacity-80">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    className="object-contain object-center p-6 grayscale transition-all duration-300 group-hover:grayscale-0"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4A7568] via-[#5a8677] to-[#4A7568] p-12 text-center lg:p-16"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zMCAxMGMxMS4wNDYgMCAyMCA4Ljk1NCAyMCAyMHMtOC45NTQgMjAtMjAgMjBTMTAgNDEuMDQ2IDEwIDMwcy44OTUtMjAgMjAtMjB6IiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEiLz48L2c+PC9zdmc+')] repeat"></div>
          </div>

          <div className="relative z-10">
            <h2 className="mb-4 font-serif text-4xl font-light text-white lg:text-5xl">
              Plus de 50 Marques Premium
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-white/90">
              Explorez notre collection complète de marques prestigieuses
            </p>
            <Link href="/brands">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-white px-8 py-4 text-[#4A7568] transition-all duration-300 hover:shadow-2xl hover:shadow-white/20"
              >
                <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                  Voir Toutes les Marques
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

