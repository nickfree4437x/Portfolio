import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaCode, FaServer, FaDatabase, FaRocket, FaLightbulb, FaLayerGroup, FaBrain, FaChartLine, FaUsers, FaGraduationCap, FaHandshake } from "react-icons/fa";

const About = () => {
  const [activeTab, setActiveTab] = useState("story");

  return (
    <section
      id="about"
      className="relative bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-6 py-24 md:py-20 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-cyan-400/5"
            style={{
              width: Math.random() * 20 + 10 + 'px',
              height: Math.random() * 20 + 10 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, (Math.random() - 0.5) * 100],
              x: [0, (Math.random() - 0.5) * 50],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="mb-2 text-center text-[22px] font-bold leading-snug tracking-wide sm:text-[26px] md:text-[36px]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              My Journey
            </span>
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-2 text-[13px] leading-relaxed tracking-wide text-slate-300 md:text-[14px] max-w-2xl mx-auto"
          >
            From curiosity to impact - the story behind my AI/ML journey
          </motion.p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          className="flex justify-center mb-12 overflow-x-auto pb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="inline-flex bg-gray-800/50 backdrop-blur-md rounded-xl p-1.5 border border-gray-700 min-w-max">
            {[
              { id: "story", label: "My Story", icon: <FaRocket /> },
              { id: "philosophy", label: "Philosophy", icon: <FaLightbulb /> },
              { id: "approach", label: "Approach", icon: <FaLayerGroup /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 md:px-6 py-2 rounded-lg flex items-center gap-2 transition-all text-sm md:text-base ${activeTab === tab.id ? 'bg-gradient-to-r from-cyan-500/30 to-blue-600/30 text-cyan-400' : 'text-gray-300 hover:text-white'}`}
              >
                <span className="text-lg md:text-xl">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <AnimatePresence mode="wait">
              {activeTab === "story" && (
                <motion.div
                  key="story"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-gray-900/50 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-gray-800 shadow-xl"
                >
                  <h3 className="text-xl md:text-2xl font-semibold text-cyan-400 mb-6 flex items-center gap-3">
                    <FaBrain className="text-cyan-400" /> 
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      The AI/ML Journey
                    </span>
                  </h3>
                  <div className="text-gray-300 space-y-4 md:space-y-5 text-base md:text-lg leading-relaxed">
                    <p>
                      My journey began with a deep curiosity about how machines can learn and make decisions. What started as exploring basic algorithms soon became a passion for building intelligent systems that solve real-world problems.
                    </p>
                    <p>
                      I'm <span className="text-cyan-400 font-medium">Aniket Kumar</span>, an AIML Trainer and Project Officer who has transformed that curiosity into a career. I've had the privilege to train thousands of students and lead impactful social programs.
                    </p>
                    <p>
                      Every training session and project is an opportunity to empower others with future-ready skills and create meaningful change in society.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === "philosophy" && (
                <motion.div
                  key="philosophy"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-gray-900/50 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-gray-800 shadow-xl"
                >
                  <h3 className="text-xl md:text-2xl font-semibold text-cyan-400 mb-6 flex items-center gap-3">
                    <FaLightbulb className="text-cyan-400" /> 
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      My Philosophy
                    </span>
                  </h3>
                  <div className="text-gray-300 space-y-4 md:space-y-5 text-base md:text-lg leading-relaxed">
                    <p>
                      <span className="text-cyan-400 font-medium">Technology for Social Impact</span> - I believe AI should be used to solve real-world problems and improve lives, not just for the sake of innovation.
                    </p>
                    <p>
                      <span className="text-cyan-400 font-medium">Accessible Learning</span> - Knowledge should be accessible to everyone. My goal is to simplify complex AI/ML concepts for learners of all backgrounds.
                    </p>
                    <p>
                      <span className="text-cyan-400 font-medium">Building Future Skills</span> - Preparing the next generation with practical skills that are relevant and future-proof in a rapidly changing world.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === "approach" && (
                <motion.div
                  key="approach"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-gray-900/50 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-gray-800 shadow-xl"
                >
                  <h3 className="text-xl md:text-2xl font-semibold text-cyan-400 mb-6 flex items-center gap-3">
                    <FaUsers className="text-cyan-400" /> 
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      How I Work
                    </span>
                  </h3>
                  <div className="text-gray-300 space-y-6 text-base md:text-lg leading-relaxed">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 text-cyan-400 text-xl">
                        <FaGraduationCap />
                      </div>
                      <div>
                        <h4 className="font-medium text-cyan-400">Trainer First</h4>
                        <p className="text-sm md:text-base">Delivering hands-on, practical sessions that bridge the gap between theory and real-world application.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="mt-1 text-cyan-400 text-xl">
                        <FaChartLine />
                      </div>
                      <div>
                        <h4 className="font-medium text-cyan-400">Program Management</h4>
                        <p className="text-sm md:text-base">Structuring initiatives and tracking outcomes to ensure maximum positive impact.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="mt-1 text-cyan-400 text-xl">
                        <FaHandshake />
                      </div>
                      <div>
                        <h4 className="font-medium text-cyan-400">Relationship Building</h4>
                        <p className="text-sm md:text-base">Collaborating with institutions and partners to create long-lasting learning ecosystems.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="h-full flex items-center justify-center mt-8 lg:mt-0"
          >
            <div className="relative w-full max-w-lg">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/20"
              />
              
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border-2 border-dashed border-blue-400/20"
              />
              
              <div className="relative bg-gray-900/70 backdrop-blur-md rounded-2xl overflow-hidden border border-gray-800 p-6 md:p-8 shadow-2xl">
                <div className="text-center mb-6">
                  <h3 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    Why I Love This Field
                  </h3>
                  <p className="text-gray-400 mt-2 text-sm md:text-base">The intersection of data, logic, and human impact</p>
                </div>
                
                <div className="space-y-4 md:space-y-6">
                  {[
                    {
                      title: "Solving Real Problems",
                      description: "Using AI to create solutions that make a difference",
                      icon: "🧠",
                      color: "text-purple-400"
                    },
                    {
                      title: "Continuous Learning",
                      description: "The AI landscape evolves daily, and I grow with it",
                      icon: "📚",
                      color: "text-cyan-400"
                    },
                    {
                      title: "Empowering Others",
                      description: "Teaching and mentoring the next generation of tech leaders",
                      icon: "🤝",
                      color: "text-yellow-400"
                    },
                    {
                      title: "Meaningful Impact",
                      description: "Driving social change through technology and education",
                      icon: "🌟",
                      color: "text-pink-400"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 5 }}
                      className="flex items-start gap-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700 transition-colors hover:border-cyan-500/30"
                    >
                      <span className={`text-2xl md:text-3xl ${item.color}`}>{item.icon}</span>
                      <div>
                        <h4 className={`font-semibold ${item.color} text-sm md:text-base`}>{item.title}</h4>
                        <p className="text-gray-300 text-xs md:text-sm mt-1">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;