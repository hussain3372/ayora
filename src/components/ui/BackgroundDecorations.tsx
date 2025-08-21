import React from "react";

interface DecorationElement {
  top: string;
  left: string;
  src: string;
}

export const BackgroundDecorations = (): JSX.Element => {
  const topDecorations: DecorationElement[] = [
    { top: "top-0", left: "left-[1216px]", src: "/cntnt-8.svg" },
    { top: "top-[462px]", left: "left-[337px]", src: "/cntnt-14.svg" },
    { top: "top-[133px]", left: "left-[95px]", src: "/cntnt-4.svg" },
    { top: "top-[330px]", left: "left-[103px]", src: "/cntnt-9.svg" },
    { top: "top-3", left: "left-0", src: "/cntnt-8.svg" },
    { top: "top-[439px]", left: "left-[1240px]", src: "/cntnt-11.svg" },
    { top: "top-[85px]", left: "left-[1287px]", src: "/cntnt-4.svg" },
    { top: "top-[525px]", left: "left-[836px]", src: "/cntnt-4.svg" },
    { top: "top-[245px]", left: "left-[1159px]", src: "/cntnt-4.svg" },
    { top: "top-[679px]", left: "left-[271px]", src: "/cntnt-9.svg" },
  ];

  const middleDecorations: DecorationElement[] = [
    { top: "top-[1034px]", left: "left-[1216px]", src: "/cntnt-2.svg" },
    { top: "top-[572px]", left: "left-[337px]", src: "/cntnt-3.svg" },
    { top: "top-[901px]", left: "left-[95px]", src: "/frame-1000003863.svg" },
    { top: "top-[712px]", left: "left-[103px]", src: "/frame-1000003862.svg" },
    { top: "top-[1022px]", left: "left-0", src: "/cntnt-2.svg" },
    { top: "top-[603px]", left: "left-[1240px]", src: "/cntnt-27.svg" },
    { top: "top-[949px]", left: "left-[1287px]", src: "/frame-1000003863.svg" },
    { top: "top-[509px]", left: "left-[836px]", src: "/frame-1000003863.svg" },
    { top: "top-[789px]", left: "left-[1159px]", src: "/frame-1000003863.svg" },
    { top: "top-[363px]", left: "left-[271px]", src: "/frame-1000003862.svg" },
  ];

  const bottomDecorations: DecorationElement[] = [
    { top: "top-0", left: "left-[1216px]", src: "/frame-1000003864.svg" },
    { top: "top-[462px]", left: "left-[337px]", src: "/frame-1000003865.svg" },
    { top: "top-[133px]", left: "left-[95px]", src: "/frame-1000003866.svg" },
    { top: "top-[330px]", left: "left-[103px]", src: "/frame-1000003862-1.svg" },
    { top: "top-3", left: "left-0", src: "/frame-1000003864.svg" },
    { top: "top-[439px]", left: "left-[1240px]", src: "/frame-1000003859.svg" },
    { top: "top-[85px]", left: "left-[1287px]", src: "/frame-1000003866.svg" },
    { top: "top-[525px]", left: "left-[836px]", src: "/frame-1000003866.svg" },
    { top: "top-[245px]", left: "left-[1159px]", src: "/frame-1000003866.svg" },
    { top: "top-[679px]", left: "left-[271px]", src: "/frame-1000003862-1.svg" },
  ];

  return (
    <>
      {/* Top decorations */}
      <div className="absolute w-full max-w-[1311px] h-[636px] top-[150px] left-1/2 -translate-x-1/2">
        {topDecorations.map((decoration, index) => (
          <img
            key={`top-decoration-${index}`}
            className={`absolute w-6 h-6 ${decoration.top} ${decoration.left}`}
            alt="Decorative element"
            src={decoration.src}
          />
        ))}
      </div>

      {/* Middle decorations */}
      <div className="absolute w-full max-w-[1311px] h-[1058px] top-[150px] left-1/2 -translate-x-1/2 rotate-180">
        {middleDecorations.map((decoration, index) => (
          <img
            key={`middle-decoration-${index}`}
            className={`absolute w-6 h-6 ${decoration.top} ${decoration.left} -rotate-180`}
            alt="Decorative element"
            src={decoration.src}
          />
        ))}
      </div>

      {/* Bottom decorations */}
      <div className="absolute w-full max-w-[1311px] h-[503px] top-[705px] left-1/2 -translate-x-1/2 rotate-180">
        {bottomDecorations.map((decoration, index) => (
          <img
            key={`bottom-decoration-${index}`}
            className={`absolute w-6 h-6 ${decoration.top} ${decoration.left} -rotate-180`}
            alt="Decorative element"
            src={decoration.src}
          />
        ))}
      </div>
    </>
  );
};