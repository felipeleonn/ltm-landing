"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { useLanguage } from "@/lib/context";
import Image from "next/image";

interface FooterSectionProps {
  company: {
    name: string;
    description: string;
  };
  contact: {
    email: string;
    linkedin: string;
  };
}

export function FooterSection({ company, contact }: FooterSectionProps) {
  const { language } = useLanguage();
  
  return (
    <section className="relative py-20">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-start gap-12"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* Company Info - Left */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Image src="/logo-ltm.png" alt="LTM Software" width={100} height={100} />
              <h3 className="text-3xl font-bold text-white my-4">{company.name}</h3>
            </motion.div>
            
            <motion.p 
              className="text-gray-300 text-lg leading-relaxed max-w-md mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              {company.description}
            </motion.p>
            
          </motion.div>
          
          {/* Contact Info - Right */}
          <motion.div 
            className="flex-1 md:ml-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.h4 
              className="text-2xl font-semibold mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              {language === 'es' ? 'Contacto' : 'Contact'}
            </motion.h4>
            
            <div className="space-y-6">
              {/* Email */}
              <motion.a 
                href={`mailto:${contact.email}`}
                className="flex items-center text-gray-300 hover:text-purple-300 transition-all duration-300 group p-4 bg-white/5 rounded-xl border border-white/10 hover:border-purple-500/30 hover:bg-white/10"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-purple-500/30 transition-colors">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <div className="font-medium group-hover:underline">{contact.email}</div>
                  <div className="text-sm text-gray-500">
                    {language === 'es' ? 'Envíanos un email' : 'Send us an email'}
                  </div>
                </div>
              </motion.a>
              
              {/* LinkedIn */}
              <motion.a 
                href={contact.linkedin}
                className="flex items-center text-gray-300 hover:text-blue-300 transition-all duration-300 group p-4 bg-white/5 rounded-xl border border-white/10 hover:border-blue-500/30 hover:bg-white/10"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-500/30 transition-colors">
                  <Linkedin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="font-medium group-hover:underline">LinkedIn</div>
                  <div className="text-sm text-gray-500">
                    {language === 'es' ? 'Conecta con nosotros' : 'Connect with us'}
                  </div>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Divider */}
        <motion.div 
          className="my-12 border-t border-gray-800"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
        />
        
        {/* Copyright */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 text-sm">
            © 2025 {company.name}. {language === 'es' ? 'Todos los derechos reservados' : 'All rights reserved'}.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            {language === 'es' ? 'Desarrollado con ❤️ por LTM Software' : 'Built with ❤️ by LTM Software'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}