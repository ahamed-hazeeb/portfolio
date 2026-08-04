"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    title: "AI/ML Engineer Intern",
    company: "Discovery Partners LLC",
    period: "June 2024 - June 2025",
    description:
      "Developing cutting-edge AI/ML features and contributing to full-stack applications that automate business processes and improve operational efficiency.",
    highlights: [
      "Implemented RAG (Retrieval-Augmented Generation) systems for intelligent document processing",
      "Developed full-stack applications using Python, FastAPI, and modern frontend frameworks",
      "Contributed to invoice automation systems, improving process efficiency by 40%",
      "Deployed and managed applications on AWS cloud infrastructure",
    ],
    tech: [
      "Python",
      "AWS",
      "RAG",
      "FastAPI",
      "Machine Learning",
      "Full-Stack Development",
    ],
  },
  {
    title: "Dealer Coordinator",
    company: "Macksons Tiles Ltd.",
    period: "Sep 2020 - Apr 2022",
    description:
      "Coordinated order confirmations and invoicing with sales representatives, maintaining high customer satisfaction through proactive communication.",
    highlights: [
      "Processed 50+ orders daily with accurate invoicing and tracking",
      "Strengthened customer relationships through timely follow-ups",
    ],
    tech: ["Order Processing", "Customer Communication"],
  },
  {
    title: "Trainee IT Technician",
    company: "Mironet Information System (Pvt) Ltd",
    period: "Oct 2019 - Jan 2020",
    description:
      "Maintained and configured network and computer hardware to ensure system availability and optimal performance.",
    highlights: [
      "Configured and troubleshooted network hardware and computer systems",
      "Performed routine maintenance to minimize downtime",
    ],
    tech: ["Hardware Troubleshooting", "Network Configuration"],
  },
  {
    title: "Trainee Computer Network Technician",
    company: "ANSCOM (Pvt) Ltd",
    period: "Mar 2016 - Sep 2016",
    description:
      "Installed and configured surveillance and network equipment, ensuring system reliability.",
    highlights: [
      "Installed and configured DVRs, NVRs, and IP cameras",
      "Set up network hardware and system software",
    ],
    tech: ["IP Camera Systems", "Network Setup"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Professional Experience
            </h2>
            <p className="text-xl text-slate-600">
              Building expertise through hands-on experience
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 to-blue-500" />

            <div className="relative">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-start mb-12"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex items-center justify-center relative z-10">
                    <div className="w-8 h-8 bg-white rounded-full" />
                  </div>

                  <div className="ml-8 bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">
                          {exp.title}
                        </h3>
                        <h4 className="text-xl font-semibold text-teal-600 mb-2">
                          {exp.company}
                        </h4>
                      </div>
                      <div className="text-slate-500 font-medium">
                        {exp.period}
                      </div>
                    </div>

                    <div className="text-slate-600 mb-6">
                      <p className="mb-4">{exp.description}</p>

                      <ul className="space-y-2">
                        {exp.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="flex items-start"
                            aria-label={h}
                          >
                            <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gradient-to-r from-teal-100 to-blue-100 text-slate-700 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
