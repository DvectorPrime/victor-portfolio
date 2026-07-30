import { motion } from 'framer-motion'
import { FiArrowUp, FiGithub, FiLinkedin } from 'react-icons/fi'
import { HiOutlineMail } from 'react-icons/hi'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 py-10 px-6 bg-zinc-100 dark:bg-zinc-950 transition-colors duration-300">
      <div className="flex flex-col items-center gap-4">
        <p className="font-syne text-base font-semibold">
          <span className="text-zinc-900 dark:text-zinc-100">VectorPrime</span>
          <span className="text-cyan-400">.</span>
          <span className="text-zinc-900 dark:text-zinc-100">dev</span>
        </p>

        <p className="font-dm text-zinc-600 text-xs text-center">
          Building scalable backend systems. Aspiring MLOps Engineer.
        </p>

        <div className="flex gap-4">
          <motion.a
            href="https://github.com/DvectorPrime"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.15 }}
            className="text-zinc-600 dark:text-zinc-500 hover:text-cyan-400 transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={16} />
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/victor-nwachukwu-prime"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.15 }}
            className="text-zinc-600 dark:text-zinc-500 hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={16} />
          </motion.a>

          <motion.a
            href="mailto:nwachukwuvictor2008@gmail.com"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.15 }}
            className="text-zinc-600 dark:text-zinc-500 hover:text-cyan-400 transition-colors"
            aria-label="Email"
          >
            <HiOutlineMail size={16} />
          </motion.a>
        </div>

        <p className="font-dm text-zinc-700 dark:text-zinc-700 text-xs text-center">
          {`© ${year} Victor Efemena Nwachukwu · All rights reserved.`}
        </p>

        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ y: -2 }}
          transition={{ duration: 0.15 }}
          className="font-dm text-zinc-600 hover:text-cyan-400 text-xs flex items-center gap-1 transition-colors"
        >
          <FiArrowUp size={14} />
          Back to top
        </motion.button>
      </div>
    </footer>
  )
}
