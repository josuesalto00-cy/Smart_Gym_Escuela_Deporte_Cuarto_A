import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { APP_NAME, APP_LOGO_URL } from "../config"
import {
  Dumbbell,
  Play,
  Target,
  TrendingUp,
  Apple,
  Users,
  BarChart3,
  Clock,
  Zap,
  Heart,
  Flame,
  ChevronRight,
  Globe,
  MessageCircle,
  Video,
  Mail,
  Home,
  Sparkles,
} from "lucide-react"
import styles from "./Landing.module.css"

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, visible }
}

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const { ref, visible } = useInView()
  return (
    <div
      ref={ref}
      className={`${styles.fadeUp} ${visible ? styles.fadeUpVisible : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

const benefits = [
  {
    icon: Target,
    title: "Rutinas personalizadas",
    description:
      "Crea y adapta planes de entrenamiento según tus objetivos, nivel y disponibilidad de tiempo.",
  },
  {
    icon: TrendingUp,
    title: "Seguimiento del progreso",
    description:
      "Visualiza tu evolución con gráficos detallados, métricas de rendimiento y registros históricos.",
  },
  {
    icon: Apple,
    title: "Planes de nutrición",
    description:
      "Recibe recomendaciones alimentarias personalizadas para potenciar tu rendimiento y recuperación.",
  },
  {
    icon: Users,
    title: "Comunidad y desafíos",
    description:
      "Compite, comparte logros y mantente motivado junto a miles de usuarios que comparten tus metas.",
  },
]

const advantages = [
  "Gestión integral de entrenamiento",
  "Estadísticas en tiempo real",
  "Seguimiento de objetivos",
  "Diseño intuitivo y elegante",
  "Compatible con cualquier dispositivo",
]

const navLinks = [
  { label: "Inicio", href: "#hero", icon: Home },
  { label: "Características", href: "#benefits", icon: Sparkles },
  { label: "Planes", href: "#why", icon: Target },
  { label: "Contacto", href: "#footer", icon: Mail },
]

export default function Landing() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className={styles.landing}>
      {/* ── Navbar ── */}
      <header
        className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}
      >
        <div className={styles.navContainer}>
          <Link to="/" className={styles.navLogo}>
            <img src={APP_LOGO_URL} alt={APP_NAME} className={styles.navLogoImg} />
            <span>{APP_NAME}</span>
          </Link>

          <nav className={styles.navLinks}>
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <a key={link.href} href={link.href} className={styles.navLink}>
                  <Icon size={16} />
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className={styles.navActions}>
            <Link to="/login" className={styles.btnOutline}>
              Ingresar
            </Link>
            <Link to="/login" className={styles.btnPrimary}>
              Registrarse
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className={styles.mobileBottomNav}>
        {navLinks.map((link) => {
          const Icon = link.icon
          return (
            <a key={link.href} href={link.href} className={styles.mobileBottomLink}>
              <Icon size={20} />
              <span>{link.label}</span>
            </a>
          )
        })}
      </nav>

      {/* ── Hero Section ── */}
      <section id="hero" className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <AnimatedSection className={styles.heroBadge}>
              <Zap size={14} />
              <span>Plataforma #1 para tu fitness</span>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <h1 className={styles.heroTitle}>
                Entrena más inteligente.
                <br />
                <span className={styles.heroTitleAccent}>Vive más fuerte.</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className={styles.heroDescription}>
                {APP_NAME} te ayuda a gestionar tus entrenamientos, nutrición y
                progreso físico desde una sola plataforma. Todo lo que necesitas
                para alcanzar tu mejor versión.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={300} className={styles.heroButtons}>
              <Link to="/login" className={styles.btnPrimaryLg}>
                Comenzar ahora
                <ChevronRight size={18} />
              </Link>
              <button className={styles.btnOutlineLg}>
                <Play size={18} />
                Ver demostración
              </button>
            </AnimatedSection>

            <AnimatedSection delay={400} className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>10K+</span>
                <span className={styles.heroStatLabel}>Usuarios activos</span>
              </div>
              <div className={styles.heroStatDivider} />
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>500+</span>
                <span className={styles.heroStatLabel}>Rutinas disponibles</span>
              </div>
              <div className={styles.heroStatDivider} />
              <div className={styles.heroStat}>
                <span className={styles.heroStatNumber}>4.9</span>
                <span className={styles.heroStatLabel}>Calificación media</span>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={200} className={styles.heroVisual}>
            <div className={styles.heroImageWrapper}>
              <div className={styles.heroImagePlaceholder}>
                <Dumbbell size={80} strokeWidth={1.2} />
                <span className={styles.heroImageLabel}>Tu gimnasio inteligente</span>
              </div>

              {/* Floating cards */}
              <div className={`${styles.floatingCard} ${styles.floatCard1}`}>
                <Flame size={18} className={styles.floatIconFlame} />
                <div>
                  <span className={styles.floatValue}>486</span>
                  <span className={styles.floatLabel}>Calorías</span>
                </div>
              </div>

              <div className={`${styles.floatingCard} ${styles.floatCard2}`}>
                <Dumbbell size={18} className={styles.floatIconDumbbell} />
                <div>
                  <span className={styles.floatValue}>12</span>
                  <span className={styles.floatLabel}>Entrenamientos</span>
                </div>
              </div>

              <div className={`${styles.floatingCard} ${styles.floatCard3}`}>
                <TrendingUp size={18} className={styles.floatIconTrend} />
                <div>
                  <span className={styles.floatValue}>+23%</span>
                  <span className={styles.floatLabel}>Progreso</span>
                </div>
              </div>

              <div className={`${styles.floatingCard} ${styles.floatCard4}`}>
                <Heart size={18} className={styles.floatIconHeart} />
                <div>
                  <span className={styles.floatValue}>72</span>
                  <span className={styles.floatLabel}>BPM</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section id="benefits" className={styles.section}>
        <div className={styles.sectionContainer}>
          <AnimatedSection className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Características</span>
            <h2 className={styles.sectionTitle}>
              Todo lo que necesitas para
              <br />
              <span className={styles.sectionTitleAccent}>alcanzar tu mejor versión</span>
            </h2>
            <p className={styles.sectionDescription}>
              Herramientas potentes diseñadas para ayudarte a entrenar mejor,
              comer mejor y vivir mejor.
            </p>
          </AnimatedSection>

          <div className={styles.benefitsGrid}>
            {benefits.map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 100}>
                <div className={styles.benefitCard}>
                  <div className={styles.benefitIcon}>
                    <b.icon size={24} />
                  </div>
                  <h3 className={styles.benefitTitle}>{b.title}</h3>
                  <p className={styles.benefitDescription}>{b.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why {APP_NAME} ── */}
      <section id="why" className={styles.sectionAlt}>
        <div className={styles.sectionContainer}>
          <div className={styles.whyGrid}>
            <AnimatedSection className={styles.whyVisual}>
              <div className={styles.whyImageWrapper}>
                <div className={styles.whyImagePlaceholder}>
                  <BarChart3 size={64} strokeWidth={1.2} />
                  <span className={styles.whyImageLabel}>Panel de estadísticas</span>
                </div>
                <div className={`${styles.whyBadge}`}>
                  <Clock size={16} />
                  <span>En tiempo real</span>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={150} className={styles.whyContent}>
              <span className={styles.sectionTag}>¿Por qué {APP_NAME}?</span>
              <h2 className={styles.sectionTitle}>
                La plataforma que se adapta
                <br />
                <span className={styles.sectionTitleAccent}>a tu estilo de vida</span>
              </h2>
              <p className={styles.sectionDescription}>
                Diseñada para ser la única app de fitness que necesitarás. Desde
                principiante hasta atleta profesional.
              </p>

              <ul className={styles.advantagesList}>
                {advantages.map((adv, i) => (
                  <li key={i} className={styles.advantageItem}>
                    <div className={styles.advantageCheck}>
                      <Zap size={14} />
                    </div>
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>

              <Link to="/login" className={styles.btnPrimaryLg}>
                Descubre más
                <ChevronRight size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.ctaSection}>
        <div className={styles.sectionContainer}>
          <AnimatedSection className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>
              Empieza hoy tu
              <br />
              transformación física.
            </h2>
            <p className={styles.ctaDescription}>
              Únete a miles de personas que ya están alcanzando sus objetivos
              con {APP_NAME}. Sin tarjeta de crédito, sin compromiso.
            </p>
            <Link to="/login" className={styles.btnWhiteLg}>
              Crear cuenta gratis
              <ChevronRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer id="footer" className={styles.footer}>
        <div className={styles.sectionContainer}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <Link to="/" className={styles.navLogo}>
                <img src={APP_LOGO_URL} alt={APP_NAME} className={styles.navLogoImg} />
                <span>{APP_NAME}</span>
              </Link>
              <p className={styles.footerTagline}>
                Entrena más inteligente. Vive más fuerte.
              </p>
              <div className={styles.footerSocial}>
                <a href="#" aria-label="Instagram" className={styles.socialLink}>
                  <Globe size={18} />
                </a>
                <a href="#" aria-label="Twitter" className={styles.socialLink}>
                  <MessageCircle size={18} />
                </a>
                <a href="#" aria-label="YouTube" className={styles.socialLink}>
                  <Video size={18} />
                </a>
              </div>
            </div>

            <div className={styles.footerLinks}>
              <h4 className={styles.footerLinksTitle}>Producto</h4>
              <a href="#benefits" className={styles.footerLink}>Características</a>
              <a href="#why" className={styles.footerLink}>¿Por qué {APP_NAME}?</a>
              <a href="#" className={styles.footerLink}>Precios</a>
            </div>

            <div className={styles.footerLinks}>
              <h4 className={styles.footerLinksTitle}>Legal</h4>
              <a href="#" className={styles.footerLink}>Política de privacidad</a>
              <a href="#" className={styles.footerLink}>Términos y condiciones</a>
              <a href="#" className={styles.footerLink}>Cookies</a>
            </div>

            <div className={styles.footerLinks}>
              <h4 className={styles.footerLinksTitle}>Contacto</h4>
              <a href="mailto:hola@smartgym.com" className={styles.footerLink}>
                <Mail size={14} />
                hola@smartgym.com
              </a>
              <a href="#" className={styles.footerLink}>Centro de ayuda</a>
              <a href="#" className={styles.footerLink}>Soporte</a>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} {APP_NAME}. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
