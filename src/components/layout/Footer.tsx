import { useState } from "react";
import { Button } from "../ui/button";
import { ContactUs } from "../../screens/LandingPageStatic/sections/MainContentSection/ContactUs";

interface MenuItem {
  name: string;
  path: string;
}

export const Header = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems: MenuItem[] = [
    { name: "Home", path: "home",},
    { name: "About Us", path: "about", },
    { name: "Service", path: "service" },
    { name: "Blog", path: "blog" },
    { name: "Contact", path: "contact" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <footer className="flex items-center justify-between w-full max-w-[1500px] px-[50px] py-6 absolute top-0 left-1/2 -translate-x-1/2 rounded-[20px] shadow-[0px_4px_12px_#2d586b1f] z-50">
      <a href="#home">
        <img
          className="w-auto h-8 md:w-[156px] md:h-11 cursor-pointer"
          alt="Logo"
          src="/newlogo.png"
        />
      </a>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-2 rounded-[75px]">
        {menuItems.map((item, index) => (
          <a
            key={`menu-item-${index}`}
            href={`#${item.path}`}
            className="flex w-auto min-w-[70px] items-center justify-center rounded-[55px] px-3 py-1 cursor-pointer transition-all duration-200 hover:bg-white/10"
          >
            <div className="w-fit mt-[-1.00px] bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,rgba(153,153,153,0.6)_100%)] font-normal [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Sora',Helvetica] text-transparent text-base tracking-[0] leading-5 whitespace-nowrap">
              {item.name}
            </div>
          </a>
        ))}
      </div>

      {/* Mobile Burger Icon + Button */}
      <div className="flex items-center">
        <button
          onClick={toggleMobileMenu}
          className="mr-4 p-2 focus:outline-none lg:hidden"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <Button className="px-4 md:px-8 py-2 md:py-4 rounded-md overflow-hidden border-[none] shadow-[0px_0px_0px_3px_#2d586b,0px_1px_2px_#2d586b80] bg-[linear-gradient(180deg,rgba(108,108,108,0.15)_0%,rgba(255,255,255,0)_100%),linear-gradient(0deg,rgba(45,88,107,1)_0%,rgba(45,88,107,1)_100%)] h-auto transition-all duration-200 hover:shadow-[0px_0px_0px_3px_#2d586b,0px_2px_4px_#2d586b80]">
          <span className="[text-shadow:0px_0px_0.5px_#ffffff] [font-family:'Sora',Helvetica] font-normal text-white text-lg text-center tracking-[0] leading-5 whitespace-nowrap">
            Get In Touch
          </span>
        </Button>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-[90px] left-0 w-full bg-[#2d586b] rounded-b-[20px] shadow-[0px_4px_12px_#2d586b1f] py-4">
          <div className="flex flex-col items-center gap-2">
            {menuItems.map((item, index) => (
              <a
                key={`mobile-menu-item-${index}`}
                href={`#${item.path}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex w-full items-center justify-center px-3 py-2 cursor-pointer transition-all duration-200 hover:bg-white/10"
              >
                <div className="w-fit mt-[-1.00px] bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,rgba(153,153,153,0.6)_100%)] font-normal [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Sora',Helvetica] text-transparent text-base tracking-[0] leading-5 whitespace-nowrap">
                  {item.name}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </footer>
  );
};

export const Footer = (): JSX.Element => {
  const footerLinks = {
    company: ["Home", "About Us", "Service", "Blog", "Contact Us"],
    utility: ["Style Guide", "Changelog", "Licenses", "404"],
  };

  return (
    <footer className="w-full sora bg-cover bg-center bg-no-repeat bg-[#091317] pt-28">
      <ContactUs/>
      <div className="px-4 pt-16 md:px-10 ">
        <div className="mx-auto bg-black bg-opacity-90 rounded-[32px] px-6 md:px-56 pt-6 md:pt-28">
          <div className="flex flex-wrap xl:flex-nowrap max-w-[1500px] mx-auto justify-between gap-y-10 gap-x-36">
            <div className="w-full sm:w-1/2 lg:w-1/4 flex flex-col items-start gap-6 px-2">
              <img
                className="w-[140px] sm:w-[180px] md:w-[200px] h-auto"
                alt="Logo"
                src="/newlogo.png"
              />
              <div className="flex items-center gap-4 pt-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61576512702868"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex cursor-pointer w-12 h-12 items-center justify-center bg-[#141414] rounded border border-[#ffffff66]"
                >
                  <img
                    className="w-[15px] h-[15px]"
                    alt="facebook icon"
                    src="/facebook.svg"
                  />
                </a>
                <a
                  href="https://www.linkedin.com/company/ayora-talent/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex cursor-pointer w-12 h-12 items-center justify-center bg-[#141414] rounded border border-[#ffffff66]"
                >
                  <img
                    className="w-[15px] h-[15px]"
                    alt="linkedin icon"
                    src="/linkedin.svg"
                  />
                </a>
              </div>
            </div>
                  <div className="flex flex-col lg:flex-row gap-24">
            <div className="w-full sm:w-1/2 lg:w-1/4 flex flex-col items-start gap-10 px-2">
              <h3 className="font-semibold text-white text-xl">Company</h3>
              <div className="flex flex-col gap-3">
                {footerLinks.company.map((link, index) => (
                  <a
                    key={`company-${index}`}
                    href={`#${link.toLowerCase()}`}
                    className={`cursor-pointer ${
                      index === 0
                        ? "font-semibold text-[#307fa3]"
                        : "font-normal text-[#999999]"
                    } text-sm whitespace-nowrap hover:text-[#307fa3]`}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/*
            <div className="w-full sm:w-1/2 lg:w-1/4 flex flex-col items-start gap-10 px-2">
              <h3 className="font-semibold text-white text-xl">Utility</h3>
              <div className="flex flex-col gap-3">
                {footerLinks.utility.map((link, index) => (
                  <span
                    key={`utility-${index}`}
                    className="font-normal text-[#999999] text-sm whitespace-nowrap"
                  >
                    {link}
                  </span>
                ))}
              </div>
            </div>
*/}
            <div className="w-full max-w-[226px] flex flex-col items-start gap-10 tracking-[-1px]  px-2">
              <h3 className="font-semibold text-white text-xl">Contacts</h3>
              <p className="text-sm text-[#999999]">
              Level 22, 180 George Street
              Sydney, New South Wales 2000
                {/* Valentin, Street Road 24,
                New York, USA - 67452 */}
              </p>
              <div className="flex flex-col gap-1">
                <a href="tel:+ (123) 1800-234-5678" className="text-sm text-[#999999] hover:text-[#2779a3] whitespace-nowrap">
                +61 2 8000 1694
                </a>
                <a target="_blank" href="mailto:ayora@gmail"  className="text-sm text-[#999999] hover:text-[#2779a3] cursor-pointer whitespace-nowrap">
                talent@ayora.agency
                </a>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center max-w-[1500px] mx-auto sm:justify-start items-end mt-10">
            <div className="relative flex md:w-[274px] h-[65px] items-center justify-center bg-[#091317] p-6 rounded-t-[26.21px] text-white text-sm text-center">
              All rights reserved. Ayora
              <div className="hidden md:block absolute w-[29px] h-[29px] top-9 left-[-29px] bg-black rounded-br-[43.2px]" />
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};
