"use client";
import Hero from "@/components/sections/heroSection";
import About from "@/components/sections/aboutSection";
import Skills from "@/components/sections/skillSection";
import Contact from "@/components/sections/contactSection";
import Footer from "@/components/sections/footer";
import Aibou from "@/components/layout/aibou";
import Activity from "@/components/sections/activitySection";
import Portfolio from "@/components/sections/portfolioSection";
import NavMenu from "@/components/layout/navMenu";
import { useContext, useEffect } from "react";
import { LoaderContext } from "@/context/loaderContext";

export default function Home() {
  const { setIsNavLoading } = useContext(LoaderContext);

  useEffect(() => {
    setIsNavLoading(false);
  }, []);

  return (
    <main>
      <NavMenu />
      <Aibou />
      <Hero />
      <div className="">
        <About />
        <Portfolio />
        <Activity />
        <Skills />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
