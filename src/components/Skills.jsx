import { motion } from 'framer-motion'

const skillCategories = [
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'TailwindCSS'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    category: 'Machine Learning',
    skills: ['Python', 'Scikit-Learn', 'XGBoost', 'Pandas', 'SHAP'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'Prisma ORM'],
  },
  {
    category: 'Cloud & BaaS',
    skills: ['Firebase', 'Supabase', 'Render'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'REST APIs'],
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

export default function Skills() {
  return (
    <>
      <div className="w-full max-w-6xl mx-auto border-t border-zinc-300/70 dark:border-zinc-800/60" />

      <section id="skills" className="py-16 md:py-24 px-6 md:px-12 lg:px-24 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="text-cyan-400 text-sm font-mono tracking-widest text-center">
            // skills
          </p>
          <h2
            className="font-syne text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 text-center mt-2"
          >
            My Tech Stack
          </h2>
          <p className="font-dm text-zinc-600 dark:text-zinc-500 text-center mt-3">
            The tools and technologies I use to build with.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14"
        >
          {skillCategories.map((group) => (
            <motion.div
              key={group.category}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="bg-white/95 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 hover:border-cyan-400/40 transition-colors duration-300"
            >
              <h3 className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-dm flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-zinc-700 dark:text-zinc-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <div className="w-full max-w-6xl mx-auto border-t border-zinc-300/70 dark:border-zinc-800/60" />
    </>
  )
}
