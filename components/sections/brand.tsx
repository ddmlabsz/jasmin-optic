"use client";

import { motion } from "framer-motion";
import { Sparkles, Award, Heart, Eye, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const brandValues = [
  {
    icon: Award,
    title: "Savoir-Faire",
    description:
      "Un héritage français de plus de 30 ans dans l'art de la lunetterie",
    color: "from-amber-50 to-amber-100",
    iconColor: "text-amber-600",
  },
  {
    icon: Heart,
    title: "Passion",
    description:
      "Chaque monture est créée avec passion et attention aux moindres détails",
    color: "from-rose-50 to-rose-100",
    iconColor: "text-rose-600",
  },
  {
    icon: Eye,
    title: "Excellence",
    description:
      "Des matériaux premium et une finition irréprochable pour chaque pièce",
    color: "from-[#4A7568]/10 to-[#4A7568]/20",
    iconColor: "text-[#4A7568]",
  },
];

const milestones = [
  {
    year: "1990",
    title: "Fondation",
    description: "Création de Jasmine Optic à Paris",
  },
  {
    year: "2005",
    title: "Expansion",
    description: "Ouverture de notre première boutique à Lyon",
  },
  {
    year: "2015",
    title: "Reconnaissance",
    description: "Prix de l'Excellence en Lunetterie Française",
  },
  {
    year: "2024",
    title: "Avenir",
    description: "Innovation continue et engagement durable",
  },
];

export function Brand() {
  return (
    <section className="relative overflow-hidden bg-white py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zMCAxMGMxMS4wNDYgMCAyMCA4Ljk1NCAyMCAyMHMtOC45NTQgMjAtMjAgMjBTMTAgNDEuMDQ2IDEwIDMwcy44OTUtMjAgMjAtMjB6IiBzdHJva2U9IiM0QTc1NjgiIHN0cm9rZS13aWR0aD0iMSIvPjwvZz48L3N2Zz4=')] repeat"></div>
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mx-auto mb-32 max-w-4xl text-center">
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
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#4A7568]/10 backdrop-blur-sm">
                <Sparkles className="h-10 w-10 text-[#4A7568]" strokeWidth={1.5} />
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
            Notre Histoire
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 text-lg leading-relaxed text-gray-600 lg:text-xl"
          >
            Depuis 1990, Jasmine Optic incarne l'excellence de la lunetterie
            française. Chaque monture est une œuvre d'art, alliant savoir-faire
            traditionnel et innovation contemporaine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative mx-auto h-64 w-64 overflow-hidden rounded-full border-4 border-gray-100 lg:h-80 lg:w-80"
          >
            <Image
              src="/jasmin optic svg.svg"
              alt="Jasmine Optic Logo"
              fill
              className="object-contain p-8"
            />
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-[#4A7568]/20"
            />
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="mb-32 grid gap-8 md:grid-cols-3">
          {brandValues.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden"
              >
                <div
                  className={`relative h-full bg-gradient-to-br ${value.color} p-8 transition-all duration-300 hover:shadow-xl`}
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="relative inline-block">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`relative flex h-14 w-14 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm ${value.iconColor}`}
                      >
                        <Icon className="h-7 w-7" strokeWidth={1.5} />
                      </motion.div>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="mb-3 text-xl font-semibold text-gray-900">
                    {value.title}
                  </h3>
                  <p className="leading-relaxed text-gray-600">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline Section */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 font-serif text-4xl font-light text-gray-900 lg:text-5xl">
              Notre Parcours
            </h2>
            <p className="text-lg text-gray-600">
              Trois décennies d'excellence et d'innovation
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#4A7568] via-[#4A7568]/50 to-transparent hidden md:block"></div>

            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col items-center gap-8 md:flex-row md:gap-12 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Year */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="relative">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-[#4A7568] text-white shadow-lg"
                      >
                        <span className="text-lg font-semibold">
                          {milestone.year}
                        </span>
                      </motion.div>
                      {/* Connection dot on timeline */}
                      <div className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4A7568] md:block"></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="mb-2 text-2xl font-semibold text-gray-900">
                      {milestone.title}
                    </h3>
                    <p className="text-lg leading-relaxed text-gray-600">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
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
              Découvrez Notre Savoir-Faire
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-white/90">
              Visitez nos boutiques ou explorez notre collection en ligne
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group bg-white px-8 py-4 text-[#4A7568] transition-all duration-300 hover:shadow-2xl hover:shadow-white/20"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                    En Savoir Plus
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </motion.button>
              </Link>
              <Link href="/collection">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group border-2 border-white px-8 py-4 text-white transition-all duration-300 hover:bg-white/10"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                    Voir la Collection
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

