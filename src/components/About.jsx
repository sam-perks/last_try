import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="about" className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50 relative overflow-hidden">
      {/* Animated background blobs */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, 20, 0],
        }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center relative z-10"
      >
        {/* Image placeholder */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative"
        >
          <motion.div
            animate={{
              yPercent: [0, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="aspect-[4/5] rounded-2xl overflow-hidden"
          >
            <div className="h-full w-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 flex items-center justify-center relative">
              <motion.span
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-6xl"
              >
                ?????
              </motion.span>
            </div>
          </motion.div>

          {/* Decorative accent */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -bottom-8 -right-8 h-32 w-32 rounded-2xl border-2 border-indigo-500/20 -z-10"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-left"
        >
          <motion.p
            variants={itemVariants}
            className="text-sm font-semibold uppercase tracking-widest text-indigo-500 mb-2"
          >
            About Me
          </motion.p>
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl"
          >
            Turning complex problems into simple designs
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            I&apos;m a full-stack developer with 5+ years of experience building web applications. I specialize in React, Node.js, and modern cloud technologies. I love creating intuitive user interfaces and robust backend systems.
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            When I&apos;m not coding, you can find me contributing to open-source projects, writing technical articles, or exploring new technologies.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-8 grid grid-cols-3 gap-6"
          >
            {[
              { value: "5+", label: "Years Exp." },
              { value: "50+", label: "Projects" },
              { value: "30+", label: "Clients" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
