import { Card, CardContent } from "../components/ui/card";
import { Separator } from "../components/ui/separator";

const footerSections = [
  {
    title: "Quick Links",
    items: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Why Choose Us", href: "/why-choose" },
      { label: "Subscription", href: "/subscription" },
      { label: "Shop", href: "/store" },
    ],
  },
  {
    title: "Programs",
    items: [
      { label: "Baream Qabas", href: "/programs/baream" },
      { label: "Rowad Qabas", href: "/programs/rowad" },
      { label: "Future Programs", href: "/programs/future" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Contact Us", href: "/contact" },
      { label: "Help Guide", href: "/help" },
      { label: "FAQ's", href: "/faq" },
    ],
  },
  {
    title: "Get Contact",
    items: ["+216 45 234 789", "conatct.qabas@gmail.com", "Tunisia , bdshjvhk"],
  },
];

const socialIcons = [{ src: "/group-1.png", alt: "Social media links" }];

export const Footer = (): JSX.Element => {
  return (
    <footer className="mt-[80.4px] w-full bg-[#065567]">
      <div className="mx-auto flex w-full max-w-[1439px] flex-col px-6 pb-10 pt-[71px] sm:px-10 lg:px-[84px]">
        <div className="flex w-full flex-col gap-12 lg:flex-row lg:justify-between lg:gap-16">
          <section className="max-w-[306px]">
            <Card className="border-0 bg-transparent shadow-none">
              <CardContent className="space-y-[33px] p-0">
                <div className="flex h-[37px] w-48 items-center justify-center bg-white px-2.5 py-2.5">
                  <div className="[font-family:'Inter',Helvetica] text-center text-sm font-medium leading-[normal] tracking-[0] text-[#065567]">
                    Logo
                  </div>
                </div>
                <p className="[font-family:'Inter',Helvetica] text-sm font-normal leading-[normal] tracking-[0] text-sky-teal">
                  Qabas helps children abroad reconnect with Arabic and Quran
                  through fun, structured, and meaningful learning experiences.
                </p>
              </CardContent>
            </Card>
          </section>
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[90px]"
          >
            {footerSections.map((section) => (
              <section key={section.title} className="min-w-0">
                <Card className="border-0 bg-transparent shadow-none">
                  <CardContent className="p-0">
                    <h2 className="[font-family:'Inter',Helvetica] text-xl font-semibold leading-[normal] tracking-[0] text-primary-gold whitespace-nowrap">
                      {section.title}
                    </h2>
                    <ul className="mt-[21px] flex flex-col gap-5">
                      {section.items.map((item) => (
                        <li key={typeof item === 'string' ? item : item.label}>
                          {typeof item === 'string' ? (
                            <span className="[font-family:'Inter',Helvetica] text-sm font-normal leading-[normal] tracking-[0] text-sky-teal">
                              {item}
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                if (item.href === "/contact") {
                                  (window as any).navigate?.("contact");
                                } else if (item.href === "/about") {
                                  (window as any).navigate?.("about");
                                } else if (item.href === "/") {
                                  (window as any).navigate?.("landing");
                                } else {
                                  window.location.href = item.href;
                                }
                              }}
                              className="[font-family:'Inter',Helvetica] h-auto p-0 text-left text-sm font-normal leading-[normal] tracking-[0] text-sky-teal transition-opacity hover:opacity-80 focus:outline-none focus:ring-0"
                            >
                              {item.label}
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>
            ))}
          </nav>
        </div>
        <div className="mt-6">
          {socialIcons.map((icon) => (
            <img
              key={icon.src}
              className="h-6 w-[104px]"
              alt={icon.alt}
              src={icon.src}
            />
          ))}
        </div>
        <Separator className="mt-[118px] h-px w-full bg-sky-teal/50" />
        <div className="mt-5 text-center [font-family:'Inter',Helvetica] text-sm font-normal leading-[normal] tracking-[0] text-sky-teal">
          © 2026 Qabas, All rights reserved | Privacy Policy | Terms of Service
        </div>
      </div>
    </footer>
  );
};
