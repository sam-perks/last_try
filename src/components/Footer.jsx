import { motion } from "framer-motion";

export default function Footer() {
  const linkVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 py-10 px-6">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl flex flex-col items-center gap-6 md:flex-row md:justify-between"
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          className="text-lg font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent"
        >
          Portfolio<span className="text-indigo-500">.</span>
        </motion.a>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex gap-6"
        >
          {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map((name) => (
            <motion.a
              key={name}
              href="#"
              variants={linkVariants}
              whileHover={{ y: -3 }}
              className="text-sm text-gray-500 hover:text-indigo-500 transition-colors"
            >
              {name}
            </motion.a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-sm text-gray-400"
        >
          &copy; {new Date().getFullYear()} John Doe. All rights reserved.
        </motion.p>
      </motion.div>
    </footer>
  );
}
