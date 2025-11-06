"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  collection: [
    { name: "Lunettes de Soleil", href: "/sunglasses" },
    { name: "Lunettes de Vue", href: "/eyeglasses" },
    { name: "Nouveautés", href: "/new" },
    { name: "Sur Mesure", href: "/custom" },
  ],
  maison: [
    { name: "Notre Histoire", href: "/about" },
    { name: "Savoir-Faire", href: "/craftsmanship" },
    { name: "Boutiques", href: "/stores" },
    { name: "Contact", href: "/contact" },
  ],
  assistance: [
    { name: "Guide des Tailles", href: "/size-guide" },
    { name: "Entretien", href: "/care" },
    { name: "Livraison", href: "/shipping" },
    { name: "Retours", href: "/returns" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-sage-200 bg-sage-50/30">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-6 lg:col-span-1">
            <Link href="/" className="inline-block">
              <div className="relative h-10 w-40">
                <Image
                  src="/jasmin optic svg.svg"
                  alt="Jasmine Optic"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="max-w-sm font-light leading-relaxed text-primary-700">
              L'excellence de la lunetterie française. Chaque pièce est
              soigneusement conçue pour sublimer votre regard.
            </p>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="rounded-full border border-sage-300 p-2 text-sage-600 transition-colors hover:border-sage-600 hover:bg-sage-600 hover:text-white"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="rounded-full border border-sage-300 p-2 text-sage-600 transition-colors hover:border-sage-600 hover:bg-sage-600 hover:text-white"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="rounded-full border border-sage-300 p-2 text-sage-600 transition-colors hover:border-sage-600 hover:bg-sage-600 hover:text-white"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </motion.a>
            </div>
          </div>

          {/* Links Sections */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-3">
            <div>
              <h3 className="mb-4 text-base font-semibold tracking-wide text-sage-800">
                Collection
              </h3>
              <ul className="space-y-3">
                {footerLinks.collection.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="font-light text-primary-700 transition-colors hover:text-sage-600"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-base font-semibold tracking-wide text-sage-800">
                La Maison
              </h3>
              <ul className="space-y-3">
                {footerLinks.maison.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="font-light text-primary-700 transition-colors hover:text-sage-600"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-base font-semibold tracking-wide text-sage-800">
                Assistance
              </h3>
              <ul className="space-y-3">
                {footerLinks.assistance.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="font-light text-primary-700 transition-colors hover:text-sage-600"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 border-t border-sage-200 pt-12">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="mb-3 text-2xl font-semibold text-sage-800">
              Restez Informé
            </h3>
            <p className="mb-6 font-light text-primary-700">
              Découvrez en avant-première nos nouvelles collections et offres
              exclusives.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 border border-sage-200 bg-white px-4 py-3 font-light text-sage-800 placeholder:text-primary-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-400"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-sage-600 px-6 py-3 font-light tracking-wide text-white transition-colors hover:bg-sage-700"
              >
                S'inscrire
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sage-200 pt-8 text-sm font-light text-primary-600 sm:flex-row">
          <p>© 2025 Jasmine Optique. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-sage-600"
            >
              Confidentialité
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-sage-600"
            >
              Conditions
            </Link>
            <Link
              href="/legal"
              className="transition-colors hover:text-sage-600"
            >
              Mentions Légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

