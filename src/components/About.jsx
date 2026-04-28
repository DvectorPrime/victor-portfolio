import { useState } from 'react'
import { motion } from 'framer-motion'

const placeholderImage =
  'https://placehold.co/400x500/09090b/06b6d4?text=Victor'

const statCards = [
  { value: '5+', label: 'Projects Built' },
  { value: 'Full Stack', label: 'Development' },
  { value: 'CS', label: 'Student' },
  { value: 'Open', label: 'To Work ✦' },
]

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const staggerChild = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

export default function About() {
  const [imageSrc, setImageSrc] = useState('/passport.jpg')

  return (
    <section id="about" className="py-16 md:py-24 px-6 md:px-12 lg:px-24 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="relative w-full max-w-sm mx-auto">
            <img
              src={imageSrc}
              onError={() => setImageSrc(placeholderImage)}
              alt="Victor Efemena Nwachukwu"
              className="w-full rounded-2xl object-cover aspect-[4/5] border-2 border-cyan-400/20"
            />

            <div className="absolute inset-0 rounded-2xl border-2 border-cyan-400/20 translate-x-3 translate-y-3 -z-10" />

            <div className="absolute bottom-4 left-4 bg-cyan-400 text-black text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Available for Work
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.p variants={staggerChild} className="text-cyan-400 text-sm font-mono tracking-widest">
              // about me
            </motion.p>

            <motion.h2
              variants={staggerChild}
              className="font-syne text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight mt-3"
            >
              Curious by nature. Driven by code.
            </motion.h2>

            <motion.p
              variants={staggerChild}
              className="font-dm text-zinc-600 dark:text-zinc-400 leading-relaxed text-base mt-4 max-w-prose"
            >
              I&apos;m Victor, a naturally curious problem-solver who loves turning complex ideas
              into seamless digital experiences. As a Full-Stack Engineer, I build scalable,
              high-performance web applications, thriving at the intersection of pixel-perfect
              frontend design and robust backend logic. Currently a Computer Science student,
              I am constantly exploring new technologies to build smarter, faster, and more
              resilient digital solutions.
            </motion.p>

            <motion.div variants={staggerChild} className="grid grid-cols-2 gap-4 mt-8">
              {statCards.map((card) => (
                <motion.div
                  key={card.label}
                  whileHover={{ scale: 1.03, borderColor: 'rgba(6,182,212,0.5)' }}
                  transition={{ duration: 0.2 }}
                  className="bg-white dark:bg-zinc-900 border border-cyan-400/20 rounded-xl p-4 text-center"
                >
                  <p className="font-syne text-2xl font-bold text-cyan-400">
                    {card.value}
                  </p>
                  <p className="font-dm text-xs text-zinc-500 mt-1 uppercase tracking-widest">
                    {card.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
