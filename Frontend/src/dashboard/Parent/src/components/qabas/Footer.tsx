import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#065567] text-white mt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 items-start">

          {/* Logo + Description */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 bg-white/95 rounded-xl px-3 py-2">
              <div className="w-7 h-7 rounded-lg bg-primary grid place-items-center text-white font-extrabold text-sm">
                ق
              </div>
              <span className="font-extrabold text-primary-dark">
                Qabas
              </span>
            </div>

            <p className="text-white/70 text-sm leading-relaxed">
              Qabas helps children connect with Arabic and Quran through fun,
              structured, and meaningful learning experiences.
            </p>

            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href="#"
                className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="#"
                className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-extrabold text-golden mb-5 text-sm uppercase tracking-wide">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {[
                "Home",
                "About Us",
                "Why Choose Us",
                "Subscription",
                "Shop",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-white/75 hover:text-white text-sm"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-extrabold text-golden mb-5 text-sm uppercase tracking-wide">
              Programs
            </h4>

            <ul className="space-y-3">
              {[
                "Bareem Qabas",
                "Rowad Qabas",
                "Hufaz Qabas",
                "Future Programs",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-white/75 hover:text-white text-sm"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-extrabold text-golden mb-5 text-sm uppercase tracking-wide">
              Support
            </h4>

            <ul className="space-y-3">
              {["Contact Us", "Help Center", "FAQs"].map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-white/75 hover:text-white text-sm"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-extrabold text-golden mb-5 text-sm uppercase tracking-wide">
              Get Contact
            </h4>

            <ul className="space-y-3 text-sm text-white/75">
              <li>+216 22 567 789</li>
              <li>qabascontact@gmail.com</li>
              <li>Tunis, Ariana</li>
            </ul>
          </div>
        </div>

{/* Bottom */}
<div className="mt-12 pt-6 border-t border-white/20">
  <div className="flex flex-wrap justify-center items-center gap-2 text-sm text-white/75">
    <span>© 2026 Qabas, All rights reserved</span>

    <span className="text-white/40">|</span>

    <Link
      to="/"
      className="hover:text-white transition-colors"
    >
      Privacy Policy
    </Link>

    <span className="text-white/40">|</span>

    <Link
      to="/"
      className="hover:text-white transition-colors"
    >
      Terms of Service
    </Link>
  </div>
</div>
      </div>
    </footer>
  );
}   