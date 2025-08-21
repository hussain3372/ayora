'use client';
import { useEffect, useState } from "react";
import { Separator } from "../../../../components/ui/separator";
import SwiperSlider from "../../../../components/ui/slider";

export const Testimonials = (): JSX.Element => {
  const [activeIndex, setActiveIndex] = useState(0);

  const backgrounds = [
    "/testimonialsbg.svg",
    "/slider2.jpg",
    "/slider3.jpg",
    "/slider4.jpg",
  ];

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [backgrounds.length]);

  return (
    <section className="w-full sora bg-[#102129] py-12 px-3 xl:py-20 xl:px-10">
      <div
        className="bg-cover bg-center rounded-[30px] transition-all duration-700 ease-in-out"
        style={{
          backgroundImage: `url(${backgrounds[activeIndex % backgrounds.length]})`,
        }}
      >
        <div className="mx-auto max-w-[1500px] rounded-[32px] overflow-hidden flex flex-col-reverse xl:flex-row justify-between items-center xl:items-stretch gap-16 xl:gap-44">

          {/* Swiper Side */}
          <div className="w-full xl:w-1/2 flex justify-center xl:justify-start px-4 xl:px-10">
            <div className="w-full sm:max-w-[400px] xl:max-w-full mx-auto relative top-8 md:top-16">
              <SwiperSlider
                onSlideChange={setActiveIndex}
                currentIndex={activeIndex}
              />
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full xl:w-1/2 flex flex-col justify-center items-start sm:items-center xl:items-start gap-10 xl:px-16 pt-3 xl:pt-[150px] relative top-6">
            <div className="flex flex-col gap-16 text-center xl:text-left">
              <span className="text-white text-base">// testimonials</span>
              <h2 className="text-white text-[28px] sm:text-[32px] xl:text-[40px] max-w-[400px] sm:max-w-full text-center sm:text-start font-bold leading-tight ">
                What People Are Saying
                <br className="hidden lg:block" />
                About AI Hiring
              </h2>
            </div>

            <div className="bg-white/20 px-6 pt-6 mt-6 pb-6 rounded-b-[16px] xl:rounded-b-[0px] rounded-t-[16px] sm:rounded-t-[32px] backdrop-blur-lg w-full max-w-[300px] mx-auto xl:mx-0">
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-start gap-1">
                  <div className="text-[#259fd5] font-bold text-4xl">4.6</div>
                  <div className="text-white/80 text-sm">Rating</div>
                </div>
                <Separator orientation="vertical" className="h-[60px] hidden xl:block bg-white/20" />
                <div className="flex flex-col items-start gap-1">
                  <div className="text-[#259fd5] font-bold text-4xl">500+</div>
                  <div className="text-white/80 text-sm">Reviews</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
