import { Badge } from "../../../../components/ui/badge";

export const UseCases = (): JSX.Element => {
  const useCases = [
    {
      date: "June 14, 2025",
      tag: "Hiring",
      title: "$30,000 Lost on Mismatched Hire",
      description:
        "A Sydney fintech hired a 'Senior AI Developer' without testing. After 90 days of slow delivery and confusion, they had to let them go. Ayora stepped in, assessed the real need, and placed a vetted developer in 10 days. Productivity surged.",
    },
    {
      date: "July 12, 2025",
      tag: "Building Team",
      title: "Building an AI Team from Scratch",
      description:
        "A mid size logistics firm wanted to automate customer operations using AI but didn't know where to start. Ayora consulted, defined their hiring plan, and placed a strategist and engineer within 3 weeks. They're now saving 40+ hours a week on manual tasks.",
    },
  ];

  return (
    <section className="w-full  sora flex flex-col gap-12 px-4 sm:px-8 md:px-12 lg:px-20 py-12 md:py-16 relative">
      <div className="flex flex-col max-w-[1500px] mx-auto w-full gap-14">
        {/* Heading */}
        <div className="flex flex-col items-start gap-5 max-w-full lg:max-w-[1008px]">
          <Badge className="h-10 px-6 py-1 bg-[#f3f3f3] rounded-[32px] border border-solid border-[#c7c7c7]">
            <span className="font-light text-[#10222a] text-[12px] sm:text-lg leading-[27px]">Use Cases</span>
          </Badge>
          <h2 className="text-white font-semibold text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] leading-[1.2]">
            Our successful use cases scenarios
          </h2>
          <p className="text-white txt-color font-normal  text-[14px] sm:text-lg leading-6 max-w-[759px]">
            We help businesses future-proof their workforce by finding high performing, real world tested AI professionals.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 w-full">
          {useCases.map((useCase, index) => (
            <div
              key={`use-case-${index}`}
              className="usecase-card relative rounded-[32px] flex-1 min-h-[471px] bg-cover bg-center"
              style={{ backgroundImage: `url(/usecase${index + 1}.svg)` }}
            >
              {/* Top-left date badge */}
              <Badge className="px-5 py-2.5 absolute top-5 left-5 bg-[#0000003d] rounded-[32px] z-20">
                <span className="font-normal text-white text-xs leading-4 whitespace-nowrap">{useCase.date}</span>
              </Badge>

              {/* Top-right arrow icon */}
              {/* <img
                className="absolute w-10 h-10 sm:w-[54px] sm:h-[54px] top-5 right-5 z-20"
                alt="Arrow"
                src={`/clarity_arrow-line.svg`}
              /> */}

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#000000b0] to-transparent rounded-b-[32px] p-6 sm:p-8 z-20">
                <div className="flex items-center gap-4 mb-4">
                  <Badge className="px-4 py-2 bg-[#0000001f] rounded-[32px] border border-white">
                    <div className="flex items-center gap-2">
                      <img className="w-4 h-4" alt="Icon" src="/bullet.svg" />
                      <span className="text-xs text-white">{useCase.tag}</span>
                    </div>
                  </Badge>
                </div>
                <h3 className="text-white text-xl sm:text-2xl font-semibold leading-tight mb-2">{useCase.title}</h3>
                <p className="text-white text-sm sm:text-base txt-color leading-5">{useCase.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};