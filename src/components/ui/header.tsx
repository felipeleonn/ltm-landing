"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Link, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useLanguage } from "@/lib/context";
import { landingContent } from "@/content/landing";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();
  const content = landingContent[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Update HTML lang attribute when language changes
    document.documentElement.lang = language;
  }, [language]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-black/20 backdrop-blur-md" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
            <button onClick={() => scrollToSection("hero")}>
              <Image src="/logo-ltm.png" alt="LTM Software" width={36} height={36} />
            </button>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-white hover:text-gray-300 transition-colors font-medium"
            >
              {content.navigation.testimonials}
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-white hover:text-gray-300 transition-colors font-medium"
            >
              {content.navigation.services}
            </button>
            <button
              onClick={() => scrollToSection("why-choose-us")}
              className="text-white hover:text-gray-300 transition-colors font-medium"
            >
              {content.navigation.whyChooseUs}
            </button>

            <button
              onClick={() => scrollToSection("faq")}
              className="text-white hover:text-gray-300 transition-colors font-medium"
            >
              {content.navigation.faq}
            </button>
          </nav>
          
          {/* Language Toggle and CTA Button */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors font-medium px-3 py-2 rounded-lg hover:bg-white/10"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </button>

            {/* CTA Button - Secondary Design */}
            <Button 
              size="sm" 
              className="relative group bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-6 py-2 text-sm font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
              onClick={() => window.open('https://agenda.ltmsoftware.com/lgarcia/30min?_gl=1*dc84dk*_ga*MTc2NTc5MzU0OS4xNzUzNTAyNzg0*_ga_31S101TRM9*czE3NTQyNzU3ODUkbzYkZzAkdDE3NTQyNzU3OTAkajU1JGwwJGgw*_gcl_au*MTA1NDE2NDk5NS4xNzUzNTAyNzg0&date=2025-08-05&month=2025-08', '_blank')}
            >
              {/* Background overlay */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Button content */}
              <div className="relative z-10 flex items-center">
                <span className="mr-2">{content.navigation.cta}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </div>
              
              {/* Shine effect */}
              <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </Button>
            
            {/* Mobile menu button */}
            <button className="md:hidden text-white hover:text-gray-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
} 