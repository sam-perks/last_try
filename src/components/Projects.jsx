import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with cart, payments, and admin dashboard built with React and Node.js.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    bgColor: "bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-400",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task manager with real-time updates, drag-and-drop, and team workspaces.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"],
    bgColor: "bg-gradient-to-br from-purple-600 via-pink-500 to-purple-400",
  },
  {
    title: "AI Content Generator",
    description:
      "An AI-powered tool that generates blog posts, social media content, and marketing copy.",
    tags: ["Python", "React", "OpenAI", "FastAPI"],
    bgColor: "bg-gradient-to-br from-orange-600 via-yellow-500 to-orange-400",
  },
  {
    title: "Fitness Tracker",
    description:
      "A mobile-first fitness app with workout tracking, nutrition logs, and progress analytics.",
    tags: ["React Native", "Firebase", "Charts", "Auth"],
    bgColor: "bg-gradient-to-br from-green-600 via-emerald-500 to-green-400",
  },
  {
    title: "Real Estate Listings",
    description:
      "A property listings platform with map integration, virtual tours, and agent profiles.",
    tags: ["Vue.js", "Laravel", "Mapbox", "MySQL"],
    bgColor: "bg-gradient-to-br from-red-600 via-rose-500 to-red-400",
  },
  {
    title: "Social Media Dashboard",
    description:
      "An analytics dashboard aggregating data from multiple social platforms into unified insights.",
    tags: ["React", "D3.js", "REST APIs", "Tailwind"],
    bgColor: "bg-gradient-to-br from-indigo-600 via-violet-500 to-indigo-400",
  },
];

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-indigo-400/20 rounded-full blur-3xl pointer-events-none"
      />

      <div className="mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500 mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A selection of recent projects that showcase my skills and passion for building great products.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              variants={itemVariants}
              onMouseEnter={() => setHoveredId(i)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative rounded-2xl overflow-hidden"
            >
              {/* Shimmer effect */}
              <motion.div
                animate={{
                  opacity: hoveredId === i ? 0.3 : 0,
                  x: hoveredId === i ? 100 : -100,
                }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none z-10"
              />

              <div className="relative h-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow">
                {/* Color banner with animated gradient */}
                <motion.div
                  animate={{
                    backgroundPosition: ["0%", "100%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className={`h-48 ${project.bgColor} flex items-center justify-center relative overflow-hidden`}
                >
                  {/* Floating particles effect */}
                  {[...Array(3)].map((_, j) => (
                    <motion.div
                      key={j}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 3 + j,
                        repeat: Infinity,
                        delay: j * 0.3,
                      }}
                      className="absolute w-2 h-2 bg-white/30 rounded-full"
                      style={{
                        left: `${30 + j * 20}%`,
                        top: `${20 + j * 15}%`,
                      }}
                    />
                  ))}
                  <span className="text-white/80 text-5xl font-bold opacity-30 group-hover:opacity-50 transition-opacity">
                    {project.title.charAt(0)}
                  </span>
                </motion.div>

                <div className="p-6 relative z-5">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {project.description}
                  </p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.05 }}
                        className="rounded-full bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border border-indigo-200 dark:border-indigo-800/50 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </motion.div>

                  <div className="mt-5 flex gap-3">
                    <motion.a
                      href="#"
                      whileHover={{ x: 5 }}
                      className="text-sm font-medium text-indigo-500 hover:text-indigo-600 transition-colors"
                    >
                      Live Demo ?
                    </motion.a>
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.05 }}
                      className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                    >
                      Source Code
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
