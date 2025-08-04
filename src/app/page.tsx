"use client";

import { Header } from "@/components/ui/header";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FAQSection } from "@/components/sections/faq-section";
import { FooterSection } from "@/components/sections/footer-section";
import { landingContent } from "@/content/landing";
import { useLanguage } from "@/lib/context";

export default function HomePage() {
  const { language } = useLanguage();
  const content = landingContent[language];

  return (
    <>
      <Header />
      <main className="min-h-screen" style={{ backgroundColor: '#0B0B10' }}>
        {/* Hero Section */}
        <HeroSection
          title={content.hero.title}
          titleFirst={content.hero.titleFirst}
          titleSecond={content.hero.titleSecond}
          subtitle={content.hero.subtitle}
          cta={content.hero.cta}
          trustedBy={content.hero.trustedBy}
          stats={content.hero.stats}
        />
        
        {/* Testimonials Section */}
        <TestimonialsSection 
          title={content.testimonials.title}
          subtitle={content.testimonials.subtitle}
          testimonials={content.testimonials.items}
        />

        {/* Services Section */}
        <ServicesSection
          title={content.services.title}
          subtitle={content.services.subtitle}
          description={content.services.description}
          items={content.services.items}
        />

        {/* Why Choose Us Section */}
        <WhyChooseUsSection
          title={content.whyChooseUs.title}
          subtitle={content.whyChooseUs.subtitle}
          description={content.whyChooseUs.description}
          points={content.whyChooseUs.points}
          highlights={content.highlights}
        />

        {/* FAQ Section */}
        <FAQSection
          title={content.faq.title}
          items={content.faq.items}
        />
      </main>

      {/* Footer Section */}
      <FooterSection
        company={content.footer.company}
        contact={content.footer.contact}
      />
    </>
  );
}