import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const HowItWorks = (): JSX.Element => {
  const hiringProcess = [
    {
      title: "Discovery & Role Alignment",
      description:
        "We begin with a free discovery call to understand your business needs, goals, and define the ideal AI role together.",
        image : "/newbulb.svg"
    },
    {
      title: "Strategic Talent Sourcing",
      description:
        "We tap into our curated network of Australian based AI professionals, with optional access to secure offshore talent.",
        image : "/newarrow.svg"

    },
    {
      title: "AI Talent Screening",
      description:
        "Every candidate is validated through live assessments, technical tests, real-world scenarios, and performance reviews to ensure business needs.",
        image : "/newscreening.svg"

    },
    {
      title: "Curated Shortlisting",
      description:
        "You receive a carefully refined shortlist with detailed compatibility scores no endless resumes to sift through, just top tier matches.",
        image : "/newshortlist.svg"

    },
    {
      title: "Offer Management",
      description:
        "We support negotiations, ensure smooth onboarding, and help integrate talent into your team.",
        image : "/newtag.svg"

    },
    {
      title: "Offshore Options",
      description:
        "For cost flexibility, we provide access to trusted offshore professionals through our secure, NDA protected Dubai office.",
        image : "/newoptions.svg"

    },
  ];

  return (
    <section className="w-full sora bg-[#0c1a20] flex flex-col gap-12 px-4 sm:px-8 md:px-16 lg:px-20 py-12 md:py-16 relative">
      <div className="flex flex-col max-w-[1500px] mx-auto  w-full items-center gap-12">
        {/* Heading */}
        <div className="flex flex-col items-center text-center gap-5 px-2 sm:px-4">
          <Badge className="h-10 px-6 py-1 bg-[#f3f3f3] rounded-[32px] border border-solid border-[#c7c7c7]">
            <span className="font-light text-[#10222a] text-lg leading-[27px]">How It Works ?</span>
          </Badge>
          <h2 className="text-white font-semibold text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] leading-tight md:max-w-[723px]">
            Our step by step hiring process
          </h2>
          <p className="text-white txt-color font-normal text-base sm:text-lg leading-6 max-w-[723px]">
            We help businesses future-proof their workforce by finding high performing, real world tested AI professionals.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {hiringProcess.map((step, index) => (
            <Card
              key={index}
              className="howitworks-card w-full h-auto bg-[#10222a] rounded-[32px] border border-solid border-[#ffffff33]"
            >
              <CardContent className="relative z-10 sm:p-8 h-full flex flex-col items-start gap-[24px] md:py-[32px] md:px-[28px] px-[16px] py-[20px]">
                <div className="flex w-[60px] items-center justify-center">
                  <img className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]" alt="Streamline ai" src={step.image} />
                </div>
                <div className="flex flex-col gap-3 w-full">
                  <h3 className="font-semibold text-white text-[16px] sm:text-xl md:text-2xl leading-[20px] md:leading-7">{step.title}</h3>
                  <p className="font-light txt-color sora text-[#ffffffcc] leading-4 md:leading-6 text-[12px] sm:text-[18px]">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};