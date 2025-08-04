"use client";

import { Button } from "@/components/ui/button";
import { FeaturesSection } from "./features-section";
import { useLanguage } from "@/lib/context";
import { landingContent } from "@/content/landing";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ServicesSectionProps {
  title: string;
  subtitle: string;
  description: string;
  items: string[];
}

export function ServicesSection({ title, subtitle, description, items }: ServicesSectionProps) {
  const { language } = useLanguage();
  const content = landingContent[language];

  return (
    <section id="services" className="py-20 relative">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {title}
          </motion.h2>
          <motion.h3 
            className="text-2xl font-semibold text-purple-400 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {subtitle}
          </motion.h3>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {description}
          </motion.p>
        </motion.div>
            
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <FeaturesSection features={content.features} />
        </motion.div>
    
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <Button 
            size="lg" 
            className="relative group bg-transparent border-2 border-blue-500/50 text-white hover:bg-blue-500/10 hover:border-blue-400 px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
            onClick={() => window.open('https://agenda.ltmsoftware.com/lgarcia/30min?_gl=1*dc84dk*_ga*MTc2NTc5MzU0OS4xNzUzNTAyNzg0*_ga_31S101TRM9*czE3NTQyNzU3ODUkbzYkZzAkdDE3NTQyNzU3OTAkajU1JGwwJGgw*_gcl_au*MTA1NDE2NDk5NS4xNzUzNTAyNzg0&date=2025-08-05&month=2025-08', '_blank')}
          >
            {/* Background overlay */}
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Button content */}
            <div className="relative z-10 flex items-center">
              <span className="mr-3">
                {language === 'es' ? 'Agenda una Reunión Gratuita' : 'Schedule Free Meeting'}
              </span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-blue-400/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}