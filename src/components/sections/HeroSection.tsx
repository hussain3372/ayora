export const HeroSection = (): JSX.Element => {
  return (
    <section id="home" className=" bg-[#102129]  herobgcover flex items-center xl:pl-12 max-w-[1500px] mx-auto pt-[80px] md:pt-[40px] ">
      <div className="flex flex-col xl:flex-row pt-16 gap-8 sm:gap-0 xl:items-center xl:justify-between mx-auto">
        {/* Left Content */}
        <div className="flex flex-col items-center xl:items-start gap-6 md:gap-12 w-full xl:w-[40%] text-center xl:mt-[-210px] xl:text-left">

          <h1 className="text-white sora font-[100]  text-[32px] sm:text-[60px] leading-tight xl:leading-[72px] tracking-[-1.5px] xl:tracking-[-4.24px] xl:w-[1400px] sm:max-w-full ">
            Most recruiters don't speak AI. <span style={{ fontWeight: 700 }}>We do.</span>
          </h1>

          <p className="text-white txt-color text-[14px]  sm:text-xl font-[300] txr-color leading-6 sora xl:w-[650px] ">
            Ayora helps Australian companies hire verified AI and software talent onshore and offshore without the guesswork. We rigorously test, vet, and place talent that delivers.
          </p>

          <a href="https://cal.com/ayora/discovery-call-with-ayora" className="px-8 py-4  rounded-lg border-none shadow-[0px_0px_0px_3px_#2d586b,0px_1px_2px_#2d586b80] bg-[white] cursor-pointer h-auto" target="_blank" rel="noopener noreferrer">
            <span className="text-[#2D586B] sora font-normal text-[16px] sm:text-lg leading-5 whitespace-nowrap [text-shadow:0px_0px_0.5px_#ffffff]">
              Book A Free Discovery Call
            </span>
          </a>
        </div>

        {/* Right Image */}
        {/* <img src="/globe-mobile.svg" alt="Globe" className="block sm:hidden"/> */}
        <img src="/globe-mobile.png" alt="Globe" className="block sm:hidden"/>
        <img src="/heroimg-updated.png" alt="Globe" className="hidden sm:block w-[70%] h-[70%]"/>
        {/* <img src="/heroimg-updated.svg" alt="Globe" className="hidden sm:block"/> */}
      </div>
    </section>
  );
};