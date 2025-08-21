import React from "react";

interface CircleShape {
  width: string;
  height: string;
  top: string;
  left: string;
  borderWidth: string;
  innerWidth: string;
  innerHeight: string;
  innerTop: string;
  innerLeft: string;
  bgUrl: string;
}

export const CircleShapes = (): JSX.Element => {
  const circleShapes: CircleShape[] = [
    {
      width: "w-[95px]",
      height: "h-[95px]",
      top: "top-[645px]",
      left: "left-[322px]",
      borderWidth: "border-[3px]",
      innerWidth: "w-[63px]",
      innerHeight: "h-[63px]",
      innerTop: "top-3.5",
      innerLeft: "left-3.5",
      bgUrl: "bg-[url(/shape-6.svg)]",
    },
    {
      width: "w-[57px]",
      height: "h-[57px]",
      top: "top-[604px]",
      left: "left-[678px]",
      borderWidth: "border-2",
      innerWidth: "w-[38px]",
      innerHeight: "h-[38px]",
      innerTop: "top-[9px]",
      innerLeft: "left-[9px]",
      bgUrl: "bg-[url(/shape-4.svg)]",
    },
    {
      width: "w-12",
      height: "h-12",
      top: "top-[525px]",
      left: "left-[953px]",
      borderWidth: "border-2",
      innerWidth: "w-8",
      innerHeight: "h-8",
      innerTop: "top-[7px]",
      innerLeft: "left-[7px]",
      bgUrl: "bg-[url(/shape-1.svg)]",
    },
    {
      width: "w-10",
      height: "h-10",
      top: "top-[742px]",
      left: "left-[625px]",
      borderWidth: "border-2",
      innerWidth: "w-[27px]",
      innerHeight: "h-[27px]",
      innerTop: "top-1.5",
      innerLeft: "left-1.5",
      bgUrl: "bg-[url(/shape-5.svg)]",
    },
    {
      width: "w-10",
      height: "h-10",
      top: "top-[546px]",
      left: "left-[430px]",
      borderWidth: "border-2",
      innerWidth: "w-[27px]",
      innerHeight: "h-[27px]",
      innerTop: "top-1.5",
      innerLeft: "left-1.5",
      bgUrl: "bg-[url(/shape-2.svg)]",
    },
    {
      width: "w-12",
      height: "h-12",
      top: "top-[739px]",
      left: "left-[1018px]",
      borderWidth: "border-2",
      innerWidth: "w-8",
      innerHeight: "h-8",
      innerTop: "top-[7px]",
      innerLeft: "left-[7px]",
      bgUrl: "bg-[url(/shape-3.svg)]",
    },
  ];

  return (
    <>
      {circleShapes.map((shape, index) => (
        <div
          key={`circle-shape-${index}`}
          className={`absolute ${shape.width} ${shape.height} ${shape.top} ${shape.left}`}
        >
          <div
            className={`relative w-full h-full -top-0.5 -left-0.5 rounded-[100px] ${shape.borderWidth} border-solid border-[#5694b0]`}
          >
            <div
              className={`relative ${shape.innerWidth} ${shape.innerHeight} ${shape.innerTop} ${shape.innerLeft} rounded-[100px] ${shape.bgUrl} bg-cover bg-[50%_50%]`}
            />
          </div>
        </div>
      ))}
    </>
  );
};