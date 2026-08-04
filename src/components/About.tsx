"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Professional from "../app/img/Professional_headshot.jpg";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                I&#39;m a final-year B.Tech student in Software Technology with a strong
                passion for software engineering, artificial intelligence, and building
                solutions that solve real-world problems.
              </p>

              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                I have hands-on experience in full-stack development, machine learning,
                and cloud-based applications through academic projects and professional
                internship experience. My technical expertise includes Python, C#,
                ASP.NET Core, React, React Native, Node.js, SQL, and AI/ML technologies,
                enabling me to develop scalable applications from concept to deployment.
              </p>

              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                I enjoy combining modern software engineering practices with AI to create
                intelligent, user-focused applications. Whether it&#39;s developing web
                APIs, mobile applications, or machine learning solutions, I strive to
                write clean, maintainable code and continuously expand my technical
                skills.
              </p>

              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                I&#39;m currently seeking opportunities as a Software Engineer or AI/ML
                Engineer where I can contribute to impactful projects, collaborate with
                talented teams, and continue growing as a technology professional.
              </p>

            {/*  <Button
                className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white px-6 py-3 font-semibold transition-all duration-300 hover:scale-105"
                onClick={() => window.open("#", "_blank")}
              >
                Download Resume
              </Button>*/}
            </div>

            <div className="relative">
              <div className="w-full h-80 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center">
                <Image
                  src={Professional}
                  alt="Professional headshot placeholder"
                  width={400}
                  height={320}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-teal-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}