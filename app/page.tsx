"use client";

import { useState, useEffect } from "react";
import { Intro } from "@/components/intro";
import { Hero } from "@/components/sections/hero";
import { BestSellers } from "@/components/sections/best-sellers";
import { QuizCTA } from "@/components/sections/quiz-cta";
import { BrandsShowcase } from "@/components/sections/brands-showcase";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [hasSeenIntro, setHasSeenIntro] = useState(false);

  useEffect(() => {
    // Check if user has already seen intro in this session
    const seen = sessionStorage.getItem("introSeen");
    if (seen === "true") {
      setShowIntro(false);
      setHasSeenIntro(true);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem("introSeen", "true");
    setShowIntro(false);
    setHasSeenIntro(true);
  };

  return (
    <>
      {showIntro && !hasSeenIntro && (
        <Intro onComplete={handleIntroComplete} />
      )}
      <Hero />
      <BestSellers />
      <QuizCTA />
      <BrandsShowcase />
      <WhyChooseUs />
    </>
  );
}

