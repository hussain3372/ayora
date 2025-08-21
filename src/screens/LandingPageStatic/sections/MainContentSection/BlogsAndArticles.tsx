import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Separator } from "../../../../components/ui/separator";
import { Button } from "../../../../components/ui/button";

export const BlogsAndArticles = (): JSX.Element => {
  const blogPosts = [
    {
      image: "/blog1.jpg",
      title: "The Real Cost of Hiring the Wrong AI Talent",
      description:
        " Hiring for AI isn't like hiring for any other role. When companies get it wrong, the consequences can go far beyond a bad culture fit or a few missed deadlines. In the world of AI, a poor hire can result in flawed models, wasted budgets, security risks, and months of lost momentum.",
    },
    {
      image: "/blog2.jpg",
      title: "Offshore AI Teams: Smart Strategy or Risky Shortcut?",
      description:
        "Offshore hiring is a hot topic. Some companies swear by it. Others think it’s a gamble. So which is it? The truth is, offshore AI teams can give you incredible access to global talent and cost savings. But only if it's done with the right strategy, systems, and support.",
    },
    {
      image: "/blog3.jpg",
      title: "Your First AI Hire: A Guide for Founders and CTOs",
      description:
        "So your company is ready to bring AI into the mix. Great. But where do you start? If you’re like most founders or tech leads, you’ve probably asked yourself: should I hire a machine learning engineer, a data scientist, or maybe an AI product manager? The answer depends entirely on your goals. And getting that first hire right makes all the difference.",
    },
  ];

  return (
    <section id="blog" className="w-full bg-[#102129] px-4 sm:px-8 md:px-12 lg:px-20 py-10 md:py-14 lg:py-20 sora">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-10 bg-cover bg-repeat" style = {{backgroundImage : "url(/stars.svg)"}}>
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 md:gap-5">
          <Badge className="h-9 md:h-10 px-4 md:px-6 py-1 bg-[#f3f3f3] rounded-[24px] md:rounded-[32px] border border-[#c7c7c7]" >
            <span className="text-[#10222a] text-[12px] sm:text-base md:text-lg font-light leading-[27px]">
              Blogs & Articles
            </span>
          </Badge>
          <h2 className="text-white font-semibold text-[28px] sm:text-2xl md:text-[40px] leading-8 md:leading-[44px]">
            Insights that drive smarter AI hiring
          </h2>
          <p className="text-white font-normal text-[14px] sm:text-base md:text-lg leading-6 max-w-3xl">
            Our blog helps business leaders, tech founders, and hiring managers make informed
            decisions about building high impact AI teams onshore or offshore.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="flex flex-col w-full items-end gap-6 md:gap-8">
          <Separator className="w-full h-px bg-white/20" />
          {blogPosts.map((post, index) => (
            <React.Fragment key={`blog-${index}`}>
              <div className="flex flex-col lg:flex-row items-start gap-6 md:gap-10 w-full">
                {/* Image */}
                <div className="w-full max-w-[768px] lg:max-w-[496px] h-[200px] md:h-[268px] rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={post.image}
                    alt="Blog post"
                    className="w-full h-full object-cover zoom-on-hover"
                  />
                </div>

                {/* Text Content */}
                <div className="flex flex-col gap-5 flex-1 min-w-0">
                  <h3 className="font-semibold text-white text-[24px] sm:text-xl md:text-[32px] leading-7 md:leading-10">
                    {post.title}
                  </h3>
                  <p className="text-[#ffffff99] text-[14px] sm:text-base md:text-lg leading-6">
                    {post.description}
                  </p>
                  <Button className="w-fit px-6 md:px-8 py-3 md:py-4 rounded-md bg-[linear-gradient(180deg,rgba(108,108,108,0.15)_0%,rgba(255,255,255,0)_100%),linear-gradient(0deg,rgba(45,88,107,1)_0%,rgba(45,88,107,1)_100%)] text-[16px] shadow-[0px_0px_0px_3px_#2d586b,0px_1px_2px_#2d586b80] text-white text-base md:text-lg">
                    Read More
                  </Button>
                </div>
              </div>
              {index < blogPosts.length - 1 && <Separator className="w-full h-px bg-white/20" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
