"use client";

import { motion } from "framer-motion";
import { Sparkles, Users, Wrench, FileText, Award } from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Conseils personnalisés en magasin",
    description:
      "Nos opticiens experts vous accompagnent pour trouver la monture parfaite adaptée à votre style et à vos besoins",
    emoji: "👓",
  },
  {
    icon: Wrench,
    title: "Ajustement & Réparation gratuits",
    description:
      "Nous offrons des services d'ajustement et de réparation gratuits à vie pour tous nos clients",
    emoji: "🛠️",
  },
  {
    icon: FileText,
    title: "Nous acceptons les ordonnances",
    description:
      "Venez avec votre ordonnance, nous prenons en charge tous vos besoins visuels et assurons la qualité de vos verres",
    emoji: "📄",
  },
  {
    icon: Award,
    title: "Garantie Qualité Premium",
    description:
      "Plus de 30 ans d'expertise dans la lunetterie française avec des matériaux premium et une finition irréprochable",
    emoji: "✨",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 py-40">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.03, 0.06, 0.03],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -right-48 -top-48 h-96 w-96 rounded-full bg-[#4A7568] blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            opacity: [0.03, 0.06, 0.03],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-48 -left-48 h-96 w-96 rounded-full bg-[#4A7568] blur-3xl"
        />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zMCAxMGMxMS4wNDYgMCAyMCA4Ljk1NCAyMCAyMHMtOC45NTQgMjAtMjAgMjBTMTAgNDEuMDQ2IDEwIDMwcy44OTUtMjAgMjAtMjB6IiBzdHJva2U9IiM0QTc1NjgiIHN0cm9rZS13aWR0aD0iMSIvPjwvZz48L3N2Zz4=')] repeat"></div>
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-24 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#4A7568]/20 to-[#5a8677]/20 blur-3xl"
              />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#4A7568]/10 to-[#5a8677]/10 backdrop-blur-sm shadow-lg">
                <Sparkles className="h-12 w-12 text-[#4A7568]" strokeWidth={1.5} />
              </div>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8 font-serif text-6xl font-light tracking-tight text-gray-900 lg:text-7xl"
          >
            Pourquoi Nous Choisir ?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl font-light leading-relaxed text-gray-600 lg:text-2xl"
          >
            L'excellence du service client et l'expertise qui font la différence
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="relative h-full overflow-hidden rounded-3xl border border-gray-200/50 bg-gradient-to-br from-white via-white to-gray-50/50 p-10 shadow-lg backdrop-blur-sm transition-all duration-500 hover:border-[#4A7568]/40 hover:shadow-2xl hover:shadow-[#4A7568]/10">
                  {/* Gradient Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[#4A7568]/0 via-[#4A7568]/0 to-[#4A7568]/0 transition-all duration-500 group-hover:from-[#4A7568]/5 group-hover:via-[#4A7568]/3 group-hover:to-[#4A7568]/5"
                    initial={false}
                  />

                  {/* Icon Section */}
                  <div className="relative mb-8 flex items-center gap-4">
                    <motion.span
                      className="text-5xl"
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      {benefit.emoji}
                    </motion.span>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4A7568]/10 to-[#5a8677]/10 shadow-lg backdrop-blur-sm"
                    >
                      <Icon
                        className="h-8 w-8 text-[#4A7568]"
                        strokeWidth={1.5}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#4A7568]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0, 0.3, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="relative mb-6 text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-gray-900 lg:text-2xl">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="relative text-base font-light leading-[1.7] tracking-[-0.01em] text-gray-600 lg:text-lg">
                    {benefit.description}
                  </p>

                  {/* Decorative Element */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 w-full origin-left bg-gradient-to-r from-[#4A7568] to-[#5a8677]"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                  />

                  {/* Shine Effect on Hover */}
                  <motion.div
                    className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-32 flex flex-wrap items-center justify-center gap-12"
        >
          {[
            "+30 ans d'expertise",
            "+2,500 clients satisfaits",
            "100% satisfaction garantie",
          ].map((text, index) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="flex items-center gap-3 rounded-full bg-white/80 px-6 py-3 shadow-lg backdrop-blur-sm"
            >
              <motion.div
                className="h-2 w-2 rounded-full bg-gradient-to-r from-[#4A7568] to-[#5a8677]"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <span className="text-base font-medium text-gray-700 lg:text-lg">
                {text}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

