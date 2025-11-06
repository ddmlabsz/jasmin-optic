"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Heart, ShoppingBag, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  price: number;
  category: "sunglasses" | "eyeglasses";
  image: string;
  brand: string;
  style: string;
  faceShapes: string[];
  rating: number;
  reviews: number;
}

const allProducts: Product[] = [
  {
    id: 1,
    name: "Classic Aviator",
    price: 189,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
    style: "classique",
    faceShapes: ["ovale", "carre", "coeur"],
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Urban Frame",
    price: 159,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
    style: "minimaliste",
    faceShapes: ["ovale", "rond", "allonge"],
    rating: 4.9,
    reviews: 98,
  },
  {
    id: 3,
    name: "Vintage Round",
    price: 199,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
    style: "classique",
    faceShapes: ["carre", "allonge"],
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 4,
    name: "Modern Square",
    price: 169,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
    style: "fashion",
    faceShapes: ["rond", "ovale"],
    rating: 4.8,
    reviews: 87,
  },
  {
    id: 5,
    name: "Sport Edition",
    price: 95,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
    style: "sport",
    faceShapes: ["ovale", "carre", "allonge"],
    rating: 4.9,
    reviews: 203,
  },
  {
    id: 6,
    name: "Executive Style",
    price: 179,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
    style: "classique",
    faceShapes: ["ovale", "carre", "coeur"],
    rating: 4.9,
    reviews: 145,
  },
  {
    id: 7,
    name: "Elite Collection",
    price: 280,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
    style: "fashion",
    faceShapes: ["ovale", "allonge", "coeur"],
    rating: 5.0,
    reviews: 67,
  },
  {
    id: 8,
    name: "Premium Shade",
    price: 229,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
    style: "fashion",
    faceShapes: ["ovale", "rond", "carre"],
    rating: 4.8,
    reviews: 178,
  },
  {
    id: 9,
    name: "Minimalist Line",
    price: 115,
    category: "eyeglasses",
    image: "/vue.png",
    brand: "Jasmine",
    style: "minimaliste",
    faceShapes: ["ovale", "allonge", "coeur"],
    rating: 4.7,
    reviews: 92,
  },
  {
    id: 10,
    name: "Active Sport Pro",
    price: 105,
    category: "sunglasses",
    image: "/sol.png",
    brand: "Jasmine",
    style: "sport",
    faceShapes: ["carre", "ovale"],
    rating: 4.8,
    reviews: 134,
  },
];

function ResultsContent() {
  const searchParams = useSearchParams();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set());

  const gender = searchParams.get("gender");
  const eyewearType = searchParams.get("eyewearType");
  const faceShape = searchParams.get("faceShape");
  const style = searchParams.get("style");
  const budget = searchParams.get("budget");

  useEffect(() => {
    // Filter products based on quiz results
    let filtered = allProducts;

    // Filter by eyewear type (vue = eyeglasses, soleil = sunglasses)
    if (eyewearType) {
      if (eyewearType === "vue") {
        filtered = filtered.filter((p) => p.category === "eyeglasses");
      } else if (eyewearType === "soleil") {
        filtered = filtered.filter((p) => p.category === "sunglasses");
      }
    }

    // Filter by face shape
    if (faceShape) {
      filtered = filtered.filter((p) => p.faceShapes.includes(faceShape));
    }

    // Filter by style
    if (style) {
      filtered = filtered.filter((p) => p.style === style);
    }

    // Filter by budget
    if (budget) {
      if (budget === "economique") {
        filtered = filtered.filter((p) => p.price >= 80 && p.price <= 120);
      } else if (budget === "moyen") {
        filtered = filtered.filter((p) => p.price > 120 && p.price <= 260);
      } else if (budget === "premium") {
        filtered = filtered.filter((p) => p.price > 260);
      }
    }

    // Sort by rating
    filtered.sort((a, b) => b.rating - a.rating);

    // If no matches, show popular products
    if (filtered.length === 0) {
      filtered = allProducts.slice(0, 6);
    }

    setRecommendations(filtered.slice(0, 6));
  }, [eyewearType, faceShape, style, budget]);

  const toggleLike = (id: number) => {
    setLikedProducts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const getStyleName = (styleId: string | null) => {
    const styles: Record<string, string> = {
      minimaliste: "Minimaliste",
      classique: "Classique",
      fashion: "Fashion",
      sport: "Sport",
    };
    return styleId ? styles[styleId] : "";
  };

  const getFaceShapeName = (shapeId: string | null) => {
    const shapes: Record<string, string> = {
      ovale: "Ovale",
      rond: "Rond",
      carre: "Carré",
      coeur: "Cœur",
      allonge: "Allongé",
    };
    return shapeId ? shapes[shapeId] : "";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <div className="border-b border-gray-100 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-black"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Retour à l'accueil
          </Link>
        </div>
      </div>

      {/* Results Hero */}
      <div className="bg-gradient-to-br from-[#4A7568] via-[#5a8677] to-[#4A7568] py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-6 flex justify-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 font-serif text-5xl font-light text-white lg:text-6xl"
            >
              Tes Lunettes Parfaites
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 text-lg leading-relaxed text-white/90"
            >
              Basé sur ton profil, nous avons sélectionné les montures qui te
              correspondent le mieux
            </motion.p>

            {/* Profile Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex flex-wrap items-center justify-center gap-4 text-sm text-white/80"
            >
              {eyewearType && (
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  <span>
                    {eyewearType === "vue" ? "Lunettes de Vue" : "Lunettes de Soleil"}
                  </span>
                </div>
              )}
              {faceShape && (
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  <span>Visage {getFaceShapeName(faceShape)}</span>
                </div>
              )}
              {style && (
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  <span>Style {getStyleName(style)}</span>
                </div>
              )}
              {gender && (
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  <span className="capitalize">{gender}</span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-semibold text-gray-900">
            Nos Recommandations pour Toi
          </h2>
          <p className="text-lg text-gray-600">
            {recommendations.length} montures sélectionnées spécialement
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="group relative"
            >
              <Link href={`/product/${product.id}`}>
                <div className="relative overflow-hidden border border-gray-100 bg-white transition-all duration-300 hover:border-gray-200 hover:shadow-xl">
                  {/* Best Match Badge */}
                  {index === 0 && (
                    <div className="absolute left-4 top-4 z-10 rounded-full bg-[#4A7568] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                      Meilleur Choix
                    </div>
                  )}

                  {/* Like Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleLike(product.id);
                    }}
                    className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-all hover:scale-110"
                  >
                    <Heart
                      className={`h-5 w-5 transition-all ${
                        likedProducts.has(product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-400"
                      }`}
                    />
                  </button>

                  <div className="p-8">
                    {/* Brand Logo */}
                    <div className="mb-4">
                      <div className="relative h-4 w-24 opacity-70">
                        <Image
                          src="/jasmin optic svg.svg"
                          alt="Jasmine Optic"
                          fill
                          className="object-contain object-left"
                        />
                      </div>
                    </div>

                    {/* Product Image */}
                    <div className="relative mb-6 aspect-square">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="mb-1 text-lg font-semibold text-gray-900">
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {product.category === "sunglasses"
                              ? "Lunettes de Soleil"
                              : "Lunettes de Vue"}
                          </p>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${
                                i < Math.floor(product.rating)
                                  ? "fill-[#4A7568] text-[#4A7568]"
                                  : "fill-gray-200 text-gray-200"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-baseline gap-2 border-t border-gray-100 pt-4">
                        <span className="text-2xl font-light text-gray-900">
                          {product.price}
                        </span>
                        <span className="text-sm text-gray-500">TND</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Quick Add Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 flex w-full items-center justify-center gap-2 bg-[#4A7568] py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#3d6156]"
              >
                <ShoppingBag className="h-4 w-4" />
                Ajouter au Panier
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="mb-6 text-lg text-gray-600">
            Pas satisfait ? Refais le quiz pour d'autres recommandations
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 border-2 border-gray-900 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-gray-900 transition-all hover:bg-gray-900 hover:text-white"
          >
            Refaire le Quiz
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ResultsContent />
    </Suspense>
  );
}

