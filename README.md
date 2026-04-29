# VectorPrime.dev — Full Stack Developer Portfolio

A modern, animated single-page portfolio website for Victor Efemena Nwachukwu. Built with React, Vite, TailwindCSS v4, and Framer Motion.

**Live Demo:** [VectorPrime.dev](https://vectorprime.vercel.app)

## 🚀 Features

- **Smooth Animations** — Scroll-triggered reveals, typewriter hero effect, floating elements, staggered animations
- **Responsive Design** — Optimized for mobile (375px), tablet (768px), and desktop (1280px+)
- **Dark/Light Mode** — Toggle between color schemes with persistent state
- **Section Navigation** — Smooth scroll navigation between Hero, About, Skills, Projects, Contact
- **Project Showcase** — Featured project spotlight with tech stack and GitHub/Live links
- **Contact Form** — Direct mailto integration with success confirmation
- **Modern Tech Stack** — React 19, Vite, TailwindCSS v4 (CSS-first), Framer Motion, react-scroll, react-icons

## 📋 Tech Stack

**Core:**
- React 19.2.5
- Vite 8.0.10
- TailwindCSS 4.2.4 (CSS-first configuration)

**Animations & Interactions:**
- Framer Motion 12.38.0 (scroll reveals, stagger effects, hover animations)
- react-scroll 1.9.3 (smooth page navigation)

**UI & Icons:**
- react-icons 5.6.0 (Feather & Heroicons)

**Development:**
- pnpm (package manager)
- ESLint (code quality)

**Fonts:**
- Google Fonts: Syne (headings), DM Sans (body)

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- pnpm 8.0+

### Setup

1. **Clone the repository**
	```bash
	git clone <repository-url>
	cd victor-portfolio
	```

2. **Install dependencies with pnpm** (not npm)
	```bash
	pnpm install
	```

3. **Start development server**
	```bash
	pnpm dev
	```
	The site will be available at `http://localhost:5173`

## 📦 Available Commands

```bash
# Development server with HMR
pnpm dev

# Production build
pnpm build

# Preview production build locally
pnpm preview

# Run ESLint
pnpm lint
```

## 📁 Project Structure

```
victor-portfolio/
├── public/                    # Static assets
│   ├── cv.pdf                # Resume download
│   ├── passport.jpg          # Profile photo
│   ├── favicon.svg           # Browser tab icon
│   └── projects/             # Project screenshots (folder for future use)
├── src/
│   ├── components/           # React components
│   │   ├── Navbar.jsx        # Fixed header with scroll blur, mobile menu, dark mode toggle
│   │   ├── Hero.jsx          # Full-screen intro with typewriter effect
│   │   ├── About.jsx         # Profile section with photo and stats
│   │   ├── Skills.jsx        # Tech stack organized by category
│   │   ├── Projects.jsx      # Featured project + project grid
│   │   ├── Contact.jsx       # Contact cards and form
│   │   └── Footer.jsx        # Footer with social links and back-to-top
│   ├── data/
│   │   └── projects.js       # Project data array
│   ├── App.jsx               # Root component with dark mode state
│   ├── index.css             # Global styles + TailwindCSS v4 configuration
│   ├── main.jsx              # React DOM render entry
│   └── assets/               # Component-specific assets
├── index.html                # HTML entry point with SEO meta tags
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # TailwindCSS configuration (if needed for advanced customization)
├── eslint.config.js          # ESLint rules
├── package.json              # Dependencies and scripts
├── pnpm-lock.yaml            # Dependency lock file (use pnpm instead of npm)
└── README.md                 # This file
```

## 🎨 Customization

### Update Personal Information

1. **Navbar/Footer Branding** — Edit [src/components/Navbar.jsx](src/components/Navbar.jsx) and [src/components/Footer.jsx](src/components/Footer.jsx)

2. **About Section** — Modify [src/components/About.jsx](src/components/About.jsx)
	- Replace `/passport.jpg` with your photo in the `imageSrc` variable
	- Update stats (Years, Projects, Clients, Code Lines)

3. **Hero Section** — Update [src/components/Hero.jsx](src/components/Hero.jsx)
	- Edit `words` array for typewriter effect
	- Modify email in CV download link

4. **Skills** — Edit [src/components/Skills.jsx](src/components/Skills.jsx)
	- Update `skillCategories` array with your tech stack

5. **Projects** — Modify [src/data/projects.js](src/data/projects.js)
	- Add/remove projects from the array
	- Set `featured: true` for project to appear in featured section
	- Update `image` paths (point to `/projects/` folder)

6. **Contact** — Update [src/components/Contact.jsx](src/components/Contact.jsx)
	- Modify email address and social media links

### Customize Colors & Fonts

Edit [src/index.css](src/index.css) to adjust the color scheme:

```css
@theme {
  --color-base: #09090b;           /* Dark background */
  --color-base-light: #f8fafc;     /* Light background */
  --color-cyan-400: #06b6d4;       /* Accent color */
  --font-syne: 'Syne', sans-serif; /* Heading font */
  --font-dm: 'DM Sans', sans-serif; /* Body font */
}
```

To use different Google Fonts, update the `@import` URLs in [src/index.css](src/index.css):
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap');
```

### Update Meta Tags & SEO

Edit [index.html](index.html) to update:
- `<title>` — Page title
- `<meta name="description">` — SEO description
- `<meta name="keywords">` — Relevant keywords
- Open Graph tags for social media previews

## 🎬 Animation Details

### Scroll Reveals
- All sections fade in and slide up when scrolling into view
- Triggered with `whileInView` from Framer Motion
- Margin: -80px (starts revealing slightly before fully in viewport)

### Typewriter Effect
- Hero section cycles through 3 words every 2500ms
- 300ms fade transitions between words

### Staggered Animations
- Child elements appear with 100ms delays for smooth cascade effect
- Used in Skills, Projects, and Contact sections

### Hover Effects
- Buttons scale up 1.04 with smooth easing
- Project cards lift up (-4px) on hover
- Social icons scale 1.2 on hover

## 📱 Responsive Breakpoints

- **Mobile** — 375px: Stack layout, hamburger menu, single-column grids
- **Tablet** — 768px (md): 2-column grids, adjusted spacing
- **Desktop** — 1280px (lg): 3-column grids, full features

The portfolio uses TailwindCSS responsive prefixes:
- `md:` — 768px and up
- `lg:` — 1280px and up
- `sm:` — 640px and up

## 🔧 Configuration

### Vite Configuration
The project uses [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) for fast refresh and [@tailwindcss/vite](https://tailwindcss.com/) for CSS-first TailwindCSS v4 support.

See [vite.config.js](vite.config.js) for details.

### TailwindCSS v4 (CSS-First)
No `tailwind.config.js` needed. All configuration is in [src/index.css](src/index.css) using:
- `@theme` — Custom color tokens and font families
- `@layer` — Global base styles
- `@keyframes` — Custom animations (float, blink)
- `@variant` — Custom responsive variants

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Vercel auto-detects Vite and deploys automatically
4. Set custom domain in Vercel settings

### Environment Variables
No environment variables required for basic deployment. If you add backend services, create a `.env.local` file:

```env
VITE_API_URL=https://your-api.com
```

## 🔐 Security

- All external links use `rel="noopener noreferrer"` for safety
- Contact form uses `mailto:` links (no backend storage)
- Static site — no server-side vulnerabilities

## 📈 Performance

- **Fast Build** — Vite builds in ~877ms
- **Optimized Assets** — Images use fallback placeholders
- **Smooth Animations** — GPU-accelerated transforms and opacity changes
- **No Dependencies** — Minimal third-party libraries

## 🤝 Contributing

Feel free to fork and customize this portfolio for your own use!

## 📄 License

This project is open source and available under the MIT License.

## 📞 Contact

Questions or suggestions? Reach out:
- **Email** — nwachukwuvictor2008@gmail.com 
- **GitHub** — [github.com/DvectorPrime](https://github.com/dVectorPrime)
- **LinkedIn** — [linkedin.com/in/victor-nwachukwu-prime](https://linkedin.com/in/victor-nwachukwu-prime)
