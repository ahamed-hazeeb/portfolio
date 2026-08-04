"use client";

import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "lucide-react";
import Image from "next/image";
import Personal from "../app/img/finance-app.jpg";
import Invoice from "../app/img/image.png";
import Student from "../app/img/Student_Register_System.jpg";
import Cafe from "../app/img/Cafe_Management.jpg";
const projects = [
  {
    title: "Personal Finance Management System",
    description:
      "Cross-platform financial management app with AI-driven budgeting, OCR receipt scanning, secure auth, real-time tracking, and dynamic dashboards.",
    technologies: [
      "React Native",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "OCR",
      "JWT",
      "AI Budgeting",
    ],
    image: Personal,
    github: "https://github.com/ahamed-hazeeb/BudgetBuddy-Backend",
    demo: "#",
  },
  
  {
    title: "Inventory Management System",
    description:
      "ASP.NET MVC inventory management app for stock tracking and product management, with dynamic order status tracking, responsive DataTables-powered views, and full CRUD operations.",
    technologies: [
      "ASP.NET MVC",
      "C#",
      "Razor Pages",
      "SQL Server",
      "Bootstrap",
      "jQuery",
      "DataTables",
    ],
    image: Invoice,
    github: "https://github.com/ahamed-hazeeb/InventoryManagementSystem",
    demo: "#",
  },
  {
    title: "Student Register System",
    description:
      "Web-based student record management platform using MVC PHP, AJAX, and JSON with role-based authentication for admins.",
    technologies: ["PHP", "MVC", "AJAX", "JSON", "Authentication"],
    image: Student,
    github: "https://github.com/ahamed-hazeeb/student_register",
    demo: "#",
  },
  {
    title: "Cafe Management Desktop App",
    description:
      "Desktop application in C# with MS SQL for managing orders, inventory, and billing, featuring optimized queries and reporting.",
    technologies: ["C#", "MS SQL", "Desktop UI", "Reporting"],
    image: Cafe,
    github: "https://github.com/ahamed-hazeeb/Vcafe_project",
    demo: "#",
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.33, 1, 0.68, 1], // cubic-bezier equivalent
    },
  },
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Real-world systems and applications built end-to-end.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={cardVariants}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 mb-4 text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-slate-300 hover:bg-slate-50 flex items-center"
                      onClick={() =>
                        project.github !== "#" &&
                        window.open(project.github, "_blank")
                      }
                      aria-label={`View code for ${project.title}`}
                      disabled={project.github === "#"}
                    >
                      <GithubIcon className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white flex items-center justify-center"
                      onClick={() =>
                        project.demo !== "#" &&
                        window.open(project.demo, "_blank")
                      }
                      aria-label={`View live demo of ${project.title}`}
                      disabled={project.demo === "#"}
                    >
                      Live Demo
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-3 font-semibold"
              onClick={() => {
                /* optionally route to /projects or show more */
              }}
            >
              View All Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
