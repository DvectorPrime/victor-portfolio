import { useEffect, useState } from 'react'
import { Link } from 'react-scroll'
import { motion } from 'framer-motion'
import {
  FiArrowDown,
  FiChevronDown,
  FiDownload,
  FiGithub,
  FiLinkedin,
} from 'react-icons/fi'

const words = ['Full Stack Developer.', 'Backend Engineer.', 'Problem Solver.']

const floatingDots = [
  { top: '18%', left: '14%', duration: 4.2, delay: 0 },
  { top: '28%', left: '78%', duration: 6.8, delay: 1.2 },
  { top: '42%', left: '22%', duration: 5.5, delay: 2.1 },
  { top: '56%', left: '84%', duration: 7.4, delay: 0.8 },
  { top: '68%', left: '30%', duration: 4.9, delay: 2.8 },
  { top: '74%', left: '66%', duration: 6.1, delay: 1.6 },
]

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut', delay },
})

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [wordVisible, setWordVisible] = useState(true)

  useEffect(() => {
    let timeoutId

    const intervalId = setInterval(() => {
      setWordVisible(false)

      timeoutId = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % words.length)
        setWordVisible(true)
      }, 300)
    }, 2500)

    return () => {
      clearInterval(intervalId)
      clearTimeout(timeoutId)
    }
  }, [])

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center text-center px-6 pt-24 pb-12 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-3xl opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)',
          }}
        />

        {floatingDots.map((dot, index) => (
          <span
            key={`${dot.top}-${dot.left}-${index}`}
            className="absolute w-1 h-1 rounded-full bg-cyan-400/30"
            style={{
              top: dot.top,
              left: dot.left,
              animation: `float ${dot.duration}s ease-in-out ${dot.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <motion.div {...fadeUp(0)} className="relative z-10">
        <span className="inline-flex items-center gap-2 border border-cyan-400/50 text-cyan-400 text-xs font-medium tracking-widest uppercase rounded-full px-4 py-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          ✦ Open to Opportunities
        </span>
      </motion.div>

      <motion.div {...fadeUp(0.15)} className="relative z-10 mt-6">
        <h1
          className="font-syne text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-zinc-900 dark:text-zinc-100"
        >
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Victor Nwachukwu
          </span>
          .
        </h1>
      </motion.div>

      <motion.div
        {...fadeUp(0.3)}
        className="relative z-10 mt-5 h-8 flex items-center justify-center"
      >
        <p
          className="font-dm text-lg sm:text-xl md:text-2xl font-medium text-zinc-600 dark:text-zinc-400 transition-opacity duration-300"
          style={{
            opacity: wordVisible ? 1 : 0,
          }}
        >
          {words[wordIndex]}
          <span className="text-cyan-400 animate-blink">|</span>
        </p>
      </motion.div>

      <motion.div {...fadeUp(0.45)} className="relative z-10 mt-5">
        <p
          className="font-dm text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed"
        >
          I build scalable backends and pixel-perfect frontends — turning complex ideas
          into seamless digital experiences.
        </p>
      </motion.div>

      <motion.div
        {...fadeUp(0.6)}
        className="relative z-10 mt-8 flex flex-col sm:flex-row gap-3 flex-wrap justify-center"
      >
        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
          <Link
            to="projects"
            smooth={true}
            duration={500}
            offset={-70}
            className="cursor-pointer inline-flex items-center justify-center gap-2 bg-cyan-400 text-black font-semibold px-6 py-3 rounded-xl"
          >
            View My Work
            <FiArrowDown />
          </Link>
        </motion.div>

        <motion.a
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          href="/cv.pdf"
          download
          className="inline-flex items-center justify-center gap-2 border border-cyan-400 text-cyan-500 dark:text-cyan-400 font-semibold px-6 py-3 rounded-xl hover:bg-cyan-400/10 transition-colors"
        >
          <FiDownload />
          Download CV
        </motion.a>
      </motion.div>

      <motion.div
        {...fadeUp(0.75)}
        className="relative z-10 mt-6 flex gap-3 justify-center"
      >
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          href="https://github.com/DvectorPrime"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:border-cyan-400 hover:text-cyan-400 transition-all"
          aria-label="GitHub"
        >
          <FiGithub size={20} />
        </motion.a>

        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          href="https://www.linkedin.com/in/victor-nwachukwu-prime"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:border-cyan-400 hover:text-cyan-400 transition-all"
          aria-label="LinkedIn"
        >
          <FiLinkedin size={20} />
        </motion.a>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 dark:text-zinc-600 animate-bounce">
        <FiChevronDown size={18} />
      </div>
    </section>
  )
}
