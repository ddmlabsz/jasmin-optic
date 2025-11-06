"use client";

import { Heart, ShoppingBag, Star, Check, Shield, Truck, RotateCcw } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  brand: string;
  description: string;
  features: string[];
  colors: string[];
  rating: number;
  reviews: number;
}

export function ProductDetailsClient({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="container mx-auto px-4 pb-24 sm:px-6 lg:px-8">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Left: Image Section - Clean & Minimal */}
        <div className="relative">
          {/* Product Image - No Box, Clean */}
          <div className="relative w-full">
            <div className="relative aspect-square w-full">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Features - Clean Pills */}
          <div className="mt-12 flex flex-wrap gap-3">
            {product.features.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2"
              >
                <Check className="h-3.5 w-3.5 text-[#4A7568]" />
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product Details - Clean & Professional */}
        <div className="flex flex-col">
          {/* Brand Logo */}
          <div className="mb-6">
            <div className="relative h-6 w-32 opacity-40">
              <Image
                src="/jasmin optic svg.svg"
                alt="Jasmine Optic"
                fill
                className="object-contain object-left"
              />
            </div>
          </div>

          {/* Category */}
          <div className="mb-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
              {product.category === "sunglasses" ? "Lunettes de Soleil" : "Lunettes de Vue"}
            </span>
          </div>

          {/* Product Name */}
          <h1 className="mb-4 font-serif text-4xl font-light text-gray-900 lg:text-5xl">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mb-8 flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-[#4A7568] text-[#4A7568]"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {product.rating} · {product.reviews} avis
            </span>
          </div>

          {/* Price */}
          <div className="mb-10 border-b border-gray-100 pb-8">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-5xl font-light text-gray-900">{product.price}</span>
              <span className="text-base font-medium text-gray-400">TND</span>
            </div>
          </div>

          {/* Description */}
          <p className="mb-10 text-base leading-relaxed text-gray-600">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="mb-10">
            <div className="mb-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-900">
                Couleur: <span className="font-normal text-gray-600">{selectedColor}</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`border px-5 py-2.5 text-sm transition-all ${
                    selectedColor === color
                      ? "border-black bg-black text-white"
                      : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mb-10 flex gap-3">
            <button
              className="flex flex-1 items-center justify-center gap-2 bg-black px-8 py-4 font-medium text-white transition-all hover:bg-gray-900"
            >
              <ShoppingBag className="h-5 w-5" />
              Ajouter au Panier
            </button>

            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center justify-center border px-5 transition-all ${
                isLiked
                  ? "border-red-500 bg-red-500 text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
              }`}
            >
              <Heart className={`h-5 w-5 ${isLiked ? "fill-white" : ""}`} />
            </button>
          </div>

          {/* Additional Info - Clean Icons */}
          <div className="space-y-5 border-t border-gray-100 pt-10">
            <div className="flex items-start gap-4">
              <Truck className="h-5 w-5 flex-shrink-0 text-gray-400" />
              <div>
                <h4 className="mb-1 text-sm font-semibold text-gray-900">Livraison Gratuite</h4>
                <p className="text-sm text-gray-500">Pour toute commande en Tunisie</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Shield className="h-5 w-5 flex-shrink-0 text-gray-400" />
              <div>
                <h4 className="mb-1 text-sm font-semibold text-gray-900">Garantie 2 Ans</h4>
                <p className="text-sm text-gray-500">Contre tout défaut de fabrication</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <RotateCcw className="h-5 w-5 flex-shrink-0 text-gray-400" />
              <div>
                <h4 className="mb-1 text-sm font-semibold text-gray-900">Retour 30 Jours</h4>
                <p className="text-sm text-gray-500">Satisfait ou remboursé</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

