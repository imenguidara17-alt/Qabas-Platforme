import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../../../../components/ui/navigation-menu";

const navItems = [
  { label: "Home", href: "#", hasDropdown: false },
  { label: "About", href: "#", hasDropdown: true },
  { label: "Programs", href: "#", hasDropdown: false },
  { label: "Subscription", href: "#", hasDropdown: false },
  { label: "Store", href: "#", hasDropdown: false },
  { label: "Blogs", href: "#", hasDropdown: false },
];

export const SiteHeaderSection = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <header className="relative w-full bg-transparent">
      <div className="mx-auto flex min-h-[78px] w-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-8 md:px-12 lg:px-[164px]">
        <a href="#" className="shrink-0" aria-label="Bubs home">
          <img
            className="h-[59px] w-28 object-contain"
            alt="Calque"
            src="/calque-1.svg"
          />
        </a>
        <NavigationMenu className="hidden max-w-none flex-1 justify-center md:flex">
          <NavigationMenuList className="flex flex-wrap items-center justify-center gap-3 lg:gap-8">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink
                  href={item.href}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md px-2.5 py-2.5 font-nav text-[length:var(--nav-font-size)] font-[number:var(--nav-font-weight)] leading-[var(--nav-line-height)] tracking-[var(--nav-letter-spacing)] text-[#065567] [font-style:var(--nav-font-style)] hover:bg-transparent hover:text-[#065567]/80 focus:bg-transparent focus:text-[#065567]/80"
                >
                  <span className="text-center">{item.label}</span>
                  {item.hasDropdown ? (
                    <ChevronDownIcon className="h-3 w-3" aria-hidden="true" />
                  ) : null}
                </NavigationMenuLink>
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
