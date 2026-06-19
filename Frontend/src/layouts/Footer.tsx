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
    items: ["+216 45 234 789", "conatct.qabas@gmail.com", "Tunisia , Tunis"],
  },
];

/* ── Inline outline SVG icons (brand icons removed from lucide) ── */
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);


const socialLinks = [
  { Icon: FacebookIcon,  href: "https://facebook.com",  label: "Facebook"  },
  { Icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
  { Icon: TwitterIcon,   href: "https://twitter.com",   label: "Twitter"   },
];

export const Footer = (): JSX.Element => {
  return (
    <footer className="mt-[80.4px] w-full bg-[#065567]">
      <div className="mx-auto flex w-full max-w-[1439px] flex-col px-6 pb-10 pt-[71px] sm:px-10 lg:px-[84px]">
        <div className="flex w-full flex-col gap-12 lg:flex-row lg:justify-between lg:gap-16">

          {/* Logo + description + socials */}
          <section className="max-w-[306px] flex-shrink-0">
            <Card className="border-0 bg-transparent shadow-none">
              <CardContent className="space-y-6 p-0">
                <img
                  src="/images/logo_blanc_Qabas.svg"
                  alt="Qabas"
                  className="h-20 w-auto object-contain -ml-6"
                />
                <p className="text-sm font-normal leading-relaxed tracking-[0] text-sky-teal [font-family:'Inter',Helvetica]">
                  Qabas helps children abroad reconnect with Arabic and Quran
                  through fun, structured, and meaningful learning experiences.
                </p>

                {/* Social icons — rounded squares with subtle white bg */}
                <div className="flex items-center gap-2.5">
                  {socialLinks.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-all hover:bg-[#efc358] hover:text-white"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Nav columns */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[90px]"
          >
            {footerSections.map((section) => (
              <section key={section.title} className="min-w-0">
                <Card className="border-0 bg-transparent shadow-none">
                  <CardContent className="p-0">
                    <h2 className="text-xl font-semibold leading-[normal] tracking-[0] text-primary-gold whitespace-nowrap [font-family:'Inter',Helvetica]">
                      {section.title}
                    </h2>
                    <ul className="mt-[21px] flex flex-col gap-5">
                      {section.items.map((item) => (
                        <li key={typeof item === "string" ? item : item.label}>
                          {typeof item === "string" ? (
                            <span className="text-sm font-normal leading-[normal] tracking-[0] text-sky-teal [font-family:'Inter',Helvetica]">
                              {item}
                            </span>
                          ) : (
                            <a
                              href={item.href}
                              className="text-sm font-normal leading-[normal] tracking-[0] text-sky-teal transition-opacity hover:opacity-80 [font-family:'Inter',Helvetica]"
                            >
                              {item.label}
                            </a>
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

        <Separator className="mt-16 h-px w-full bg-sky-teal/30" />
        <div className="mt-5 text-center text-sm font-normal leading-[normal] tracking-[0] text-sky-teal [font-family:'Inter',Helvetica]">
          © 2026 Qabas, All rights reserved | Privacy Policy | Terms of Service
        </div>
      </div>
    </footer>
  );
};
