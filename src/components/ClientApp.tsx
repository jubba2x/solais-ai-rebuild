"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import HowItWorks from "@/components/sections/HowItWorks";
import Advantages from "@/components/sections/Advantages";
import Industries from "@/components/sections/Industries";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

const SmoothScroll = dynamic(() => import("@/components/shared/SmoothScroll"), {
  ssr: false,
});

export default function ClientApp() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Advantages />
        <Industries />
        <CTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
