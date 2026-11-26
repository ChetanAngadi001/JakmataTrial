import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Lenis from '@studio-freight/lenis'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, CarFront, Check,
  ChevronDown, Clock3, GraduationCap, Instagram, MapPin, Menu, MessageCircle,
  Phone, Route, ShieldCheck, Sparkles, Star, X, Zap
} from 'lucide-react'

const WHATSAPP_NUMBER = '919000000000' 
const PHONE_DISPLAY = '+91 XXXXX XXXXX' 

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

function SectionLabel({ children, light = false }) {
  return <div className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[.16em] ${light ? 'border-white/20 text-white/75' : 'border-ink/15 text-ink/65'}`}><span className="h-2 w-2 rounded-full bg-tangerine" />{children}</div>
}

// Animated Road Divider
function Road() {
  return (
    <div className="relative h-6 w-full overflow-hidden bg-ink flex items-center">
      <motion.div 
        animate={{ x: [0, -100] }} 
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="flex gap-8 px-4"
      >
        {[...Array(20)].map((_, i) => (
          <div key={i} className="h-1 w-12 bg-white/20 rounded-full" />
        ))}
      </motion.div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [course, setCourse] = useState('Four-wheeler')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [timing, setTiming] = useState('Morning')
  const [message, setMessage] = useState('')
  
  // Refs for Parallax
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })
  
  // Parallax transforms
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  })

  // Sync Framer Motion with Lenis
  lenis.on('scroll', (e) => {
    // This keeps Framer Motion perfectly in sync with Lenis
  })

  function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }

  requestAnimationFrame(raf)

  return () => {
    lenis.destroy()
  }
}, [])

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Jakhmata Motor Driving School, I would like to enquire about driving lessons.')}`
  const navItems = [['Home', '#home'], ['Courses', '#courses'], ['Why us', '#why-us'], ['Contact', '#contact']]

  function submitEnquiry(e) {
    e.preventDefault()
    if (!name.trim() || !/^\d{10}$/.test(phone)) {
      setMessage('Please enter your name and a valid 10-digit mobile number.')
      return
    }
    const text = `Hello Jakhmata Motor Driving School!%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ACourse: ${encodeURIComponent(course)}%0APreferred timing: ${encodeURIComponent(timing)}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer')
    setMessage('Your enquiry is ready in WhatsApp. Please send the message to complete it.')
  }

  return (
    <div className="overflow-x-hidden bg-cream font-sans relative w-full">
      {/* Film Grain Overlay */}

            {/* Top Marquee Bar (Scrolls away) */}
      <div className="bg-ink px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[.2em] text-white sm:text-xs relative z-50">
        Shiroli · Rajgurunagar · Pune District <span className="mx-2 text-tangerine">✳</span> Your road to confidence starts here
      </div>

      {/* CINEMATIC NAVBAR - Fixed to top, Edge-to-Edge */}
      <header className="fixed top-0 left-0 w-full z-[60] border-b border-white/10 bg-gradient-to-b from-ink/90 to-ink/40 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white transition duration-500 group-hover:bg-tangerine group-hover:border-tangerine group-hover:text-ink">
              <CarFront size={20} />
            </span>
            <span className="leading-none">
              <span className="display-font block text-lg font-bold tracking-[-.05em] uppercase">Jakhmata<span className="text-tangerine">.</span></span>
              <span className="mt-1 block text-[8px] font-extrabold tracking-[.25em] text-white/50 uppercase">Motor Driving School</span>
            </span>
          </a>

          {/* Center Nav Links - Elegant Tracking */}
          <nav className="hidden items-center gap-10 md:flex">
            {navItems.map(([label, href]) => (
              <a 
                key={label} 
                href={href} 
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-tangerine relative group"
              >
                {label}
                {/* Underline hover effect */}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-tangerine transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* CTA Button - Cinematic Glow */}
          <div className="hidden md:block">
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 rounded-full border border-tangerine bg-tangerine/10 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-tangerine shadow-[0_0_15px_rgba(255,117,79,0.3)] transition-all duration-300 hover:bg-tangerine hover:text-ink hover:shadow-[0_0_25px_rgba(255,117,79,0.6)]"
            >
              Enquire now <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            aria-label="Toggle navigation" 
            onClick={() => setMenuOpen(!menuOpen)} 
            className="rounded-full bg-white/5 border border-white/10 p-2.5 text-white backdrop-blur-md md:hidden hover:bg-white/10 transition"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-ink/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 md:hidden">
            <div className="flex flex-col gap-6">
              {navItems.map(([label, href]) => (
                <a 
                  onClick={() => setMenuOpen(false)} 
                  key={label} 
                  href={href} 
                  className="text-sm font-bold uppercase tracking-[0.2em] text-white/80 hover:text-tangerine transition"
                >
                  {label}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setMenuOpen(false)}
                className="mt-4 inline-flex justify-center items-center gap-2 rounded-full bg-tangerine px-6 py-3 text-sm font-bold uppercase tracking-widest text-ink shadow-[0_0_20px_rgba(255,117,79,0.4)]"
              >
                Enquire now <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* CINEMATIC HERO SECTION */}
        <section id="home" ref={heroRef} className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden bg-ink pt-24">
          
          {/* Parallax Background Image */}
          <motion.div 
  style={{ y: heroImageY, willChange: 'transform' }} 
  className="absolute inset-0 z-0 h-[120%] w-full pointer-events-none"
>
  <img className="h-full w-full object-cover opacity-60" src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80" alt="Cinematic Car" />
  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
</motion.div>

          {/* Hero Content */}
          <motion.div style={{ y: heroTextY, opacity: heroOpacity }} className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8 text-center flex flex-col items-center pt-20">
            <SectionLabel light>Driving lessons · Shiroli</SectionLabel>
            <h1 className="display-font text-[clamp(3.2rem,8vw,7rem)] font-bold leading-[.94] tracking-[-.075em] text-white">
              GOOD DRIVERS<br />ARE MADE<span className="text-tangerine">.</span>
              <span className="mt-2 block text-white/90">NOT BORN<span className="text-tangerine">!</span></span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg">Learn the skills. Build the confidence. Enjoy the freedom of the road with Jakhmata Motor Driving School.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#courses" className="inline-flex items-center gap-3 rounded-full bg-cobalt px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-cobalt/20 transition hover:-translate-y-1 hover:bg-white hover:text-ink">Explore courses <ArrowUpRight size={17} /></a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white hover:text-ink"><MessageCircle size={17} /> Talk to us</a>
            </div>
          </motion.div>
        </section>

        <Road />

        {/* WHY US SECTION (Upgraded Grid) */}
        <section id="why-us" className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
          <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full border-[50px] border-white/5" />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8 relative z-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
              <SectionLabel light>Why learn with us?</SectionLabel>
              <h2 className="display-font text-5xl font-bold leading-[.98] tracking-[-.06em] sm:text-6xl">MORE THAN<br />JUST <span className="text-tangerine">DRIVING.</span></h2>
              <p className="mt-6 max-w-sm leading-7 text-white/60">Learning to drive is a big milestone. We believe the experience should feel clear, supportive and focused on safe driving habits.</p>
              <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-tangerine px-5 py-3 font-extrabold text-ink transition hover:scale-105">Let's get started <ArrowUpRight size={17} /></a>
            </motion.div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [ShieldCheck,'Safety-minded learning','Build awareness and responsible road habits.','bg-cobalt text-white'],
                [GraduationCap,'Step-by-step guidance','Understand the basics before moving ahead.','bg-tangerine text-ink'],
                [Clock3,'Convenient scheduling','Ask about available lesson timings.','bg-periwinkle text-ink'],
                [CarFront,'Practical experience','Learn vehicle control through guided practice.','bg-white text-ink'],
              ].map(([Icon,title,desc,style],i) => (
                <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * 0.1 }}
                  whileHover={{ y:-5 }} 
                  key={title} 
                  className={`${style} rounded-3xl p-6 sm:p-7 shadow-2xl`}
                >
                  <Icon size={32} />
                  <h3 className="display-font mt-8 text-2xl font-bold leading-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-6 opacity-80">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* COURSES SECTION */}
        <section id="courses" className="mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end mb-16">
            <div><SectionLabel>Choose your starting point</SectionLabel><h2 className="display-font max-w-xl text-5xl font-bold leading-[.98] tracking-[-.06em] sm:text-6xl">FIND YOUR<br /><span className="text-cobalt">DRIVING FLOW.</span></h2></div>
            <p className="max-w-sm text-sm leading-6 text-ink/60">Explore the training options available at Jakhmata. Contact us to confirm current courses, fees and lesson schedules.</p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="group relative overflow-hidden rounded-[2rem] bg-ink shadow-cinematic h-[500px]">
              <img className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-50" src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1100&q=85" alt="Modern car" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <span className="self-start rounded-full bg-tangerine px-4 py-2 text-[10px] font-black uppercase tracking-widest text-ink mb-4">Course 01</span>
                <div className="flex items-center justify-between"><h3 className="display-font text-4xl font-bold">Four-wheeler</h3><CarFront size={32} /></div>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/80">Build familiarity with vehicle controls, steering, turning, parking and road awareness through guided practice.</p>
                <a href="#contact" onClick={() => setCourse('Four-wheeler')} className="mt-6 inline-flex items-center gap-2 font-extrabold text-tangerine hover:text-white transition">Enquire about this course <ArrowUpRight size={17} /></a>
              </div>
            </motion.article>

            <motion.article initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="group relative overflow-hidden rounded-[2rem] bg-ink shadow-cinematic h-[500px]">
              <img className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-50" src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1100&q=85" alt="Motorcycle" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <span className="self-start rounded-full bg-white px-4 py-2 text-[10px] font-black uppercase tracking-widest text-ink mb-4">Course 02</span>
                <div className="flex items-center justify-between"><h3 className="display-font text-4xl font-bold">Two-wheeler</h3><Route size={32} /></div>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/80">Ask about learning balance, safe handling, turning and essential road awareness for two-wheelers.</p>
                <a href="#contact" onClick={() => setCourse('Two-wheeler')} className="mt-6 inline-flex items-center gap-2 font-extrabold text-tangerine hover:text-white transition">Enquire about this course <ArrowUpRight size={17} /></a>
              </div>
            </motion.article>
          </div>
        </section>

        {/* QUOTE SECTION */}
        <section className="bg-tangerine py-20 sm:py-28 relative overflow-hidden">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 text-center lg:px-8 relative z-10">
            <h2 className="display-font max-w-4xl text-4xl font-bold leading-tight tracking-[-.06em] sm:text-6xl text-ink">THE BEST WAY TO LEARN IS TO <span className="text-white">GET STARTED.</span></h2>
            <a href="#contact" className="mt-4 inline-flex items-center gap-3 rounded-full bg-ink px-8 py-5 text-lg font-extrabold text-white transition hover:scale-105 hover:bg-white hover:text-ink shadow-2xl">Talk to Jakhmata <ArrowUpRight size={20} /></a>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8">
          <div className="grid overflow-hidden rounded-[2.5rem] bg-white shadow-cinematic lg:grid-cols-[.9fr_1.1fr] border border-ink/5">
            <div className="relative flex flex-col justify-between overflow-hidden p-7 bg-ink text-white sm:p-10 lg:p-12">
              <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full border-[45px] border-cobalt/20" />
              <div className="relative"><SectionLabel light>Let's hit the road</SectionLabel><h2 className="display-font text-5xl font-bold leading-[.98] tracking-[-.06em] sm:text-6xl">YOUR NEXT<br />CHAPTER IS<br /><span className="text-tangerine">IN DRIVE.</span></h2><p className="mt-6 max-w-sm leading-7 text-white/60">Have a question about lessons? Send an enquiry and the school can get back to you.</p></div>
              <div className="relative mt-12 space-y-4 text-sm text-white/75">
                <p className="flex items-center gap-3"><MapPin className="text-tangerine" size={18} /> Shiroli, Rajgurunagar, Pune district</p>
                <p className="flex items-center gap-3"><Phone className="text-tangerine" size={18} /> {PHONE_DISPLAY}</p>
                <p className="flex items-center gap-3"><MessageCircle className="text-tangerine" size={18} /> WhatsApp enquiries welcome</p>
              </div>
            </div>
            <div className="p-7 sm:p-10 lg:p-12">
              <h3 className="display-font text-3xl font-bold tracking-tight text-ink">Let's get you moving.</h3><p className="mt-2 text-sm text-ink/55">Fill in a few details to start your enquiry.</p>
              <form onSubmit={submitEnquiry} className="mt-8 space-y-5">
                <div><label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-ink/65">Your name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name" className="w-full rounded-xl border border-ink/15 bg-cream/50 px-4 py-3.5 text-sm outline-none transition focus:border-cobalt focus:ring-4 focus:ring-cobalt/10" /></div>
                <div><label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-ink/65">Mobile number</label><input value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,'').slice(0,10))} inputMode="numeric" placeholder="10-digit mobile number" className="w-full rounded-xl border border-ink/15 bg-cream/50 px-4 py-3.5 text-sm outline-none transition focus:border-cobalt focus:ring-4 focus:ring-cobalt/10" /></div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-ink/65">Course</label><div className="relative"><select value={course} onChange={e=>setCourse(e.target.value)} className="w-full appearance-none rounded-xl border border-ink/15 bg-cream/50 px-4 py-3.5 text-sm outline-none focus:border-cobalt"><option>Four-wheeler</option><option>Two-wheeler</option><option>Need guidance</option></select><ChevronDown className="pointer-events-none absolute right-4 top-4 text-ink/50" size={16}/></div></div>
                  <div><label className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-ink/65">Preferred time</label><div className="relative"><select value={timing} onChange={e=>setTiming(e.target.value)} className="w-full appearance-none rounded-xl border border-ink/15 bg-cream/50 px-4 py-3.5 text-sm outline-none focus:border-cobalt"><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Flexible</option></select><ChevronDown className="pointer-events-none absolute right-4 top-4 text-ink/50" size={16}/></div></div>
                </div>
                {message && <p role="status" className="rounded-xl bg-periwinkle p-3 text-xs font-semibold text-cobalt">{message}</p>}
                <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-full bg-cobalt px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-cobalt/20 transition hover:-translate-y-0.5 hover:bg-ink">Send enquiry on WhatsApp <ArrowUpRight size={18}/></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink px-5 pb-8 pt-4 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 py-12 sm:flex-row sm:items-center border-b border-white/10">
            <div><p className="display-font text-2xl font-bold tracking-[-.07em]">JAKHMATA<span className="text-tangerine">.</span></p><p className="mt-1 text-[10px] font-extrabold uppercase tracking-[.18em] text-white/50">Motor Driving School</p></div>
            <p className="max-w-sm text-sm leading-6 text-white/55">Helping learners take their next step towards safer, more confident driving in Shiroli and nearby areas.</p>
            <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp Jakhmata" className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-tangerine text-ink transition hover:rotate-12"><MessageCircle size={21}/></a>
          </div>
          <div className="flex flex-col justify-between gap-2 pt-6 text-[11px] text-white/40 sm:flex-row"><span>© {new Date().getFullYear()} Jakhmata Motor Driving School.</span><span>Made for the road ahead. <span className="text-tangerine">✳</span></span></div>
        </div>
      </footer>
    </div>
  )
}

export default App