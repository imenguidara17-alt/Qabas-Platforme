import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "../components/ui/navigation-menu";

const navItems = [
  { label: "Home", href: "/", hasDropdown: false },
  { label: "About", href: "#", hasDropdown: true, dropdownItems: [
    { label: "About Us", href: "/about" },
    { label: "Why Choose Us", href: "/why-choose-us" },
    { label: "Contact Us", href: "/contact" },
  ]},
  { label: "Programs", href: "/programs", hasDropdown: false },
  { label: "Subscription", href: "/subscription", hasDropdown: false },
  { label: "Store", href: "/store", hasDropdown: false },
  { label: "Blogs", href: "/blogs", hasDropdown: false },
];

export const Header = (): JSX.Element => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="relative w-full bg-transparent">
      <div className="mx-auto flex min-h-[78px] w-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8 md:px-12 lg:px-[164px]">
        <button
          onClick={() => navigate("/")}
          className="shrink-0"
          aria-label="Bubs home"
        >
          <img
            className="h-[59px] w-28 object-contain"
            alt="Calque"
            src="/calque-1.svg"
          />
        </button>
        <NavigationMenu className="hidden max-w-none flex-1 justify-center md:flex">
          <NavigationMenuList className="flex flex-wrap items-center justify-center gap-3 lg:gap-8">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.label}>
                {item.hasDropdown ? (
                  <div className="relative" ref={item.label === "About" ? dropdownRef : undefined}>
                    <button
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === item.label ? null : item.label
                        )
                      }
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md px-2.5 py-2.5 font-nav text-[length:var(--nav-font-size)] font-[number:var(--nav-font-weight)] leading-[var(--nav-line-height)] tracking-[var(--nav-letter-spacing)] text-[#065567] [font-style:var(--nav-font-style)] hover:bg-transparent hover:text-[#065567]/80 focus:bg-transparent focus:text-[#065567]/80 transition-colors"
                      aria-expanded={openDropdown === item.label}
                      aria-haspopup="true"
                    >
                      <span className="text-center">{item.label}</span>
                      <ChevronDownIcon
                        className={`h-3 w-3 transition-transform ${
                          openDropdown === item.label ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {openDropdown === item.label && item.dropdownItems && (
                      <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                        {item.dropdownItems.map((dropdownItem) => (
                          <button
                            key={dropdownItem.label}
                            onClick={() => {
                              navigate(dropdownItem.href);
                              setOpenDropdown(null);
                            }}
                            className="block w-full text-left px-4 py-2.5 font-nav text-[length:var(--nav-font-size)] font-[number:var(--nav-font-weight)] leading-[var(--nav-line-height)] tracking-[var(--nav-letter-spacing)] text-[#065567] [font-style:var(--nav-font-style)] hover:bg-gray-50 transition-colors first:rounded-t-md last:rounded-b-md"
                          >
                            {dropdownItem.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => navigate(item.href)}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md px-2.5 py-2.5 font-nav text-[length:var(--nav-font-size)] font-[number:var(--nav-font-weight)] leading-[var(--nav-line-height)] tracking-[var(--nav-letter-spacing)] text-[#065567] [font-style:var(--nav-font-style)] hover:bg-transparent hover:text-[#065567]/80 focus:bg-transparent focus:text-[#065567]/80 transition-colors"
                  >
                    <span className="text-center">{item.label}</span>
                  </button>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <Button
          type="button"
          onClick={() => navigate("/signin")}
          className="h-auto rounded-full bg-primary-gold px-[30px] py-[14px] font-['Nunito',Helvetica] text-[17px] font-extrabold leading-[20.4px] text-white hover:bg-primary-gold/90"
        >
          <span className="whitespace-nowrap">Login</span>
          <ArrowRightIcon className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
};
