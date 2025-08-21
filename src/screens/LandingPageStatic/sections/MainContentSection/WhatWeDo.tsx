import { Badge } from "../../../../components/ui/badge";
import ExpandingCards from "../../../../components/ui/ExpandingCards";

export const WhatWeDo = (): JSX.Element => {
  return (
    <section  className="flex flex-col items-start gap-2 px-4 sm:px-16 py-10 sm:py-6 relative w-full bg-transparent" style={{
    backgroundImage: 'url("/stars.svg")',
    backgroundSize: 'cover',
    // backgroundRepeat: 'no-repeat',
    backgroundPosition: 'top',
  }}>
      <div className="relative w-full h-auto">
        <div className="flex flex-col sm:flex-row max-w-[1440px] bg-[#10222A] w-full items-start gap-8 sm:gap-14 mx-auto">
          <div className="inline-flex flex-col items-start gap-5 relative w-full sm:w-auto">
            <Badge className="h-10 px-6 py-1 bg-[#f3f3f3] rounded-[32px] border border-solid border-[#c7c7c7]">
              <span className="font-light text-[#10222a] text-[12px] sm:text-lg leading-[27px] sora">What We Do ?</span>
            </Badge>
            <div className="inline-flex items-start">
              <h2 className="text-[white] font-semibold text-[28px]  sm:text-[40px] sora leading-[32px] sm:leading-[44px]">
                We&apos;re not just recruiters. We&apos;re AI hiring partners.
              </h2>
            </div>
            <p className="text-[white] txt-color sora max-w-full sm:max-w-[1008px] font-normal text-[14px] sm:text-[18px] sm:text-lg leading-5 sm:leading-6">
              We help businesses future-proof their workforce by finding high performing, real world tested AI professionals. Whether you&apos;re hiring your first AI expert or building a full department, we bring clarity, speed, and security to every hire.
            </p>
          </div>
          
        </div>
        {/* Expanding Cards Section */}
        <div className="w-full max-w-[1500px] mx-auto sm:w-auto mt-8 sm:mt-0">
            <ExpandingCards />
          </div>
      </div>
    </section>
  );
}; 