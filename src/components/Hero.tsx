"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToProjects = useCallback(() => {
    const projectsSection = document.getElementById("projects");
    projectsSection?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-teal-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse" />
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile image placeholder */}
          {/* <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, scale: 0.9 },
              show: {
                opacity: 1,
                scale: 1,
                transition: { duration: 0.8 },
              },
            }}
            className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-teal-400 to-blue-500 p-1"
          >
            <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">[YN]</span>
            </div>
          </motion.div> */}

          <motion.h1
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={0}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.8, delay: 0 },
              },
            }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Hi, I&#39;m{" "}
            <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              Hazeeb Marikar
            </span>
          </motion.h1>

          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.2 },
              },
            }}
            className="text-xl md:text-2xl text-slate-300 mb-8"
          >
            Software Engineering & AI/ML Enthusiast
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.4 },
              },
            }}
            className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto"
          >
            Building innovative solutions with Python, React Native, FastAPI,
            Node.js, and Machine Learning
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.6 },
              },
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white px-8 py-3 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              View My Work
            </Button>
           {/* <Button
              variant="outline"
              size="lg"
              className="border-slate-400 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-3 text-lg font-semibold transition-all duration-300"
            >
              Download Resume
            </Button>*/}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
