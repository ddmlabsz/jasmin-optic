# Development Patterns & Examples

Quick reference for common patterns in this project.

## 📄 Creating a New Page

```tsx
// app/about/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Eyewear Shop",
  description: "Learn about our eyewear brand",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold">About Us</h1>
      <p className="mt-4 text-muted-foreground">Your content here</p>
    </div>
  );
}
```

## 🧩 Creating a Component

```tsx
// components/product-card.tsx
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  title: string;
  price: number;
  image: string;
  className?: string;
}

export function ProductCard({
  title,
  price,
  image,
  className,
}: ProductCardProps) {
  return (
    <div className={cn("rounded-lg border bg-card p-4", className)}>
      <Image
        src={image}
        alt={title}
        width={300}
        height={300}
        className="rounded-md"
      />
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="text-muted-foreground">${price}</p>
      <button className="mt-4 flex items-center gap-2">
        <ShoppingCart className="h-4 w-4" />
        Add to Cart
      </button>
    </div>
  );
}
```

## 🎬 Adding Animation

```tsx
// components/animated-section.tsx
"use client";

import { motion } from "framer-motion";

export function AnimatedSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2>Animated Content</h2>
    </motion.div>
  );
}
```

## 📊 Data Fetching with React Query

```tsx
// app/products/page.tsx
"use client";

import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "@/components/product-card";

async function fetchProducts() {
  const response = await fetch("/api/products");
  return response.json();
}

export default function ProductsPage() {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {products?.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}
```

## 🔄 API Route (Server Action)

```tsx
// app/api/products/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    { id: 1, title: "Classic Frame", price: 129, image: "/glasses1.jpg" },
    { id: 2, title: "Modern Style", price: 149, image: "/glasses2.jpg" },
  ];

  return NextResponse.json(products);
}
```

## 🎨 Using shadcn/ui Components

After installing a component with `npx shadcn@latest add button`:

```tsx
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Button variant="default" size="lg">
      Shop Now
    </Button>
  );
}
```

## 🖼️ Responsive Images

```tsx
import Image from "next/image";

export function Hero() {
  return (
    <div className="relative h-[500px] w-full">
      <Image
        src="/hero.jpg"
        alt="Hero image"
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}
```

## 🎯 Layout Wrapper

```tsx
// components/section-wrapper.tsx
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
}

export function SectionWrapper({ children, className }: SectionWrapperProps) {
  return (
    <section className={cn("container mx-auto px-4 py-16", className)}>
      {children}
    </section>
  );
}
```

## 🎨 Conditional Styling

```tsx
import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "sale" | "new";
  children: ReactNode;
}

export function Badge({ variant = "default", children }: BadgeProps) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-semibold",
        variant === "default" && "bg-primary text-primary-foreground",
        variant === "sale" && "bg-red-500 text-white",
        variant === "new" && "bg-green-500 text-white"
      )}
    >
      {children}
    </span>
  );
}
```

## 🔍 Client vs Server Components

### Server Component (default)
```tsx
// app/products/[id]/page.tsx
import { Metadata } from "next";

export async function generateMetadata({ params }): Promise<Metadata> {
  return {
    title: `Product ${params.id}`,
  };
}

export default async function ProductPage({ params }) {
  // Can directly fetch data
  const product = await fetchProduct(params.id);
  
  return <div>{product.title}</div>;
}
```

### Client Component
```tsx
"use client"; // Required at top of file

import { useState } from "react";
import { motion } from "framer-motion";

export function InteractiveComponent() {
  const [count, setCount] = useState(0);
  
  return (
    <motion.button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </motion.button>
  );
}
```

## 📱 Responsive Design

```tsx
export function ResponsiveGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {/* Items */}
    </div>
  );
}
```

## 🎨 Color Usage

```tsx
// Using theme colors
<div className="bg-background text-foreground">
  <h1 className="text-primary">Heading</h1>
  <p className="text-muted-foreground">Description</p>
  <button className="bg-primary text-primary-foreground">Button</button>
</div>
```

## 🌐 Environment Variables

```tsx
// Access in client components
const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Access in server components/API routes
const secretKey = process.env.SECRET_KEY;
```

---

These patterns will help you maintain consistency throughout your project.

