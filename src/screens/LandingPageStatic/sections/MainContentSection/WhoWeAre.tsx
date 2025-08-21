'use client';
import { useEffect, useState } from "react";
import { Badge } from "../../../../components/ui/badge";

export const WhoWeAre = (): JSX.Element => {
  const cityImages = [
    // { src: "/ai-engineer.svg", label: "07+", text: "Different cities" },
    { src: "/whoweare1.png", label: "07+", text: "Different cities" },
    { src: "/whoweare2.png", label: "07+", text: "Different cities" },
    { src: "/whoweare3.png", label: "07+", text: "Different cities" },
    { src: "/whoweare4.jpg", label: "07+", text: "Different cities" },
    { src: "/whoweare5.png", label: "07+", text: "Different cities" },
    { src: "/whoweare6.png", label: "07+", text: "Different cities" },
    { src: "/whoweare5.png", label: "07+", text: "Different cities" },
    { src: "/whoweare8.png", label: "07+", text: "Different cities" },
    // { src: "/whoweare9.jpg", label: "07+", text: "Different cities" },
    // { src: "/whoweare3.svg", label: "07+", text: "Different cities" },
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % cityImages.length);
        setFade(true);
      }, 300);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const currentImage = cityImages[currentImageIndex];

  return (
    <section
      className="flex flex-col items-start gap-2 px-4 sm:px-6 xl:px-[80px] py-10 sm:py-12 xl:py-[64px] relative w-full bg-transparent"
      style={{
        backgroundImage: 'url("/stars.svg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="relative w-full h-auto">
        <div className="max-w-[1440px] bg-[#10222A] w-full mx-auto flex xl:flex-row flex-col-reverse items-start gap-[56px] rounded-3xl">

          {/* Left Side - Image Slider with Fade */}
          <div className="flex flex-col xl:flex-row gap-6 flex-shrink-0 w-full xl:w-auto items-start px-4 sm:px-6 xl:px-0">
            <div
              className="relative overflow-hidden h-[480px] w-full xl:max-w-[380px]"
              >
              <img
                key={currentImage.src}
                src={currentImage.src}
                alt="City View"
                className={`object-cover object-center w-full h-full min-w-[380px] min-h-[480px] rounded-[24px] transition-opacity duration-700 ease-linear ${fade ? "opacity-100" : "opacity-0"}`}
              />
              <div
                className="absolute -bottom-3 -right-3 text-white px-8 py-6"
                style={{
                  backgroundColor: "#10222A",
                  clipPath: "path('M 0 35 Q 2 0 35 0 L 230 0 Q 246 23 227 50 L 269 209 Q 248 157 221 225 L -40 90 Q 0 90 0 100 Z')",
                  zIndex: 10,
                  width: "190px",
                  height: "120px",
                }}
              >
                <p className="text-[32px] sm:text-[48px] sora font-semibold leading-none">
                  {currentImage.label}
                </p>
                <p className="sora text-[14px] w-[200px] sm:text-[18px] font-[300] pt-1 leading-tight">
                  {currentImage.text}
                </p>
              </div>
            </div>
            <p className="txt-color sora font-normal text-sm leading-5 sm:leading-[18px] xl:hidden block">
              Today, we recruit across 7+ countries, sourcing AI engineers, automation specialists, machine learning experts, and strategic tech hires from the most advanced global talent pools. Whether you're hiring locally or building a secure offshore team, Ayora helps you do it faster, smarter, and with fewer hiring regrets.
            </p>

            {/* Second Image with Hover Text Fade */}
            <div
              className="relative overflow-hidden w-full xl:w-auto xl:max-w-[628px] h-[480px]"
              style={{
                
                borderTopRightRadius: "32px",
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <img
                src="/who-we-are.svg"
                alt="AI Engineer"
                className={`object-cover w-full h-full ${isHovered ? "opacity-90 transition" : "opacity-100"}`}
                style={{ borderTopRightRadius: "32px" }}
              />
              <div className="absolute bottom-4 left-4 right-4 text-white h-[60px] overflow-hidden">
                <div className="relative w-full h-full">
                  <p
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${isHovered ? "opacity-100" : "opacity-0"} font-semibold text-white text-sm sm:text-base xl:text-lg leading-snug line-clamp-2`}
                  >
                    {/* Lorem ipsum dolor sit amet consectetur */}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="inline-flex flex-col items-start gap-5 w-full max-w-[700px] justify-center self-start sm:px-6 xl:px-0">
            <Badge className="h-10 px-10 py-6 bg-[#f3f3f3] rounded-[32px] border border-solid border-[#c7c7c7]">
              <span className="font-light text-[#10222a] text-[12px] sm:text-lg leading-[27px] sora">
                About Us
              </span>
            </Badge>
            <h2 className="text-white max-w-[500px] font-semibold text-[28px] sm:text-[40px] sora leading-[32px] sm:leading-[44px]">
              Born from frustration. Built to fix the way AI hiring works.
            </h2>
            <div className="flex flex-col gap-5 w-full">
              <p className="text-[#ffffffcc] sora font-[300]  text-[12px] sm:text-[18px] leading-[18px] sm:leading-[24px]">
                Ayora was founded after seeing too many businesses struggle to hire AI and tech talent they didn’t fully understand. Job descriptions were vague. Candidates looked great on paper but failed in practice. And recruitment agencies were just forwarding CVs without truly testing capability.
              </p>
              <p className="text-[#ffffffcc] sora font-[300]  text-[12px] sm:text-[18px] leading-5 sm:leading-[24px]">
                We started Ayora to change that. We built a recruitment model that actually works for AI roles. Every candidate we present goes through live testing, screen-sharing scenarios, technical interviews, and compatibility checks. We compare what’s on a CV with what a person can actually do and score it with AI-backed assessments.
              </p>
              <p className="text-[#ffffffcc] sora font-[300]  text-[12px] sm:text-[18px] leading-5 sm:leading-[24px] hidden xl:block">
                Today, we recruit across 7+ countries, sourcing AI engineers, automation specialists, machine learning experts, and strategic tech hires from the most advanced global talent pools. Whether you're hiring locally or building a secure offshore team, Ayora helps you do it faster, smarter, and with fewer hiring regrets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};