import { motion } from "framer-motion";

const ShinyText = ({ text }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
        {text}
      </h1>
      <motion.div
        animate={{
          boxShadow: [
            "0 0 20px rgba(99, 102, 241, 0.3)",
            "0 0 40px rgba(139, 92, 246, 0.3)",
            "0 0 20px rgba(99, 102, 241, 0.3)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute inset-0 rounded-xl"
      />
    </motion.div>
  );
};

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      {/* Animated background */}
      <motion.div
        animate={{
          background: [
            "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(99, 102, 241, 0.2) 0%, transparent 100%)",
            "radial-gradient(ellipse 80% 80% at 50% 60%, rgba(139, 92, 246, 0.2) 0%, transparent 100%)",
            "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(99, 102, 241, 0.2) 0%, transparent 100%)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 pointer-events-none"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-3xl text-center relative z-10"
      >
        {/* Avatar */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="mx-auto mb-8 h-28 w-28"
        >
          <div className="relative h-full w-full">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400 p-0.5"
            >
              <div className="h-full w-full rounded-full bg-white dark:bg-gray-950 flex items-center justify-center">
                <span className="text-4xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                  JD
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500 animate-pulse">
            Welcome to my portfolio
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <ShinyText text="John Doe" />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto leading-relaxed"
        >
          A passionate full-stack developer crafting beautiful, performant web experiences. I turn ideas into elegant, scalable solutions.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(99, 102, 241, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 px-8 py-3 text-sm font-semibold text-white shadow-lg"
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, borderColor: "#6366f1" }}
            whileTap={{ scale: 0.95 }}
            className="rounded-lg border border-gray-300 dark:border-gray-700 px-8 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-indigo-500 transition-colors"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Social links with animation */}
        <motion.div variants={itemVariants} className="mt-12 flex justify-center gap-6">
          {["GitHub", "LinkedIn", "Twitter"].map((name, i) => (
            <motion.a
              key={name}
              href="#"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-gray-400 hover:text-indigo-500 transition-colors text-sm font-medium"
            >
              {name}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-gray-400 dark:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
