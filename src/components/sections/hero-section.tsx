"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Mail, Smile, Globe, CheckCircle, Coffee } from "lucide-react";
import { Particles } from "@/components/ui/particles";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface HeroSectionProps {
  title: string;
  titleFirst: string;
  titleSecond: string;
  subtitle: string;
  cta: {
    primary: string;
    secondary: string;
  };
  trustedBy?: string[];
  stats: Array<{
    value: number;
    suffix: string;
    label: string;
  }>;
}

// Componente de contador animado
function AnimatedCounter({ value, suffix = "", duration = 2 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const startTime = Date.now();
      const endTime = startTime + (duration * 1000);
      
      const updateCount = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / (duration * 1000), 1);
        const currentCount = Math.floor(progress * value);
        
        setCount(currentCount);
        
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        }
      };
      
      requestAnimationFrame(updateCount);
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="text-3xl md:text-4xl font-bold text-white mb-2">
      {count}{suffix}
    </span>
  );
}

export function HeroSection({ title, titleFirst, titleSecond, subtitle, cta, trustedBy, stats }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between">
      {/* Particles */}
      <Particles />
      
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
      
      {/* Main Content - Top */}
      <div className="relative z-10 container mx-auto px-4 text-center flex-1 flex flex-col justify-center">
        {/* Main Title */}
        <motion.h1 
          className="text-7xl md:text-8xl font-bold text-white mb-8 leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.span 
            className="text-white"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {titleFirst}
          </motion.span>
          <br />
          <motion.span 
            className="text-purple-300"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {titleSecond}
          </motion.span>
          <br />
        </motion.h1>
        
        {/* CTA Button - Modern Design */}
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button 
            size="lg" 
            className="relative group bg-transparent border-2 border-purple-500/50 text-white hover:bg-purple-500/10 hover:border-purple-400 px-10 py-6 text-lg font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
            onClick={() => window.open('https://agenda.ltmsoftware.com/lgarcia/30min?_gl=1*dc84dk*_ga*MTc2NTc5MzU0OS4xNzUzNTAyNzg0*_ga_31S101TRM9*czE3NTQyNzU3ODUkbzYkZzAkdDE3NTQyNzU3OTAkajU1JGwwJGgw*_gcl_au*MTA1NDE2NDk5NS4xNzUzNTAyNzg0&date=2025-08-05&month=2025-08', '_blank')}
          >
            {/* Background overlay */}
            <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Button content */}
            <div className="relative z-10 flex items-center">
              <Mail className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform duration-300" />
              <span className="mr-3">{cta.secondary}</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-purple-400/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </Button>
        </motion.div>
      </div>
      
      {/* Stats Section - Bottom */}
      <motion.div 
        className="relative z-10 container mx-auto px-4 pb-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + (0.1 * index) }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-12 bg-purple-700/30 rounded-full flex items-center justify-center mb-4 border border-purple-500/30">
                {index === 0 && <Smile className="w-6 h-6 text-purple-300" />}
                {index === 1 && <Globe className="w-6 h-6 text-purple-300" />}
                {index === 2 && <CheckCircle className="w-6 h-6 text-purple-300" />}
                {index === 3 && <Coffee className="w-6 h-6 text-purple-300" />}
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} duration={2} />
              <div className="text-white text-sm md:text-base">{stat.label}</div>
              <div className="w-8 h-0.5 bg-purple-400 mt-2"></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}