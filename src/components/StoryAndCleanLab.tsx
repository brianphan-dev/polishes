import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronsLeftRight,
  Clock,
  Droplets,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react';
import {
  loadServiceIntoConcierge,
  openBookingModal,
} from '../lib/store';

const CLEAN_LAB_CARDS = [
  {
    number: '01',
    icon: ShieldCheck,
    title: '3-Step Hospital-Grade Autoclave',
    description:
      'Every metal implement completes an enzymatic ultrasonic wash, pressurized steam autoclave cycle, and individual sealed pouch with a color-change indicator strip opened fresh in front of you.',
    microSteps: ['Ultrasonic Wash', 'Steam Autoclave', 'Sealed Pouch'],
  },
  {
    number: '02',
    icon: Sparkles,
    title: '100% Single-Use Disposables',
    description:
      'Your file, buffer, pumice sponge, and medical-grade pedicure tub liner are unwrapped new for your appointment and discarded immediately afterward.',
    microSteps: ['Fresh File & Buffer', 'Single-Use Tub Liner'],
  },
  {
    number: '03',
    icon: Droplets,
    title: 'Hygienic Pour-Over Dip',
    description:
      'Zero communal jar double-dipping. All dip powders are applied exclusively via sterile pour-over scoops or individual single-use cups.',
    microSteps: ['Zero Communal Jars', 'Sterile Individual Scoops'],
  },
  {
    number: '04',
    icon: Wind,
    title: 'Clean-Air & Gentle Chemistry',
    description:
      'We stock HEMA-free Japanese and Korean soft gels, 10-free botanical lacquers, and strictly 100% MMA-free salon-grade EMA acrylic liquids.',
    microSteps: ['HEMA-Free Gels', '100% MMA-Free'],
  },
] as const;

const STUDIO_PILLARS = [
  { metric: '15+ Years', label: 'Master shaping & retention craft' },
  { metric: 'Zero Rush', label: 'Unhurried, sunlit sanctuary pace' },
  { metric: 'No Surprises', label: 'Every removal & tier priced upfront' },
] as const;

export default function StoryAndCleanLab() {
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const compareRef = useRef<HTMLDivElement>(null);

  const updateSliderFromClientX = (clientX: number) => {
    const container = compareRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, rawPct));
    setSliderPos(Math.round(clamped * 10) / 10);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSliderFromClientX(event.clientX);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      setIsDragging(false);
    }
  };

  return (
    <section
      id="clean-standard"
      className="scroll-mt-24 bg-[#F8F4EE] py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
        {/* TOP HALF: The Studio Philosophy */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[2rem] border border-[#231B17]/12 bg-[#E5DBC9] shadow-[0_22px_50px_rgba(35,27,23,0.1)]">
              <div className="aspect-[16/11] sm:aspect-[4/3] w-full">
                <img
                  src="/images/studio-interior.jpg"
                  alt="Sunlit travertine manicure tables, bouclé chairs, and arched plaster walls inside Polishes Nail & Spa in Greenleigh"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#564840]">
              <span>Suite 105 · Greenleigh at Crossroads</span>
              <span>Travertine &amp; Natural Light</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-deep)]">
              The Studio Philosophy
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.08] font-normal text-[#231B17]">
              A Calm Nail Sanctuary,{' '}
              <span className="italic text-[var(--accent-deep)]">
                Never an Assembly Line.
              </span>
            </h2>
            <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#564840]">
              Tucked inside Greenleigh at Crossroads, Polishes Nail &amp; Spa was
              built on over 15 years of precision nail craft and a simple belief:
              your nail appointment should feel like a quiet exhale. Expect warm
              sunlight, gentle cuticle prep, clean air free from harsh chemical
              fumes, and attentive artistry that lasts three to four weeks.
            </p>
            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#564840]">
              Whether you stop in for a $26 classic manicure, a structured BIAB
              natural-nail overlay, or a steamed eucalyptus herbal pedicure, you
              will never feel rushed—and you will always know your exact total
              before we pick up a brush.
            </p>

            {/* Editorial Metrics Strip */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#231B17]/12 pt-6 sm:grid-cols-3 sm:gap-6">
              {STUDIO_PILLARS.map((item) => (
                <div key={item.metric}>
                  <p className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#231B17]">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#564840]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* MIDDLE: "Our Clean Standard" Visual Lab */}
        <div className="rounded-[2.25rem] border border-[#231B17]/10 bg-[#FDFBF7] p-6 sm:p-10 lg:p-12 shadow-[0_14px_40px_rgba(35,27,23,0.05)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-deep)]">
                Our Clean Standard · Hygiene Visual Lab
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-5xl leading-[1.08] font-normal text-[#231B17]">
                Hospital-Grade Sterilization,{' '}
                <span className="italic">Visible at Every Seat.</span>
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-relaxed text-[#564840]">
              We treat sanitation as luxury—not an afterthought. Every tool
              pouch, liner, and dip scoop is prepared transparently right in
              front of you.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8">
            {/* Left Clean Lab Photo */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:col-span-5"
            >
              <div className="relative h-full overflow-hidden rounded-[1.75rem] border border-[#231B17]/10 bg-[#F1EAE0]">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full">
                  <img
                    src="/images/clean-lab.jpg"
                    alt="Stainless-steel manicure instruments sealed inside hospital-grade autoclave sterilization pouches with color-change indicator strips on a travertine tray"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#231B17]/75 via-[#231B17]/25 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-xl border border-[#FDFBF7]/20 bg-[#231B17]/82 px-4 py-3 text-[#FDFBF7] backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-swatch)' }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.16em]">
                      Color-Change Indicator Strip
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#F8F4EE]/90">
                    Each sealed autoclave pouch verifies steam sterilization
                    before your artist tears it open at your table.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right 4 Protocol Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {CLEAN_LAB_CARDS.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.article
                    key={card.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.48,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-col justify-between rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE]/80 p-5 sm:p-6 transition-colors hover:border-[#231B17]/22 hover:bg-[#F8F4EE]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="accent-soft-bg flex h-11 w-11 items-center justify-center rounded-xl text-[var(--accent-deep)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#6F6057]">
                          {card.number}
                        </span>
                      </div>

                      <h3 className="mt-4 font-editorial text-[22px] leading-snug font-semibold text-[#231B17]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.65] text-[#564840]">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[#231B17]/8">
                      {card.microSteps.map((step) => (
                        <span
                          key={step}
                          className="rounded-full border border-[#231B17]/10 bg-[#FDFBF7] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.04em] text-[#231B17]"
                        >
                          {step}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM: Interactive Before & After Nail Care Rehab Slider */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Comparison Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div
              ref={compareRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-[#231B17]/14 bg-[#E5DBC9] shadow-[0_22px_54px_rgba(35,27,23,0.12)] select-none cursor-ew-resize touch-pan-y"
            >
              {/* After Base Layer (Right Side Revealed) */}
              <img
                src="/images/rehab-after.jpg"
                alt="After Polishes Structured BIAB treatment: hydrated cuticles and glossy sheer rose-nude natural nail overlay"
                loading="lazy"
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Before Clipped Layer (Left Side Revealed) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <img
                  src="/images/rehab-before.jpg"
                  alt="Before treatment: bare, unpolished natural nails with dry cuticles"
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Editorial Before / After Corner Pills */}
              <div
                className="pointer-events-none absolute left-3.5 top-3.5 sm:left-5 sm:top-5 rounded-full bg-[#231B17]/88 px-3.5 py-1.5 text-[11.5px] sm:text-xs font-medium text-[#FDFBF7] shadow-md backdrop-blur-md transition-opacity duration-200"
                style={{ opacity: sliderPos < 16 ? 0.35 : 1 }}
              >
                Before · Bare &amp; Dry
              </div>

              <div
                className="pointer-events-none absolute right-3.5 top-3.5 sm:right-5 sm:top-5 rounded-full border border-[#231B17]/14 bg-[#FDFBF7]/94 px-3.5 py-1.5 text-[11.5px] sm:text-xs font-semibold text-[#231B17] shadow-md backdrop-blur-md transition-opacity duration-200"
                style={{ opacity: sliderPos > 84 ? 0.35 : 1 }}
              >
                After · Structured BIAB ($55)
              </div>

              {/* Vertical Hairline & Drag Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#FDFBF7] shadow-[0_0_16px_rgba(35,27,23,0.5)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div
                  className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#231B17]/18 bg-[#FDFBF7] text-[#231B17] shadow-[0_8px_22px_rgba(35,27,23,0.28)] transition-transform duration-150 ${
                    isDragging ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <ChevronsLeftRight className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* Accessible Keyboard & Touch Range Scrubber */}
            <div className="mt-4 rounded-2xl border border-[#231B17]/10 bg-[#FDFBF7] px-4 py-3">
              <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-[#564840]">
                <label
                  htmlFor="rehab-compare-slider"
                  className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#231B17]"
                >
                  Drag or slide to compare
                </label>
                <span className="font-mono text-[11px] text-[#564840]">
                  {Math.round(sliderPos)}% Before · {Math.round(100 - sliderPos)}% After
                </span>
              </div>
              <input
                id="rehab-compare-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(sliderPos)}
                aria-label="Compare bare nails before service with Structured BIAB overlay after service"
                aria-valuetext={`${Math.round(sliderPos)} percent before, ${Math.round(100 - sliderPos)} percent after`}
                onChange={(event) => setSliderPos(Number(event.target.value))}
                className="mt-2 h-11 w-full cursor-pointer accent-[var(--accent-deep)]"
              />
            </div>
          </motion.div>

          {/* Right Rehab Editorial Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-deep)]">
              Natural Nail Rehabilitation
            </p>
            <h3 className="mt-3 font-editorial text-3xl sm:text-[42px] leading-[1.08] font-normal text-[#231B17]">
              Dry Cuticle Care +{' '}
              <span className="italic text-[var(--accent-deep)]">
                Structured BIAB Growth.
              </span>
            </h3>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#564840]">
              Recovering from thin, peeling nails or harsh prior removals? Our
              Structured BIAB treatment begins with gentle waterless cuticle
              detailing, followed by a flexible self-leveling builder gel apex
              that shields your natural nail plate as it grows cleanly for 3–4
              weeks.
            </p>

            <ul className="mt-6 space-y-3 border-y border-[#231B17]/10 py-5 text-[14px] text-[#231B17]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold">Zero Over-Filing:</strong>{' '}
                  Preserves natural keratin layers for resilient grow-out.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold">Micro-Apex Balance:</strong>{' '}
                  Cushions daily typing and impact without thick bulk.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold">$55 · 60 Minutes:</strong>{' '}
                  Includes dry prep, BIAB overlay, sheer or gloss finish &amp;
                  botanical cuticle oil.
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    serviceId: 'biab-mani',
                    artTier: 0,
                    estPrice: '$55',
                    estDuration: 60,
                  })
                }
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent-deep)] px-6 text-[13.5px] font-semibold text-[#FDFBF7] shadow-sm transition-colors hover:bg-[#231B17] cursor-pointer"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Structured BIAB</span>
              </button>

              <button
                type="button"
                onClick={() => loadServiceIntoConcierge('biab-mani')}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-[#231B17]/18 bg-[#FDFBF7] px-5 text-[13.5px] font-medium text-[#231B17] transition-colors hover:border-[var(--accent-deep)] hover:bg-[#F1EAE0] cursor-pointer"
              >
                <span>Preview in Nail Studio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
