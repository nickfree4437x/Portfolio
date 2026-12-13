import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaBuilding, FaCheckCircle } from "react-icons/fa";
import { useRef } from "react";
import { useInView } from "framer-motion";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const experiences = [
    {
      role: "Project Officer",
      company: "Edunet Foundation",
      location: "Haryana, India",
      duration: "September 2026 – Present",
      type: "Full-time",
      description: "Implementing AI awareness and digital skills development programs across vocational institutes under the DGT initiative.",
      achievements: [
        "Collaborating with IBM and the Skill Development Department, Government of Haryana to execute training programs.",
        "Conducting in-person training sessions on Artificial Intelligence, emerging technologies, cybersecurity, and digital literacy for students at Government Institutes.",
        "Coordinating with institute principals, faculty members, and training officers to plan, schedule, and execute training programs.",
        "Simplifying complex AI concepts and their practical applications to enhance students' technology awareness.",
        "Monitoring training progress, evaluating student projects, maintaining attendance and session records, and collecting feedback."
      ],
    },
    {
      role: "AI/ML Trainer",
      company: "PG Tech Solutions",
      location: "Chandigarh, India",
      duration: "July 2025 – August 2026",
      type: "Full-time",
      description: "Designed and structured AI/ML curriculum modules tailored to diverse learner profiles.",
      achievements: [
        "Designed AI/ML curriculum modules tailored to students and non-technical career-transition candidates.",
        "Simplified technical concepts in AI and Machine Learning into clear, accessible training for non-technical audiences.",
        "Supported career-readiness initiatives, helping traditional-background learners acquire tech skills and transition into AI/ML roles.",
        "Engaged with participants to gather feedback, assess learning outcomes, and continuously refine training delivery."
      ],
    },
    {
      role: "Data Science Intern",
      company: "PG Tech Solutions",
      location: "Mohali, India",
      duration: "Jan 2025 – July 2025",
      type: "Internship",
      description: "Gained hands-on exposure to real-world AI/ML workflows and data analysis.",
      achievements: [
        "Collected, cleaned, and analyzed large datasets using Python (Pandas, NumPy) and SQL to derive actionable insights.",
        "Gained hands-on exposure to real-world AI/ML workflows, building a strong foundation in the AI/ML domain."
      ],
    },
  ];

  return (
    <section 
      id="experience"
      className="relative bg-[#0a0f18] py-20 px-6 overflow-hidden"
      ref={ref}
    >
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block py-1.5 px-4 mb-4 text-[11px] text-cyan-400 bg-cyan-900/20 rounded-full border border-cyan-400/20">
            MY JOURNEY
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Professional <span className="text-cyan-400">Experience</span>
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed tracking-wide text-slate-300 md:text-[14px] max-w-2xl mx-auto">
            A timeline of my roles in AI/ML training and program management.
          </p>
        </motion.div>

        {/* Simple Stacked Cards */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#121a29] rounded-2xl p-6 md:p-8 border border-gray-800 hover:border-cyan-500/30 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mt-2">
                    <span className="flex items-center gap-1.5">
                      <FaBuilding size={13} className="text-cyan-500" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FaMapMarkerAlt size={13} className="text-cyan-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 shrink-0">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-cyan-400">
                    <FaCalendarAlt size={12} />
                    {exp.duration}
                  </span>
                  <span className="text-xs font-medium text-gray-400 bg-gray-800 px-2.5 py-1 rounded-md border border-gray-700">
                    {exp.type}
                  </span>
                </div>
              </div>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-5">
                {exp.description}
              </p>

              <ul className="space-y-2.5">
                {exp.achievements.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-400 leading-relaxed">
                    <FaCheckCircle className="text-cyan-500 mt-1 shrink-0" size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;