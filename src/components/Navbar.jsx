import { useEffect, useState } from 'react'
import { Link } from 'react-scroll'
import { AnimatePresence, motion } from 'framer-motion'
import { HiMenuAlt3, HiMoon, HiSun, HiX } from 'react-icons/hi'

const navItems = [
  { label: 'About', to: 'about' },
  { label: 'Skills', to: 'skills' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact', to: 'contact' },
]

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = (event) => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setMobileOpen(false)
  }

  const navLinkClass =
    "relative cursor-pointer font-medium text-zinc-600 dark:text-zinc-400 hover:text-cyan-400 transition-colors text-sm after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-24 py-4 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 shadow-lg' : 'bg-transparent'
        }`}
      >
        <a
          href="#top"
          onClick={scrollToTop}
          className="text-xl font-bold tracking-tight font-syne"
        >
          <span className="text-zinc-900 dark:text-zinc-100">VectorPrime</span>
          <span className="text-cyan-400">.</span>
          <span className="text-zinc-900 dark:text-zinc-100">dev</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth={true}
              duration={500}
              offset={-70}
              className={`${navLinkClass} font-dm`}
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={toggleDarkMode}
            className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-400 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <HiSun className="text-xl" /> : <HiMoon className="text-xl" />}
          </button>

          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-70}
            className="font-dm cursor-pointer bg-cyan-400 text-black text-sm font-semibold px-4 py-2 rounded-full hover:bg-cyan-300 transition-colors"
          >
            Hire Me
          </Link>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="text-zinc-600 dark:text-zinc-400 hover:text-cyan-400 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <HiSun className="text-2xl" /> : <HiMoon className="text-2xl" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="text-zinc-900 dark:text-zinc-100"
            aria-label="Open menu"
          >
            <HiMenuAlt3 className="text-2xl" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white dark:bg-zinc-950 flex flex-col items-center justify-center gap-8"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-6 text-zinc-900 dark:text-zinc-100"
              aria-label="Close menu"
            >
              <HiX className="text-3xl" />
            </button>

            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth={true}
                duration={500}
                offset={-70}
                onClick={() => setMobileOpen(false)}
                className="font-dm cursor-pointer text-2xl font-medium text-zinc-800 dark:text-zinc-200 hover:text-cyan-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
