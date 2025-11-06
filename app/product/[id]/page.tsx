import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ProductDetailsClient } from "@/components/product/product-details-client";

// This would come from your database/API
const getProduct = (id: string) => {
  const products = [
    {
      id: 1,
      name: "Classic Aviator",
      price: 189,
      category: "sunglasses",
      image: "/sol.png",
      brand: "Jasmine",
      description: "Lunettes de soleil emblématiques au design intemporel. Verres polarisés de haute qualité offrant une protection UV400 optimale.",
      features: ["Protection UV400", "Verres Polarisés", "Monture Légère", "Design Ergonomique"],
      colors: ["Noir", "Écaille", "Argenté"],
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
      description: "Monture élégante en métal léger, parfaite pour un usage quotidien. Design moderne et confortable pour toute la journée.",
      features: ["Métal Premium", "Design Léger", "Anti-Reflet", "Ajustement Confortable"],
      colors: ["Noir", "Or Rose", "Argent"],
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
      description: "Style vintage revisité avec des matériaux modernes. Un look rétro sophistiqué pour un style unique.",
      features: ["Protection UV400", "Verres Polarisés", "Style Vintage", "Charnières Flexibles"],
      colors: ["Noir", "Marron", "Doré"],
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
      description: "Monture carrée contemporaine pour un look affirmé. Allie style et fonctionnalité avec élégance.",
      features: ["Acétate Premium", "Traitement Anti-Rayures", "Design Moderne", "Confort Optimal"],
      colors: ["Noir", "Bleu Nuit", "Transparent"],
      rating: 4.8,
      reviews: 87,
    },
    {
      id: 5,
      name: "Sport Edition",
      price: 209,
      category: "sunglasses",
      image: "/sol.png",
      brand: "Jasmine",
      description: "Conçues pour la performance et le style. Parfaites pour vos activités sportives tout en gardant une élégance urbaine.",
      features: ["Anti-Choc", "Grip Renforcé", "Verres Photochromiques", "Ultra Légères"],
      colors: ["Noir Mat", "Noir Brillant", "Gris Fumé"],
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
      description: "L'élégance professionnelle à son apogée. Des lunettes qui reflètent votre succès et votre raffinement.",
      features: ["Métal Titanium", "Branches Flexibles", "Anti-Fatigue", "Finition Premium"],
      colors: ["Argent", "Or", "Gun Metal"],
      rating: 4.9,
      reviews: 145,
    },
    {
      id: 7,
      name: "Elite Collection",
      price: 249,
      category: "eyeglasses",
      image: "/vue.png",
      brand: "Jasmine",
      description: "Notre collection la plus exclusive. Des lunettes d'exception pour une élégance sans compromis.",
      features: ["Fait Main", "Matériaux Nobles", "Édition Limitée", "Étui Cuir Inclus"],
      colors: ["Noir Diamant", "Platine", "Or 18K"],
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
      description: "Protection solaire premium avec un design contemporain. L'alliance parfaite entre technologie et esthétique.",
      features: ["Verres Gradient", "Revêtement Miroir", "Protection Maximale", "Design Épuré"],
      colors: ["Noir", "Havane", "Bleu Miroir"],
      rating: 4.8,
      reviews: 178,
    },
  ];

  return products.find((p) => p.id === parseInt(id)) || products[0];
};

// Generate static params for all products
export function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
    { id: '7' },
    { id: '8' },
  ];
}

// Generate metadata for SEO
export function generateMetadata({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  return {
    title: `${product.name} | Jasmine Optique`,
    description: product.description,
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/#best-sellers"
          className="group inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-black"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Retour
        </Link>
      </div>

      {/* Product Content - Client Component */}
      <ProductDetailsClient product={product} />
    </div>
  );
}

