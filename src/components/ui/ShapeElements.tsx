
interface ShapeElement {
  position: string;
  size: string;
  border: string;
  innerSize: string;
  background: string;
}

export const ShapeElements = (): JSX.Element => {
  const shapeElements: ShapeElement[] = [
    {
      position: "top-[918px] left-[568px]",
      size: "w-[59px] h-[59px]",
      border: "border-2 border-solid border-[#5694b0]",
      innerSize: "w-[38px] h-[38px] top-[9px] left-[9px]",
      background: "bg-[url(/shape.svg)]",
    },
    {
      position: "top-[946px] left-[897px]",
      size: "w-[98px] h-[98px]",
      border: "border-[3px] border-solid border-[#5694b0]",
      innerSize: "w-[63px] h-[63px] top-3.5 left-3.5",
      background: "bg-[url(/shape-6.svg)]",
    },
  ];

  return (
    <>
      {shapeElements.map((shape, index) => (
        <div key={`shape-${index}`} className={`absolute ${shape.position}`}>
          <div className={`relative -top-px -left-px rounded-[100px] ${shape.size} ${shape.border}`}>
            <div className={`${shape.innerSize} ${shape.background} relative rounded-[100px] bg-cover bg-[50%_50%]`} />
          </div>
        </div>
      ))}
    </>
  );
};