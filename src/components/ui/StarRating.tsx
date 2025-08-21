import React from "react";

export const StarRating = (): JSX.Element => {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <div key={`star-${index}`} className="relative w-5 h-5">
              <div className="relative h-5">
                <img
                  className="absolute w-[18px] h-[17px] top-px left-px"
                  alt="Star background"
                  src="/star.svg"
                />
                <div className="absolute top-0 left-0 w-5 h-5">
                  <img
                    className="absolute w-[18px] h-[17px] top-px left-px"
                    alt="Star"
                    src="/star.svg"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-fit [font-family:'Sora',Helvetica] font-normal text-white text-base tracking-[0] leading-6 whitespace-nowrap">
        5.0 (from 200+ reviews)
      </div>
    </div>
  );
};