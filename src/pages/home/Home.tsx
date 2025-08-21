// import React from "react";
import { Header } from "../../components/layout/Header";
import { Footer } from "../../components/layout/Footer";
import { HeroSection } from "../../components/sections/HeroSection";
// import { DeveloperCards } from "../../components/sections/DeveloperCards";
// import { ShapeElements } from "../../components/ui/ShapeElements";
import { WhatWeDo } from "../../screens/LandingPageStatic/sections/MainContentSection/WhatWeDo";
import { Services } from "../../screens/LandingPageStatic/sections/MainContentSection/Services";
// import { WhoWeAre } from "../../screens/LandingPageStatic/sections/MainContentSection/WhoWeAre";
import { WhoWeAre } from "../../screens/LandingPageStatic/sections/MainContentSection/WhoWeAre";
import { AboutUs } from "../../screens/LandingPageStatic/sections/MainContentSection/AboutUs";
import { Testimonials } from "../../screens/LandingPageStatic/sections/MainContentSection/Testimonials";
import { WhyChooseUs } from "../../screens/LandingPageStatic/sections/MainContentSection/WhyChooseUs";
import { HowItWorks } from "../../screens/LandingPageStatic/sections/MainContentSection/HowItWorks";
import { UseCases } from "../../screens/LandingPageStatic/sections/MainContentSection/UseCases";
import { BlogsAndArticles } from "../../screens/LandingPageStatic/sections/MainContentSection/BlogsAndArticles";

export const Home = (): JSX.Element => {
  return (
    <div className="bg-[#10222a] min-h-screen">
      <div className="bg-[#10222a] overflow-hidden mx-auto ">
        <div className="max-w-[1500px] mx-auto relative">
          <Header />
          <HeroSection />
          {/* <DeveloperCards/> */}
          {/* <ShapeElements /  > */}
        </div>
        <WhatWeDo />
        <Services />
        <WhoWeAre />
        <AboutUs />
        <Testimonials />
        <WhyChooseUs />
        <HowItWorks />
        <UseCases />
        <BlogsAndArticles />
        <Footer />
      </div>
    </div>
  );
};
