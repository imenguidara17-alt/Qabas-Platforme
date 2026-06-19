"use client";

import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ArrowRightIcon, ChevronDownIcon, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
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
  const location = useLocation();
  const { isAuthenticated, getDashboardRoute } = useAuth();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isItemActive = (item: typeof navItems[0]) => {
    if (item.hasDropdown && item.dropdownItems) {
      return item.dropdownItems.some(sub => location.pathname === sub.href);
    }
    return location.pathname === item.href;
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-4 sm:px-8 md:px-12 transition-all duration-300 pt-3">
      <motion.header 
        initial={{ y: 0 }}
        animate={{ 
          backgroundColor: isScrolled ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)",
          borderRadius: isScrolled ? "9999px" : "0px",
          boxShadow: isScrolled ? "0 4px 18px -4px rgba(6, 85, 103, 0.12)" : "0 0px 0px rgba(0,0,0,0)",
          paddingLeft: isScrolled ? "24px" : "0px",
          paddingRight: isScrolled ? "24px" : "0px",
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="mx-auto w-full max-w-[1440px] font-['Nunito'] overflow-visible"
      >
        <div className="flex min-h-[78px] items-center justify-between gap-4">
          
          {/* LOGO */}
          <button
            onClick={() => { navigate("/"); setIsMobileMenuOpen(false); }}
            className="shrink-0 z-50"
            aria-label="Bubs home"
          >
            <img
              className="h-[60px] w-auto object-contain"
              alt="Qabas"
              src="/images/logo_multicolore.svg"
            />
          </button>

          {/* NAVIGATION DESKTOP */}
          <NavigationMenu className="hidden max-w-none flex-1 justify-center md:flex">
            <NavigationMenuList className="flex items-center justify-center gap-1 lg:gap-4">
              {navItems.map((item) => {
                const active = isItemActive(item);
                return (
                  <NavigationMenuItem key={item.label}>
                    {item.hasDropdown ? (
                      <div className="relative" ref={item.label === "About" ? dropdownRef : undefined}>
                        <button
                          onClick={() =>
                            setOpenDropdown(
                              openDropdown === item.label ? null : item.label
                            )
                          }
                          className="relative inline-flex h-11 items-center justify-center gap-1.5 rounded-md px-3 py-2 font-['Nunito'] text-[16px] font-[700] text-[#065567] hover:text-[#065567]/80 transition-colors"
                          aria-expanded={openDropdown === item.label}
                          aria-haspopup="true"
                        >
                          <span>{item.label}</span>
                          <ChevronDownIcon
                            className={`h-3 w-3 transition-transform duration-200 ${
                              openDropdown === item.label ? "rotate-180" : ""
                            }`}
                          />
                          {/* Ligne animée sous le titre "About" si actif */}
                          {active && (
                            <motion.div 
                              layoutId="activeUnderline"
                              className="absolute bottom-1 left-3 right-3 h-[3px] bg-[#10878B] rounded-full"
                            />
                          )}
                        </button>

                        {/* Dropdown Menu Desktop */}
                        <AnimatePresence>
                          {openDropdown === item.label && item.dropdownItems && (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100/50 py-2 z-50"
                            >
                              {item.dropdownItems.map((dropdownItem) => (
                                <button
                                  key={dropdownItem.label}
                                  onClick={() => {
                                    navigate(dropdownItem.href);
                                    setOpenDropdown(null);
                                  }}
                                  className={`block w-full text-left px-5 py-2.5 font-['Nunito'] text-[15px] transition-colors text-[#065567] hover:bg-[#CFE7E8]/30 ${
                                    location.pathname === dropdownItem.href ? "font-[800] bg-[#CFE7E8]/40" : "font-[600]"
                                  }`}
                                >
                                  {dropdownItem.label}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <NavigationMenuLink
                        asChild
                        active={active}
                        className="relative inline-flex h-11 items-center justify-center rounded-md px-3 py-2 font-['Nunito'] text-[16px] font-[700] text-[#065567] hover:text-[#065567]/80 transition-colors cursor-pointer bg-transparent data-[active]:bg-transparent"
                      >
                        <button onClick={() => navigate(item.href)}>
                          <span>{item.label}</span>
                          {/* Ligne animée sous les titres simples si actif */}
                          {active && (
                            <motion.div 
                              layoutId="activeUnderline"
                              className="absolute bottom-1 left-3 right-3 h-[3px] bg-[#10878B] rounded-full"
                            />
                          )}
                        </button>
                      </NavigationMenuLink>
                    )}
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          {/* ACCÈS / ACTION PRINCIPALE DESKTOP */}
          <div className="hidden md:flex items-center">
            <Button
              type="button"
              onClick={() => {
                const dest = isAuthenticated ? getDashboardRoute() : "/signin";
                navigate(dest);
              }}
              style={{ backgroundColor: "#EFC358" }}
              className="h-11 rounded-full px-7 font-['Nunito'] text-[16px] font-[800] text-white shadow-none border-none transition-transform active:scale-95 flex items-center gap-2"
            >
              <span>Login</span>
              <ArrowRightIcon className="h-4 w-4 stroke-[2.5]" />
            </Button>
          </div>

          {/* BURGER ICON (MOBILE & TABLET) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex md:hidden p-2 text-[#065567] hover:bg-[#065567]/5 rounded-lg transition-colors z-50"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* RIDEAU DE NAVIGATION MOBILE */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-0 left-0 w-full bg-white pt-24 pb-8 px-6 shadow-xl flex flex-col md:hidden rounded-[24px] border border-gray-100 z-40 overflow-hidden"
            >
              <nav className="flex flex-col gap-2 mb-6">
                {navItems.map((item) => {
                  const active = isItemActive(item);
                  return (
                    <div key={item.label} className="w-full">
                      {item.hasDropdown ? (
                        <div className="flex flex-col">
                          <div 
                            className={`flex items-center justify-between py-3 px-4 rounded-xl text-[18px] font-[800] text-[#065567] ${active ? "bg-[#CFE7E8]/40" : ""}`}
                            onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                          >
                            <span>{item.label}</span>
                            <ChevronDownIcon className={`h-4 w-4 transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} />
                          </div>
                          
                          {openDropdown === item.label && item.dropdownItems && (
                            <div className="flex flex-col pl-6 mt-1 border-l-2 border-[#065567]/20 gap-1">
                              {item.dropdownItems.map((sub) => (
                                <button
                                  key={sub.label}
                                  onClick={() => {
                                    navigate(sub.href);
                                    setIsMobileMenuOpen(false);
                                  }}
                                  className={`w-full text-left py-2.5 px-4 rounded-lg text-[16px] font-[600] text-[#065567]/90 ${location.pathname === sub.href ? "bg-[#CFE7E8]/30 font-[800]" : ""}`}
                                >
                                  {sub.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            navigate(item.href);
                            setIsMobileMenuOpen(false);
                          }}
                          className={`w-full text-left py-3 px-4 rounded-xl text-[18px] font-[800] text-[#065567] flex items-center justify-between ${
                            active ? "bg-[#CFE7E8]/40" : "hover:bg-gray-50"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active && <span className="h-2 w-2 rounded-full bg-[#10878B]" />}
                        </button>
                      )}
                    </div>
                  );
                })}
              </nav>

              <Button
                type="button"
                onClick={() => {
                  const dest = isAuthenticated ? getDashboardRoute() : "/signin";
                  setIsMobileMenuOpen(false);
                  navigate(dest);
                }}
                style={{ backgroundColor: "#EFC358" }}
                className="w-full h-12 rounded-full font-['Nunito'] text-[17px] font-[800] text-white shadow-none border-none transition-transform active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Login</span>
                <ArrowRightIcon className="h-5 w-5 stroke-[2.5]" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </div>
  );
};