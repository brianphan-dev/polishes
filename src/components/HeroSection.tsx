import { motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Car,
  Check,
  Clock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SWATCH_THEMES } from '../data/salonData';
import {
  openBookingModal,
  setSwatchTheme,
  usePolishesStore,
} from '../lib/store';

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Autoclave Sterilized',
    detail: 'Sealed pouches opened fresh',
  },
  {
    icon: Sparkles,
    title: '100% Single-Use Files & Liners',
    detail: 'Never reused between guests',
  },
  {
    icon: Car,
    title: 'Free Greenleigh Parking',
    detail: 'Steps from Suite 105 entrance',
  },
  {
    icon: Clock,
    title: 'Walk-Ins Welcomed',
    detail: 'Mon–Sat · Appointments & walk-ins',
  },
] as const;

export default function HeroSection() {
  const { swatch } = usePolishesStore();
  const activeTheme =
    SWATCH_THEMES.find((theme) => theme.id === swatch) ?? SWATCH_THEMES[0];

  return (
    <section
      aria-label="Polishes Nail & Spa introduction"
      className="relative overflow-hidden bg-[#F8F4EE]"
    >
      {/* Subtle Studio Ambient Glow Tied to Live Polish Swatch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full blur-3xl opacity-65 transition-colors duration-500"
        style={{ backgroundColor: 'var(--accent-glow)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            {/* Location Eyebrow */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#231B17]/12 bg-[#FDFBF7]/90 px-3.5 py-1.5">
              <span
                className="h-2 w-2 rounded-full transition-colors duration-300"
                style={{ backgroundColor: 'var(--accent-solid)' }}
                aria-hidden="true"
              />
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#564840]">
                Greenleigh at Crossroads · Middle River, MD
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="mt-6 font-editorial text-[2.75rem] leading-[1.03] sm:text-6xl lg:text-[3.85rem] xl:text-[4.35rem] font-normal tracking-[-0.015em] text-[#231B17]">
              Quiet Luxury Nail Care,{' '}
              <span className="italic text-[var(--accent-deep)]">
                Crafted Without Compromise.
              </span>
            </h1>

            {/* Modern Studio Subcopy */}
            <p className="mt-5 max-w-xl text-[15.5px] sm:text-[17px] leading-[1.68] text-[#564840]">
              An unhurried, sunlit nail &amp; botanical spa sanctuary for{' '}
              <span className="font-medium text-[#231B17]">
                Structured BIAB, Aprés Gel-X, Russian Manicures, MMA-Free
                Acrylics, and Herbal Pedicures
              </span>
              —rooted in hospital-grade hygiene and honest neighborhood rates.
            </p>

            {/* Transparent Neighborhood Pricing Strip */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-[#231B17]/10 bg-[#FDFBF7] px-4 py-2.5 shadow-[0_2px_10px_rgba(35,27,23,0.03)]">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-deep)] font-medium">
                Studio Rates
              </span>
              <span className="h-3.5 w-[1px] bg-[#231B17]/15" aria-hidden="true" />
              <span className="font-mono text-[12px] sm:text-[12.5px] text-[#231B17]">
                Gel $40 · BIAB $55 · Gel-X $65 · Pedis from $38
              </span>
            </div>

            {/* Interactive Polish-Swatch Theme Switcher */}
            <div className="mt-7 rounded-2xl border border-[#231B17]/10 bg-[#FDFBF7]/90 p-4 sm:p-4.5 max-w-lg">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#564840]">
                  Try a Studio Shade
                </span>
                <span className="text-[13px] font-medium text-[#231B17]">
                  {activeTheme.name}{' '}
                  <span className="font-normal text-[#564840]">
                    — {activeTheme.subtitle}
                  </span>
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Try a studio polish shade theme"
                className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3"
              >
                {SWATCH_THEMES.map((theme) => {
                  const isSelected = theme.id === swatch;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={`${theme.name} — ${theme.subtitle}`}
                      onClick={() => setSwatchTheme(theme.id)}
                      className="group relative flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 cursor-pointer"
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-swatch-ring"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full border-2"
                          style={{ borderColor: theme.ringHex }}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#231B17]/20 shadow-[0_4px_10px_rgba(35,27,23,0.18)]"
                        style={{
                          backgroundColor: theme.hex,
                          backgroundImage:
                            'radial-gradient(circle at 30% 26%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.14) 36%, rgba(0,0,0,0.08) 100%)',
                        }}
                      >
                        {isSelected && (
                          <Check
                            className="h-3.5 w-3.5 text-[#FDFBF7] drop-shadow-xs"
                            strokeWidth={2.75}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Editorial CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[var(--accent-deep)] px-7 text-[14px] font-semibold tracking-[0.02em] text-[#FDFBF7] shadow-[0_8px_20px_rgba(35,27,23,0.14)] transition-colors duration-250 hover:bg-[#231B17] cursor-pointer"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </button>

              <a
                href="#studio-concierge"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#231B17]/20 bg-[#FDFBF7] px-6 text-[14px] font-medium text-[#231B17] transition-colors hover:border-[var(--accent-deep)] hover:bg-[#F1EAE0]"
              >
                <span>Build Your Nail Brief</span>
              </a>

              <a
                href="#lookbook"
                className="group inline-flex min-h-[48px] items-center gap-1.5 px-3 text-[14px] font-medium text-[#231B17] transition-colors hover:text-[var(--accent-deep)]"
              >
                <span className="underline decoration-[#231B17]/30 underline-offset-4 group-hover:decoration-[var(--accent-deep)]">
                  Browse Lookbook
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Architectural Photograph Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative lg:col-span-6 xl:col-span-6"
          >
            {/* Offset Accent Linen Mat */}
            <div
              aria-hidden="true"
              className="accent-soft-bg absolute -bottom-3 -right-2 sm:-bottom-4 sm:-right-4 h-full w-full rounded-[2rem] sm:rounded-[2.5rem] border border-[#231B17]/8"
            />

            {/* Framed Editorial Photograph */}
            <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-[#231B17]/12 bg-[#E5DBC9] shadow-[0_24px_60px_rgba(35,27,23,0.12)]">
              <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4.9] w-full">
                <img
                  src="/images/hero-hands.jpg"
                  alt="Sunlit manicured hands with glazed oat-milk almond nails resting on warm travertine stone at Polishes Nail & Spa"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[45%_50%]"
                />
              </div>

              {/* Subtle Top & Bottom Framing Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231B17]/35 via-transparent to-[#231B17]/12"
              />

              {/* Floating Clean Standard Pill (Top-Left) */}
              <div className="absolute left-3.5 top-3.5 sm:left-5 sm:top-5 flex items-center gap-2.5 rounded-full border border-[#231B17]/10 bg-[#FDFBF7]/94 px-3.5 py-2 shadow-md backdrop-blur-md">
                <span className="accent-soft-bg flex h-7 w-7 items-center justify-center rounded-full text-[var(--accent-deep)]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="pr-1">
                  <p className="text-[11.5px] font-semibold leading-tight text-[#231B17]">
                    Clean Standard Lab
                  </p>
                  <p className="text-[10.5px] leading-tight text-[#564840]">
                    Autoclave sealed · Zero double-dip
                  </p>
                </div>
              </div>

              {/* Floating Neighborhood Pricing & Artistry Card (Bottom) */}
              <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-5 rounded-2xl border border-[#231B17]/12 bg-[#FDFBF7]/95 p-3.5 sm:p-4 shadow-lg backdrop-blur-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-deep)] font-medium">
                      Transparent Neighborhood Menu
                    </p>
                    <p className="mt-0.5 font-editorial text-lg sm:text-xl font-medium text-[#231B17]">
                      Glazed Oat-Milk Almond · Structured Care
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center rounded-full bg-[#231B17] px-3 py-1 font-mono text-[11px] font-medium text-[#FDFBF7]">
                      From $26 – $68
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Architectural Trust Bar Below Hero */}
      <div className="border-y border-[#231B17]/10 bg-[#FDFBF7]/85">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {TRUST_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center gap-3.5 lg:border-r lg:border-[#231B17]/10 lg:pr-5 lg:last:border-r-0 lg:last:pr-0"
                >
                  <div className="accent-soft-bg flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--accent-deep)]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[13.5px] font-semibold leading-snug text-[#231B17]">
                      {pillar.title}
                    </p>
                    <p className="text-[12px] leading-snug text-[#564840]">
                      {pillar.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
