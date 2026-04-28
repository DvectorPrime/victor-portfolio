import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { projects } from '../data/projects.js'

const featuredProject = projects.find((p) => p.featured === true)
const otherProjects = projects.filter((p) => p.featured === false)

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 px-6 md:px-12 lg:px-24 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-80px' }}
      >
        <p className="text-cyan-400 text-sm font-mono tracking-widest">// projects</p>
        <h2
          className="font-syne text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mt-2"
        >
          Things I&apos;ve Built
        </h2>
        <p className="font-dm text-zinc-600 dark:text-zinc-500 mt-3 max-w-xl">
          A selection of projects that showcase my range across full-stack and frontend
          development.
        </p>
      </motion.div>

      {featuredProject && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-80px' }}
          className="bg-white/95 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden mt-14 hover:border-cyan-400/30 transition-colors duration-300"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <img
              src={featuredProject.image}
              alt={featuredProject.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/800x500/09090b/06b6d4?text=FinPrime'
              }}
              className="w-full h-full object-cover min-h-[260px]"
            />

            <div className="p-8 flex flex-col justify-center gap-4">
              <span className="text-xs text-cyan-400 font-semibold tracking-widest uppercase border border-cyan-400/30 rounded-full px-3 py-1 w-fit">
                ✦ Featured Project
              </span>

              <h3
                className="font-syne text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-100"
              >
                {featuredProject.name}
              </h3>

              <p className="text-cyan-400 text-sm font-medium">{featuredProject.tagline}</p>

              <p className="font-dm text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                {featuredProject.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {featuredProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md px-2.5 py-1 text-xs text-zinc-700 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mt-2">
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  href={featuredProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-lg px-4 py-2 text-sm hover:border-cyan-400 hover:text-cyan-400 transition-all"
                >
                  <FiGithub />
                  View Code
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  href={featuredProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-cyan-400 text-black font-semibold rounded-lg px-4 py-2 text-sm hover:bg-cyan-300 transition-colors"
                >
                  <FiExternalLink />
                  Live Demo
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10"
      >
        {otherProjects.map((project) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="bg-white/95 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col hover:border-cyan-400/30 transition-colors duration-300"
          >
            <img
              src={project.image}
              alt={project.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = `https://placehold.co/800x450/09090b/06b6d4?text=${encodeURIComponent(project.name)}`
              }}
              className="w-full aspect-video object-cover"
            />

            <div className="p-5 flex flex-col gap-3 flex-1">
              <h3
                className="font-syne font-semibold text-lg text-zinc-900 dark:text-zinc-100"
              >
                {project.name}
              </h3>

              <p className="text-cyan-400 text-xs font-medium">{project.tagline}</p>

              <p className="font-dm text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
                {project.tech.map((tech) => (
                  <span key={tech} className="bg-zinc-100 dark:bg-zinc-800 rounded-md px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800/60 mt-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-600 dark:text-zinc-500 hover:text-cyan-400 transition-colors"
                  aria-label={`${project.name} GitHub`}
                >
                  <FiGithub size={18} />
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-600 dark:text-zinc-500 hover:text-cyan-400 transition-colors"
                  aria-label={`${project.name} Live Demo`}
                >
                  <FiExternalLink size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
