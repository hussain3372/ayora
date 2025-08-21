import React from "react";
import { Header } from "../../components/layout/Header";
import { Footer } from "../../components/layout/Footer";
import { HeroSection } from "../../components/sections/HeroSection";
import { DeveloperCards } from "../../components/sections/DeveloperCards";
import { ShapeElements } from "../../components/ui/ShapeElements";
import { MainContentSection } from "./sections/MainContentSection";

export const LandingPageStatic = (): JSX.Element => {
  return (
    <div className="bg-[#10222a] flex flex-row justify-center w-full">
      <div className="bg-[#10222a] overflow-hidden w-[1440px] relative">
        <div className="w-[1440px] relative">
          <Header />
          <HeroSection />
          {/* <DeveloperCards /> */}
          <ShapeElements />
        </div>
        <MainContentSection />
        <Footer />
      </div>
    </div>
  );
};