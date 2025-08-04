"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: "star" | "twinkle" | "shooting";
  brightness: number;
}

export function Particles() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = [];
      const starTypes = ["star", "twinkle", "shooting"] as const;
      
      // Reducir el número de estrellas para mejor rendimiento
      for (let i = 0; i < 80; i++) {
        const type = starTypes[Math.floor(Math.random() * starTypes.length)];
        
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 0.5,
          duration: Math.random() * 4 + 2,
          delay: Math.random() * 3,
          type,
          brightness: Math.random() * 0.8 + 0.2,
        });
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

  const renderStar = (star: Star) => {
    const baseClasses = "absolute rounded-full bg-white";
    
    switch (star.type) {
      case "star":
        return (
          <motion.div
            key={star.id}
            className={baseClasses}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.brightness,
            }}
            animate={{
              opacity: [star.brightness * 0.3, star.brightness, star.brightness * 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      
      case "twinkle":
        return (
          <motion.div
            key={star.id}
            className={baseClasses}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.brightness,
            }}
            animate={{
              opacity: [star.brightness * 0.2, star.brightness * 0.8, star.brightness * 0.2],
              scale: [0.6, 1.4, 0.6],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      
      case "shooting":
        return (
          <motion.div
            key={star.id}
            className={baseClasses}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.brightness,
            }}
            animate={{
              x: [0, 50, 100],
              y: [0, -25, -50],
              opacity: [0, star.brightness, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map(renderStar)}
      
      {/* Estrellas especiales más grandes pero optimizadas */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full"
        style={{ opacity: 0.9 }}
        animate={{
          opacity: [0.4, 1, 0.4],
          scale: [0.8, 1.3, 0.8],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-white rounded-full"
        style={{ opacity: 0.7 }}
        animate={{
          opacity: [0.3, 0.8, 0.3],
          scale: [0.7, 1.1, 0.7],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      
      <motion.div
        className="absolute top-1/2 left-3/4 w-1 h-1 bg-white rounded-full"
        style={{ opacity: 0.8 }}
        animate={{
          opacity: [0.5, 1, 0.5],
          scale: [0.9, 1.2, 0.9],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
}