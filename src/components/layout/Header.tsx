import { useState } from "react";

interface MenuItem {
  name: string;
  path: string;
}

export const Header = (): JSX.Element => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems: MenuItem[] = [
    { name: "Home", path: "home" },
    { name: "About", path: "about us" },
    { name: "Service", path: "service" },
    { name: "Blog", path: "blog" },
    { name: "Contact", path: "contact us" },
  ];

  return (
    <nav className="flex items-center sora justify-between w-full max-w-[1500px] px-2 sm:px-[50px] py-6 absolute top-0 left-1/2 -translate-x-1/2  z-50">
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
            <div
              className={`w-fit mt-[-1.00px]  ${
                item.name === "Home"
                  ? "bg-[linear-gradient(90deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] font-semibold"
                  : "bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,rgba(153,153,153,0.6)_100%)] font-normal"
              } [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] text-transparent text-base tracking-[0] leading-5 whitespace-nowrap`}
            >
              {item.name}
            </div>
          </a>
        ))}
      </div>

      {/* Mobile Burger + CTA */}
      <div className="flex items-center">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="mr-4 focus:outline-none lg:hidden"
        >
          <img src="/burgersvg.svg" alt="Menu" />
        </button>
        <a
          href="tel:+61280001694"
          className="flex items-center justify-center gap-2 px-6 py-4 rounded-[6px] border"
          style={{
            border: "1px solid rgba(255,255,255,0.32)",
            background: "linear-gradient(180deg, rgba(108, 108, 108, 0.15) 0%, rgba(255, 255, 255, 0.00) 100%), #2D586B",
            boxShadow: "0px 1px 2px 0px rgba(45, 88, 107, 0.50), 0px 0px 0px 3px #2D586B"
          }}
        >
          <img src="/phone.svg" alt="Phone" className="w-5 h-5" />
          <span className="hidden sm:inline [text-shadow:0px_0px_0.5px_#ffffff] font-normal text-white text-lg text-center tracking-[0] leading-5 whitespace-nowrap">
            Call +61 2 8000 1694
          </span>
        </a>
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
                <div
                  className={`w-fit mt-[-1.00px] ${
                    item.name === "Home"
                      ? "bg-[linear-gradient(90deg,rgba(255,255,255,1)_0%,rgba(153,153,153,1)_100%)] font-semibold"
                      : "bg-[linear-gradient(180deg,rgba(255,255,255,0.6)_0%,rgba(153,153,153,0.6)_100%)] font-normal"
                  } [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] text-transparent text-base tracking-[0] leading-5 whitespace-nowrap`}
                >
                  {item.name}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
