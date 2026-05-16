/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, Mail, ExternalLink, Code2, Database, Wrench, Youtube, BookOpen, Layers } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-display font-bold text-xl tracking-tight">John Hong</span>
          <div className="flex gap-8 items-center text-sm font-medium text-gray-600">
            <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="font-display text-5xl md:text-6xl font-bold mb-6 tracking-tight"
            >
              Hello, This is John Hong! 👋
            </motion.h1>
            <motion.p 
              {...fadeIn}
              className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto"
            >
              I have experience in frontend and backend development, and I am passionate about creating efficient and user-friendly solutions.
            </motion.p>
            <motion.div 
              {...fadeIn}
              className="flex flex-wrap justify-center gap-4"
            >
              <a 
                href="#projects"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-200"
              >
                View Projects
              </a>
              <a 
                href="#contact"
                className="px-8 py-3 bg-white text-gray-700 border border-gray-200 rounded-lg font-semibold hover:bg-gray-50 transition-all"
              >
                Contact Me
              </a>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-20 bg-gray-50 border-y border-gray-100 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center mb-16 underline decoration-blue-500 decoration-4 underline-offset-8">Skills</h2>
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
            >
              <div className="text-center group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Code2 className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Frontend</h3>
                <p className="text-gray-600">JavaScript, HTML, CSS</p>
              </div>

              <div className="text-center group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Backend</h3>
                <p className="text-gray-600">Python, Django Environment, APIs</p>
              </div>

              <div className="text-center group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Tools</h3>
                <p className="text-gray-600">Git, GitHub, AI(Harness Engineering)</p>
              </div>

              <div className="text-center group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Youtube className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Youtube Channels</h3>
                <p className="text-gray-600">North California Bike Rider</p>
              </div>

              <div className="text-center group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Book One</h3>
                <p className="text-gray-600">Engineering Crash Course</p>
              </div>

              <div className="text-center group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">Book Two</h3>
                <p className="text-gray-600">AI Applications</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center mb-16 underline decoration-blue-500 decoration-4 underline-offset-8">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  name: "Project Name",
                  desc: "A web app that analyzes cycling routes and optimizes trip planning.",
                  tags: ["JavaScript", "Map API", "Data Analysis"],
                },
                {
                  name: "Project Name",
                  desc: "A data dashboard for visualizing business metrics.",
                  tags: ["Python", "Charts", "API"],
                }
              ].map((project, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 group"
                >
                  <h3 className="font-display text-xl font-bold mb-3">{project.name}</h3>
                  <p className="text-gray-600 mb-6 line-clamp-2">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-500 text-xs font-semibold rounded-full border border-gray-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-6 pt-4 border-t border-gray-50">
                    <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800">
                      Live Demo <ExternalLink className="w-4 h-4" />
                    </a>
                    <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-700">
                      GitHub <Github className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-24 bg-gray-50 border-y border-gray-100 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center mb-16 underline decoration-blue-500 decoration-4 underline-offset-8">Experience</h2>
            <motion.div 
              {...fadeIn}
              className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="flex flex-wrap justify-between items-start gap-4 mb-8">
                <div>
                  <h3 className="font-display text-2xl font-bold">Independent Developer</h3>
                  <p className="text-blue-600 font-semibold">Self-Employed</p>
                </div>
                <div className="px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-bold">
                  2025 - Present
                </div>
              </div>
              <ul className="space-y-4">
                {[
                  "Built multiple web applications using JavaScript and Python",
                  "Improved performance and user experience",
                  "Developed dry processed electrode for lithium ion battery",
                  "Patented Pre-lithiation technology for lithium ion battery",
                  "Open Youtube Channel of Bike Rider @ North California",
                  "Published book of Python for Engineer",
                  "Involved in the research of AI technology application"
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start text-gray-600">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-4xl font-bold mb-8">Contact Me</h2>
            <div className="flex flex-col gap-3 mb-10 text-gray-600">
              <a href="mailto:jianhong2121@gmail.com" className="hover:text-blue-600 transition-colors flex items-center justify-center gap-2">
                <Mail className="w-5 h-5 text-blue-500" />
                Email: jianhong2121@gmail.com
              </a>
              <a href="https://jianhong2121.github.io/Website/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors flex items-center justify-center gap-2">
                <Github className="w-5 h-5 text-gray-700" />
                GitHub: jianhong2121.github.io/Website/
              </a>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              Send Message
            </motion.button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} John Hong. All rights reserved.</p>
      </footer>
    </div>
  );
}
