'use client';
import React, { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import SwiperCore from 'swiper';

import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    text: "$120,000 Saved with a Hybrid AI Team\n A Melbourne eCommerce brand needed to scale fast but couldn’t justify four local hires. Ayora delivered a hybrid team: one onshore AI Strategist and three offshore Engineers all fully vetted. With secure offshore workstations and structured onboarding, they launched their new AI recommendation engine in record time.",
    name: 'Rebecca Tran',
    title: 'Head of Digital',
    image: '/hod.jpg',
  },
  {
    text: "From AI Confusion to Clear Direction\n A Brisbane logistics firm had a $200k AI budget but no roadmap. They’d posted job ads with no traction. Ayora stepped in, clarified the actual needs, and filled two key roles: an MLOps Engineer and a Data Scientist. The company launched their first internal AI tool within 7 weeks",
    name: 'Darren McKnight',
    title: 'COO',
    image: '/coo.jpg',
  },
  {
    text: "Secure AI Hiring for Sensitive Data\n A healthtech startup wanted offshore development but needed airtight data protection. Ayora placed two AI Engineers in a secure-access Dubai office fully compliant with client security standards. No leaks, no risk, just fast, compliant delivery.",
    name: 'Priya Nair',
    title: 'CTO',
    image: '/img2.jpg',
  },
  {
    text: "Rebuilding After AI Hiring Burnout\n An Adelaide-based SaaS startup had churned through two “AI” hires who couldn’t deliver. Ayora delivered a mid-level AI Engineer who passed all technical tests and hit production targets within 14 days. Their team velocity doubled.",
    name: 'Luke Ferreira',
    title: 'Head of Engineering',
    image: '/cto.jpg',
  },
];

interface SwiperSliderProps {
  onSlideChange?: (index: number) => void;
  currentIndex?: number;
}

const SwiperSlider: React.FC<SwiperSliderProps> = ({ onSlideChange, currentIndex }) => {
  const swiperRef = useRef<SwiperCore | null>(null);

  useEffect(() => {
    if (swiperRef.current && currentIndex !== undefined) {
      swiperRef.current.slideTo(currentIndex);
    }
  }, [currentIndex]);

  return (
    <div className="flex-1 max-w-[900px] md:max-w-[530px] relative md:p-10 flex flex-col justify-between rounded-t-[32px] md:rounded-l-[32px] md:rounded-tr-none">
      <div className="bg-[#ffffff52] backdrop-blur-lg rounded-[26px_26px_0_0] p-6 md:p-[50px] flex flex-col gap-6">
        <div className="w-[60px] rounded-lg overflow-hidden">
          <img src="/shapes.svg" alt="Shape" className="w-full h-10" />
        </div>

        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          className="w-full cursor-grab active:cursor-grabbing"
          onSlideChange={(swiper) => {
            if (onSlideChange) onSlideChange(swiper.activeIndex);
          }}
        >
          {testimonials.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="flex flex-col gap-6">
                <p className="text-black text-base leading-5 whitespace-pre-line">
                  {item.text}
                </p>
                <div className="flex items-center gap-3 mt-6">
                  <div className="w-[50px] h-[50px] rounded-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-base">{item.name}</div>
                    <div className="text-white text-xs">{item.title}</div>
                  </div>
                </div>
                <div className="swiper-pagination !relative !mt-4 !flex !justify-start !gap-2" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SwiperSlider;
