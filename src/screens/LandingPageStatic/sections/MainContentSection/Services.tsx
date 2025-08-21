import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const Services = (): JSX.Element => {
  const services = [
    {
      title: "AI Recruitment Onshore",
      description:
        "Local talent. World-class quality. We connect you with Australia's top-tier AI professionals already embedded in the local tech landscape. Perfect for projects requiring timezone alignment, cultural fit, and immediate collaboration.",
      img: "/newbrain.svg",
    },
    {
      title: "Secure Offshore Talent",
      description:
        "Global reach. Zero compromise. Tap into our international network of rigorously vetted AI and software engineers. With secure office hubs and live-tested capabilities, you get trusted offshore talent without the typical risks.",
      img: "/newearth.svg",
    },
    {
      title: "Strategic Hiring Consulting",
      description:
        "Not sure where to start? Start with strategy. Our expert consultants help you map your AI hiring roadmap from role definition to team structure and growth planning. Build smarter, scale faster, and avoid costly hiring mistakes.",
      img: "/newcompass.svg",
    },
  ];

  const servicesDown = [
    {
      title: "Candidate Testing & Technical Vetting",
      description:
        "No guesswork. Just proof. Every candidate goes through live assessments, technical screenings, and developer-led interviews. We match you with people who can do the job, not just talk about it.",
      img: "/newtube.svg",
    },
    {
      title: "Custom AI Team Builds",
      description:
        "Your AI department, built from scratch. Need an entire team, not just one hire? We design, source, and assemble full AI teams tailored to your goals, tech stack, and budget.",
      img: "/newcustom.svg",
    },
  ];

  return (
    <section
      id="service"
      className="flex sora flex-col items-center gap-12 px-4 sm:px-8 md:px-16 lg:px-20 py-16 w-full bg-[#102129]"
      style={{ backgroundImage: 'url("/stars.svg")' }}
    >
      <div className="flex flex-col w-full max-w-[1440px] items-center gap-[12px] md:gap-[24px] relative">
        {/* Header */}
        <div className="flex flex-col items-center justify-center gap-5 text-center">
          <Badge className="h-10 px-6 py-1 bg-[#f3f3f3] rounded-[32px] border border-solid border-[#c7c7c7]">
            <span className="font-light text-[#10222a] text-[12px] sm:text-lg leading-[27px] sora">
              Services
            </span>
          </Badge>
          <h2 className="text-white font-semibold text-3xl sora text-[28px] md:text-[40px] leading-snug">
            Explore our range of hiring services
          </h2>
          <p className="text-white sora txt-color text-base text-[14px] font-regular md:text-lg leading-[18px] sm:leading-6 max-w-[723px]">
            Our services go beyond recruitment. From strategic hiring advice to
            fully vetted offshore teams, we cover every step of building
            high-performing AI capability.
          </p>
        </div>

        {/* Top Services Grid */}
        <div className="grid grid-cols21 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`w-full bg-[#0c1a20] bg-opacity-[0.5] rounded-[32px] border border-solid border-[#ffffff29] ${
                index === 2 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <CardContent className="flex flex-col items-start gap-[24px] md:gap-[40px] md:py-[32px] md:px-[28px] px-[16px] py-[20px]">
                <div className="flex w-[60px] items-center justify-center ">
                  <img
                    className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]"
                    alt="Service Icon"
                    src={service.img}
                  />
                </div>
                <div className="flex flex-col gap-3 w-full">
                  <h3 className="font-semibold text-white text-[16px] sm:text-xl md:text-2xl leading-[20px] md:leading-7">
                    {service.title}
                  </h3>
                  <p className="font-light txt-color sora text-[#ffffffcc] leading-4 md:leading-6  text-[12px] sm:text-[18px] ">
                    {service.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Services Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-3 w-full">
          {servicesDown.map((service, index) => (
            <Card
              key={index}
              className="w-full bg-[#0c1a20] bg-opacity-[0.5] rounded-[32px] border border-solid border-[#ffffff29]"
            >
              <CardContent className="flex flex-col items-start gap-[24px] md:gap-[40px] md:py-[32px] md:px-[28px] px-[16px] py-[20px]">
                <div className="flex w-[60px] items-center justify-center ">
                  <img
                    className="w-[40px] h-[40px] md:w-[60px] md:h-[60px]"
                    alt="Service Icon"
                    src={service.img}
                  />
                </div>
                <div className="flex flex-col gap-3 w-full">
                  <h3 className="font-semibold text-white text-[16px] sm:text-xl md:text-2xl leading-[20px] md:leading-7">
                    {service.title}
                  </h3>
                  <p className="font-light txt-color sora text-[#ffffffcc] leading-4 md:leading-6 text-[12px] sm:text-[18px]">
                    {service.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
