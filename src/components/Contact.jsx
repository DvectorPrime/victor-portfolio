import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import { HiOutlineMail } from 'react-icons/hi'

const contactMethods = [
  {
    icon: HiOutlineMail,
    label: 'Email Me',
    value: 'nwachukwuvictor2008@gmail.com',
    href: 'mailto:nwachukwuvictor2008@gmail.com',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'DvectorPrime',
    href: 'https://github.com/DvectorPrime',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'victor-nwachukwu-prime',
    href: 'https://www.linkedin.com/in/victor-nwachukwu-prime',
  },
]

const staggerParent = {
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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) return
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    )
    window.open(
      `mailto:nwachukwuvictor2008@gmail.com?subject=${subject}&body=${body}`,
    )
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-16 md:py-24 px-6 md:px-12 lg:px-24 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-80px' }}
      >
        <p className="text-cyan-400 text-sm font-mono tracking-widest text-center">// contact</p>
        <h2
          className="font-syne text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 text-center mt-2"
        >
          Let&apos;s Build Something Together.
        </h2>
        <p className="font-dm text-zinc-600 dark:text-zinc-400 text-center mt-3 max-w-lg mx-auto">
          I&apos;m currently open to full-time roles, internships, and freelance work.
          Have an idea or a project in mind? Let&apos;s talk.
        </p>
      </motion.div>

      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12"
      >
        {contactMethods.map((method) => {
          const Icon = method.icon

          return (
            <motion.a
              key={method.label}
              variants={staggerChild}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 text-center flex flex-col items-center gap-3 hover:border-cyan-400/50 transition-colors duration-300"
            >
              <Icon className="text-cyan-400" size={28} />
              <p className="font-dm text-zinc-500 text-xs uppercase tracking-widest">
                {method.label}
              </p>
              <p className="font-dm text-zinc-700 dark:text-zinc-300 text-sm font-medium break-all">
                {method.value}
              </p>
            </motion.a>
          )
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
        viewport={{ once: true, margin: '-80px' }}
        className="bg-white/95 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 md:p-8 mt-8"
      >
        {submitted ? (
          <div className="text-center flex flex-col items-center gap-3">
            <p className="font-syne text-cyan-400 font-medium text-lg">
              ✦ Message sent! I&apos;ll be in touch soon.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="font-dm text-zinc-500 text-sm hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
            >
              Send another
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="font-dm w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl p-3 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-colors text-sm"
            />

            <input
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="font-dm w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl p-3 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-colors text-sm"
            />

            <textarea
              rows={4}
              placeholder="Tell me about your project or opportunity..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="font-dm w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl p-3 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-colors text-sm resize-none"
            />

            <motion.button
              type="button"
              onClick={handleSubmit}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-cyan-400 text-black font-semibold rounded-xl py-3 hover:bg-cyan-300 transition-colors flex items-center justify-center gap-2"
            >
              Send Message
              <FiSend />
            </motion.button>
          </div>
        )}
      </motion.div>
    </section>
  )
}
