"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export function LayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [showLayout, setShowLayout] = useState(false);

  useEffect(() => {
    if (pathname === "/") {
      const seen = sessionStorage.getItem("introSeen");
      if (seen === "true") {
        setShowLayout(true);
      } else {
        const timer = setTimeout(() => {
          setShowLayout(true);
        }, 5500); // Show after intro completes
        return () => clearTimeout(timer);
      }
    } else {
      setShowLayout(true);
    }
  }, [pathname]);

  return (
    <>
      {(showLayout || pathname !== "/") && <Navbar />}
      <main>{children}</main>
      {(showLayout || pathname !== "/") && <Footer />}
    </>
  );
}




