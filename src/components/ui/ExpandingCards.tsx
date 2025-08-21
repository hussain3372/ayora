import React, { useState, useEffect } from "react";

const cards = [
  {
    title: "AI Engineers",
    para: "AI Engineers",
    desc: "Builders of intelligent systems turning algorithms into impact.",
    exp : "From predictive models to intelligent automation, our AI Engineers bring ideas to life by developing scalable, high-performance AI applications tailored to your business.",
    img: "/slider1.png",
  },
  {
    title: "Automation Developers",
    para: "Automation",
    desc: "Automate your workflows and boost productivity.",
    exp : "These specialists streamline your workflows using AI-powered tools and RPA. Free your teams from repetitive tasks and let automation handle the heavy lifting.",
    img: "/Card2.jpg",
  },
  {
    title: "Data Scientists",
    para: "Data Science",
    desc: "Extract insights and value from your data.",
    exp : "Our Data Scientists uncover insights, trends, and predictions that drive smarter strategy. They transform messy datasets into business-ready intelligence.",
    img: "/Card3.jpg",
  },
  {
    title: "AI Strategists",
    para: "AI Strategy",
    desc: "Shape your AI vision and roadmap.",
    exp : "AI Strategists align your business goals with the right AI opportunities, defining what to build, when to scale, and how to lead in your industry.",
    img: "/Card4.jpg",
    // bottom: "-65px",
  },
  {
    title: "ML Ops Specialists",
    para: "Ops Specialists",
    desc: "Deploy and maintain robust AI systems.",
    exp : "Machine Learning Operations experts keep your AI models running smoothly. From deployment to monitoring and versioning, they ensure stability, speed, and performance.",
    img: "/Card5.jpg",
  },
  {
    title: "Custom AI Consultant",
    para: "AI Solutions",
    desc: "Tailored AI solutions for your business.",
    exp : "Not sure what to build or how to build it right? Our consultants assess your current systems, map out AI opportunities, and guide custom implementations from idea to delivery.",
    img: "/Card6.jpg",
  },
];

const ExpandingCards: React.FC = () => {
  const [active, setActive] = useState(0);

  // Auto-advance card every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % cards.length);
    }, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full sora text-white font-sans">
      
      {/* ---------- Mobile View ---------- */}
<div className="lg:hidden w-full overflow-x-auto scrollbar-hide px-4 pt-6 pb-10">
  <div className="flex gap-4 w-max">
    {cards.map((card, idx) => (
      <div
        key={idx}
        className="relative flex-shrink-0 w-[85vw] max-w-[320px] bg-[#102129] rounded-[20px] overflow-hidden pb-6"
        style={{ scrollSnapAlign: "start" }}
      >
        {/* Image with vector bubble overlay */}
        <div className="relative w-full h-[220px]">
          <img
            src={card.img}
            alt={card.title}
            className="w-full h-full min-h-[200px] object-cover rounded-[20px]"
          />

          {/* Bubble overlay - centered under image, slight overlap */}
          <div
            className="absolute -right-24 transform -translate-x-1/2 bottom-[-22px] text-white z-10 text-center p-3"
            style={{
              clipPath:
                "path('M 0 35 Q 0 0 35 0 L 170 0 Q 180 -5 182 15 L 185 95 Q 183 100 175 100 L 15 90 Q 0 90 0 100 Z')",
              background: "rgba(16,33,41,1)",
              width: "180px",
            }}
          >
            <div className="text-xl font-bold">{`0${idx + 1}`}</div>
            <div className="text-sm mt-1">{card.para}</div>
          </div>
        </div>
        {/* Content below image */}
        <div className="pt-12 px-4 flex flex-col gap-2 text-white">
          <div className="flex items-center gap-2">
            <img src="/card-section-bulb.svg" className="w-6 h-6" alt="bulb" />
            <h3 className="text-lg font-semibold">{card.title}</h3>
          </div>
          <p className="text-sm text-white/80">{card.desc}</p>
          <p className="text-sm text-white/80">{card.exp}</p>
        </div>
      </div>
    ))}
  </div>
</div>


      {/* ---------- Medium View (Updated) ---------- */}
{/* <div className="hidden sora md:flex xl:hidden w-full max-w-[1200px] mx-auto h-[380px] mt-10 px-4">
  <div className="w-[220px] p-4 flex flex-col justify-end">
    <img src="/card-section-bulb.svg" className="w-8 h-8 mb-3" alt="bulb" />
    <div className="text-lg font-semibold mb-1">{cards[active].title}</div>
    <div className="text-white/80 txt-color text-sm">{cards[active].desc}</div>
  </div>

  <div className="flex flex-1 justify-center h-full overflow-hidden">
    {cards.map((card, idx) => (
      <div
        key={idx}
        className={`relative transition-all duration-500 cursor-pointer ${active === idx
            ? "w-[320px]"
            : "w-[55px] border-r-2 border-r-[#A7A7A7]"
          } h-full flex-shrink-0`}
        onClick={() => setActive(idx)}
        style={{ zIndex: active === idx ? 2 : 1 }}
      >
        <img
          src={card.img}
          alt={card.title}
          className={`absolute w-full h-full object-cover z-[10] transition-opacity duration-300 rounded-2xl ${active === idx ? "opacity-100" : "opacity-0"
            }`}
        />
        {active === idx ? (
          <div
            className="absolute right-[-64px] text-white z-10 p-3"
            style={{
              bottom: card.bottom || "-48px",
              clipPath:
                "path('M 0 35 Q 0 0 35 0 L 170 0 Q 180 -5 182 15 L 185 95 Q 183 100 175 100 L 15 90 Q 0 90 0 100 Z')",
              background: "rgba(16,33,41,0.85)",
              maxWidth: "230px",
              width: "100%",
            }}
          >
            <div className="text-3xl font-bold">{`0${idx + 1}`}</div>
            <div className="text-base font-semibold mt-1 truncate">{card.para}</div>
            <p className="text-xs mt-2 whitespace-normal txt-color break-words">{card.desc}</p>
          </div>
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 z-10"
            style={{
              clipPath: "polygon(0 0, 100% 0, 80% 100%, 0 100%)",
              background: "rgba(16,33,41,0.85)",
            }}
          >
            <div className="text-xl mb-2 top-[-3px] absolute text-[#A7A7A7] font-sora">
              <img src="/arrow-left.svg" alt="arrow" />
            </div>
            <div className="transform -rotate-90 text-[#A7A7A7] font-sora text-[18px] font-semibold whitespace-nowrap">
              {card.title}
            </div>
            <div className="text-xl font-bold font-sora rotate-[-90deg] text-[#A7A7A7] absolute bottom-0">
              {`0${idx + 1}`}
            </div>
          </div>
        )}
      </div>
    ))}
  </div>
</div> */}


      {/* ---------- Desktop View ---------- */}
      <div className="hidden sora xl:flex w-full max-w-[1500px] mx-auto h-[440px] mt-10">
        <div className="max-w-[430px] p-6 flex flex-col justify-end">
          <img src="/card-section-bulb.svg" className="w-8 h-8 mb-4" alt="bulb" />
          {/* <div className="text-4xl font-bold mb-2">{`0${active + 1}`}</div> */}
          <div className=" font-semibold mb-2 text-[28px] leading-[32px]">{cards[active].title}</div>
          <div className="text-white/80  txt-color text-[18px]">{cards[active].desc}</div>
          <div className="text-white/80  mt-3 txt-color text-[18px]">{cards[active].exp}</div>
        </div>

        <div className="flex flex-1 justify-center h-full overflow-hidden">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`relative transition-all duration-500 cursor-pointer  ${active === idx
                  ? "w-[500px]"
                  : "w-[70px] border-r-2 border-r-[#A7A7A7]"
                } h-full flex-shrink-0`}
              onClick={() => setActive(idx)}
              style={{ zIndex: active === idx ? 2 : 1 }}
            >
              <img
                src={card.img}
                alt={card.title}
                className={`absolute  w-full h-full object-cover z-[10] transition-opacity duration-300 rounded-2xl ${active === idx ? "opacity-100" : "opacity-0"
                  }`}
              />
              {active === idx ? (
                <div
                  className="absolute right-[-78px] text-white z-10 p-4"
                  style={{
                    bottom:  "-15px",
                    clipPath:
                      "path('M 0 35 Q 0 0 35 0 L 175 0 Q 185 -5 187 15 L 190 95 Q 188 100 180 100 L 15 90 Q 0 90 0 100 Z')",
                    background: "rgba(16,33,41,1)",
                    maxWidth: "260px",
                    width: "100%",
                  }}
                >
                  <div className="text-4xl font-bold">{`0${idx + 1}`}</div>
                  <div className="text-lg font-semibold mt-1 truncate">{card.para}</div>
                  {/* <p className="text-sm mt-2 whitespace-normal txt-color break-words">{card.desc}</p> */}
                </div>
              ) : (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 z-10"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 80% 100%, 0 100%)",
                    background: "rgba(16,33,41,0.85)",
                  }}
                >
                  <div className="text-2xl mb-2 top-[-3px] absolute text-[#A7A7A7] font-sora"><img src="/arrow-left.svg" alt="left-arrow" /></div>
                  <div className="transform -rotate-90 text-[#A7A7A7] font-sora text-[26px] font-semibold whitespace-nowrap">
                    {card.title}
                  </div>
                  <div className="text-2xl font-bold font-sora rotate-[-90deg] text-[#A7A7A7] absolute bottom-0">{`0${idx + 1}`}</div>

                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpandingCards;
