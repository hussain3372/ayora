import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const AboutUs = () => {
  const [startAnimation, setStartAnimation] = React.useState(false);
  const sectionRef = React.useRef(null);

  // ✅ Detect if About Us section is in viewport
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimation(true);
          observer.disconnect(); // Only run once
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      start: 60,
      value: 4500,
      sign: "",
      title: "Successful Hiring",
      description:
        "Decade long journey shaping tech success stories across the globe.",
      img: "/aboutus1.svg",
    },
    {
      start: 32,
      value: 89,
      sign: "%",
      title: "Client Satisfaction",
      description:
        "Trusted by businesses worldwide for quality, clarity, and commitment.",
      img: "/aboutus2.svg",
    },
    {
      start: 2,
      value: 10,
      sign: "+",
      title: "Years of Experience",
      description:
        "Delivering innovative digital solutions with consistency and confidence.",
      img: "/aboutus3.svg",
    },
    {
      start: 16,
      value: 4000000,
      sign: "+",
      title: "Revenue Generated",
      description:
        "A high satisfaction rate builds trust, especially for new visitors.",
      img: "/aboutus4.svg",
    },
  ];

  // Remove count animation, just use stats as is

  return (
    <section
      ref={sectionRef}
      id="about us"
      className="flex   sora flex-col gap-8 px-4 md:px-20 py-10 md:py-16 relative aboutus bgcover overflow-hidden"
      style={{ backgroundImage: "url('/aboutusbg.svg')" }}
    >
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-col xl:flex-row items-start justify-start lg:justify-between w-full gap-10 md:gap-0 px-0 md:px-20 py-8 md:py-[60px] rounded-[32px]">
          {/* Left Side */}
          <div className="flex flex-col items-start xl:justify-between gap-8 xl:gap-0 md:h-[440px] pr-6 xl:pr-12">
            <div className="flex flex-col max-w-full md:w-[572px] items-start gap-6 md:gap-10">
              <Badge className="h-10 px-6 py-1 bg-[#f3f3f3] rounded-[32px] border border-solid border-[#c7c7c7]">
                <span className="font-light text-[#10222a] text-[16px] sm:text-base md:text-lg leading-[27px]">
                  About Us
                </span>
              </Badge>
              <h2 className="text-white font-semibold text-[28px] md:text-[40px] leading-snug md:leading-[44px]">
                To empower Australian businesses to lead in AI innovation through trusted, expert led recruitment.
              </h2>
            </div>
        <Button className="btn-aboutus p-6 sm:text-[16px] text-[12px]">
  About Us
</Button>

          </div>

          {/* Right Stats */}
          <div className="w-full md:w-[512px] relative">
            {/* Background Grid */}
            <div className="absolute inset-0 w-full h-full">
              <div className="block absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-gradient-to-b from-[#0A223F] via-[#3485A8] to-[#0A223F] w-[1px] h-full"></div>
                <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-[#0A223F] via-[#3485A8] to-[#0A223F]"></div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:gap-x-16 md:gap-y-[60px] w-full">
              {stats.map((stat, index) => (
                <div
                  key={`stat-${index}`}
                  className="flex flex-col w-full max-w-[280px] items-start gap-2 md:gap-4"
                >
                  <div className="h-[72px] flex items-center">
                    <img src={stat.img} alt={stat.title} className="h-16 w-16 object-contain" />
                  </div>
                  <h3 className="font-semibold text-white text-[16px] md:text-xl leading-6 w-[200px] sm:w-full">
                    {stat.title}
                  </h3>
                  <p className="font-normal text-[#d5d5d599] text-sm md:text-base leading-5">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
