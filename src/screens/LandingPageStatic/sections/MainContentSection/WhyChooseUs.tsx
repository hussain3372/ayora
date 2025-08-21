import { Badge } from "../../../../components/ui/badge";

export const WhyChooseUs = (): JSX.Element => {
  return (
    <section className="flex sora flex-col max-w-[1500px] mx-auto items-start gap-2 px-4 sm:px-8 md:px-12 lg:px-20 py-8 md:py-12 lg:py-16 w-full bg-[#102129]">
      <div className="flex flex-col max-w-full xl:max-w-[1440px] w-full items-start justify-center gap-10 md:gap-14" style={{ backgroundImage: "url('/stars.svg')" }}>

        {/* Section Header */}
        <div className="flex flex-col w-full max-w-full md:max-w-[700px] lg:max-w-[900px] xl:w-[1008px] items-start gap-4 md:gap-5">
          <Badge className="h-9 md:h-10 px-4 md:px-6 py-1 bg-[#f3f3f3] rounded-[24px] md:rounded-[32px] border border-[#c7c7c7]">
            <span className="font-light text-[#10222a] text-[12px] sm:text-base md:text-lg leading-[27px]">
              Why Choose Us ?
            </span>
          </Badge>
          <h2 className="text-white font-semibold text-[28px] sm:text-2xl md:text-3xl lg:text-[40px] leading-8 md:leading-10 lg:leading-[44px]">
            Why you should choose Ayora?
          </h2>
          <p className="text-white txt-color font-normal text-[14px] sm:text-base md:text-lg leading-6">
           We don’t guess. We test. Ayora connects businesses with AI professionals who have been technically vetted, live tested, and proven in real world environments, onshore or offshore.
          </p>
        </div>

        {/* Feature Blocks */}
        <div className="flex flex-col items-center justify-center gap-5 w-full">

          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 w-full">
            {/* Block 1 */}
            <div className="flex flex-col lg:flex-row gap-4 w-full">
              <div className="w-full lg:w-1/2 flex flex-col gap-3 md:gap-5 px-2 md:px-3 py-4 md:py-6">
                <img className="w-10 h-10 md:w-[52px] md:h-[52px]" src="/feature-icon1.svg" alt="Icon 1" />
                <h3 className="text-white font-bold text-[20px] md:text-2xl">We Don’t Dump CVs</h3>
                <p className="text-[#ffffffcc] txt-color text-sm md:text-base leading-5">
                  Every candidate goes through live, screen shared testing. No fluff. No exaggeration.
                </p>
              </div>
              <div
                className="w-full lg:w-1/2 h-[220px] md:h-[286px] rounded-2xl bg-cover bg-center"
                style={{ backgroundImage: "url('/choose1.svg')" }}
              />
            </div>

            {/* Block 2 */}
            <div className="flex flex-col lg:flex-row gap-4 w-full">
              <div className="w-full lg:w-1/2 flex flex-col gap-3 md:gap-5 px-2 md:px-3 py-4 md:py-6">
                <img className="w-10 h-10 md:w-[52px] md:h-[52px]" src="/feature-icon2.svg" alt="Icon 2" />
                <h3 className="text-white font-bold text-[20px] text-lg md:text-2xl">Risk Proofed Hiring</h3>
                <p className="text-[#ffffffcc] txt-color text-sm md:text-base leading-5">
                  Our process prevents six figure hiring mistakes by matching experience claims with actual capabilities using our proprietary Probability Score.
                </p>
              </div>
              <div
                className="w-full lg:w-1/2 h-[220px] md:h-[286px] rounded-2xl bg-cover bg-center"
                style={{ backgroundImage: "url('/choose2.png')" }}
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 w-full">
            {/* Block 3 */}
            <div className="flex flex-col-reverse lg:flex-row gap-4 w-full">
              <div
                className="w-full lg:w-1/2 h-[220px] md:h-[286px] rounded-2xl bg-cover bg-center"
                style={{ backgroundImage: "url('/choose4.png')" }}
              />             
              <div className="w-full lg:w-1/2 flex flex-col gap-3 md:gap-5 px-2 md:px-3 py-4 md:py-6"> 
                <img className="w-10 h-10 md:w-[52px] md:h-[52px]" src="/feature-icon3.svg" alt="Icon 3" />
                <h3 className="text-white font-bold text-[20px] sm:text-lg md:text-2xl">Local & Global Reach</h3>
                <p className="text-[#ffffffcc] txt-color text-sm md:text-base leading-5">
                  70% of our hires are Australian-based. We also tap into AI rich regions like the UAE, Qatar, Pakistan, and Saudi Arabia for offshore support when needed.
                </p>
              </div>
              
            </div>

            {/* Block 4 */}
            <div className="flex flex-col-reverse lg:flex-row gap-4 w-full">
              <div
                className="w-full lg:w-1/2 h-[220px] md:h-[286px] rounded-2xl bg-cover bg-center"
                style={{ backgroundImage: "url('/choose5.png')" }}
              />
              <div className="w-full lg:w-1/2 flex flex-col gap-3 md:gap-5 px-2 md:px-3 py-4 md:py-6">
                <img className="w-10 h-10 md:w-[52px] md:h-[52px]" src="/feature-icon4.svg" alt="Icon 4" />
                <h3 className="text-white font-bold text-[20px] sm:text-lg md:text-2xl whitespace-nowrap">Global Infrastructure</h3>
                <p className="text-[#ffffffcc] txt-color text-sm md:text-base leading-5">
                  Need offshore staff? Your developers can work from our secured Dubai office with monitored networks and NDA compliance.
                </p>
              </div>
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
