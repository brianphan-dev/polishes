import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Car,
  ChevronDown,
  Clock,
  ExternalLink,
  Gift,
  MapPin,
  Navigation,
  Phone,
  Quote,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
} from 'lucide-react';
import { FAQS, REVIEWS, SALON_INFO } from '../data/salonData';
import {
  openBookingModal,
  setGiftCardOpen,
  setOwnerDrawerOpen,
} from '../lib/store';

function getTodayRowIndex(dayOfWeek: number): number {
  // 0 = Sunday, 1-5 = Mon-Fri, 6 = Saturday
  if (dayOfWeek === 0) return 2;
  if (dayOfWeek === 6) return 1;
  return 0;
}

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export default function LocationReviewsFaq() {
  const [todayDayIndex, setTodayDayIndex] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showLandmarkTip, setShowLandmarkTip] = useState(false);

  useEffect(() => {
    setTodayDayIndex(new Date().getDay());
  }, []);

  const activeHoursRow =
    todayDayIndex !== null ? getTodayRowIndex(todayDayIndex) : null;
  const todayLabel = todayDayIndex !== null ? DAY_NAMES[todayDayIndex] : null;
  const isClosedToday = todayDayIndex === 0;

  return (
    <>
      <section
        id="visit"
        aria-labelledby="visit-heading"
        className="relative scroll-mt-24 border-t border-[#231B17]/8 bg-[#F8F4EE] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 1. CURATED CLIENT REVIEWS */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-deep)]">
                Neighborhood Voices · Middle River &amp; White Marsh
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#231B17] sm:text-5xl">
                Loved Across Greenleigh
              </h2>
            </div>

            {/* Subtle Editorial Rating Summary Card (Purely visual UI, no JSON-LD schema) */}
            <div className="inline-flex items-center gap-4 self-start rounded-2xl border border-[#231B17]/12 bg-[#FDFBF7] px-5 py-3.5 shadow-sm lg:self-auto">
              <div>
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-current text-[var(--accent-solid)]"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs font-semibold text-[#231B17]">
                  4.9 Neighborhood Rating
                </p>
              </div>
              <div className="h-9 w-px bg-[#231B17]/12" aria-hidden="true" />
              <div className="text-xs leading-snug text-[#564840]">
                <p className="font-semibold text-[#231B17]">Verified Studio Guests</p>
                <p>Greenleigh · White Marsh · Nottingham</p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review, index) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex flex-col justify-between rounded-[26px] border border-[#231B17]/10 bg-[#FDFBF7] p-6 shadow-[0_10px_30px_rgba(35,27,23,0.04)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full accent-soft-bg px-3 py-1 text-[11px] font-semibold text-[#231B17]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                      {review.serviceTag}
                    </span>
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-current text-[var(--accent-solid)]"
                        />
                      ))}
                    </div>
                  </div>

                  <Quote
                    aria-hidden="true"
                    className="mt-5 h-6 w-6 text-[var(--accent-swatch)] opacity-70"
                  />

                  <blockquote className="mt-2.5 text-sm leading-relaxed text-[#231B17]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-[#231B17]/10 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-[#231B17]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#6F6057]">
                      {review.neighborhood} · {review.date}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F1EAE0] px-2.5 py-1 text-[11px] font-semibold text-[#564840]">
                    Artist: {review.artistName}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* 2. VISIT US IN GREENLEIGH AT CROSSROADS */}
          <div className="mt-20 border-t border-[#231B17]/10 pt-20 sm:mt-24 sm:pt-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-deep)]">
                Visit the Sanctuary
              </p>
              <h2
                id="visit-heading"
                className="font-editorial mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#231B17] sm:text-5xl"
              >
                Find Us in {SALON_INFO.community}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Real SALON_INFO, Dynamic Hours, Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55 }}
                className="flex flex-col justify-between rounded-[28px] border border-[#231B17]/12 bg-[#FDFBF7] p-6 shadow-[0_12px_36px_rgba(35,27,23,0.05)] sm:p-8 lg:col-span-6"
              >
                <div>
                  {/* Address & Parking */}
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl accent-soft-bg text-[var(--accent-deep)]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-deep)]">
                        {SALON_INFO.community}
                      </p>
                      <address className="font-editorial mt-1 text-2xl font-semibold not-italic leading-snug text-[#231B17] sm:text-3xl">
                        {SALON_INFO.addressLine1}
                        <br />
                        {SALON_INFO.addressLine2}
                      </address>
                    </div>
                  </div>

                  {/* Parking Callout */}
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE] p-4">
                    <Car className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-deep)]" />
                    <p className="text-sm leading-relaxed text-[#564840]">
                      <strong className="font-semibold text-[#231B17]">
                        Free Front-Door Parking:{' '}
                      </strong>
                      {SALON_INFO.parkingNote}
                    </p>
                  </div>

                  {/* Dynamic Hours Table */}
                  <div className="mt-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#564840]">
                        <Clock className="h-4 w-4 text-[var(--accent-deep)]" />
                        Studio Hours
                      </span>
                      {todayLabel && (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            isClosedToday
                              ? 'bg-[#F1EAE0] text-[#564840]'
                              : 'bg-[#E5F2EA] text-[#175534]'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              isClosedToday ? 'bg-[#6F6057]' : 'bg-[#1F6E43]'
                            }`}
                          />
                          {todayLabel} · {isClosedToday ? 'Closed Today' : 'Open Today'}
                        </span>
                      )}
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#231B17]/10">
                      {SALON_INFO.hours.map((row, idx) => {
                        const isToday = activeHoursRow === idx;
                        return (
                          <div
                            key={row.days}
                            className={`flex items-center justify-between gap-4 border-b border-[#231B17]/8 px-4 py-3.5 text-sm last:border-b-0 ${
                              isToday
                                ? 'accent-soft-bg font-semibold text-[#231B17]'
                                : 'bg-[#FDFBF7] text-[#564840]'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className={isToday ? 'text-[#231B17]' : 'font-medium text-[#231B17]'}>
                                {row.days}
                              </span>
                              {isToday && (
                                <span className="rounded-full bg-[#231B17] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FDFBF7]">
                                  Today
                                </span>
                              )}
                            </div>
                            <span className="font-mono text-xs font-medium text-[#231B17] sm:text-sm">
                              {row.time}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Walk-in Policy Callout */}
                  <p className="mt-5 rounded-2xl border border-[#231B17]/10 bg-[#F1EAE0] px-4 py-3.5 text-xs leading-relaxed text-[#564840]">
                    <strong className="font-semibold text-[#231B17]">Walk-Ins &amp; Booking: </strong>
                    {SALON_INFO.walkInPolicy}
                  </p>
                </div>

                {/* Direct Tap-to-Call + Google Maps + Apple Maps */}
                <div className="mt-6 space-y-2.5 pt-2">
                  <a
                    href={SALON_INFO.phoneHref}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#231B17] px-6 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Studio · {SALON_INFO.phoneDisplay}</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={SALON_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#231B17]/18 bg-[#F8F4EE] px-4 py-2.5 text-sm font-semibold text-[#231B17] transition-colors hover:border-[var(--accent-solid)] hover:bg-[var(--accent-soft)]"
                    >
                      <Navigation className="h-4 w-4 text-[var(--accent-deep)]" />
                      <span>Google Maps</span>
                    </a>
                    <a
                      href={SALON_INFO.appleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#231B17]/18 bg-[#F8F4EE] px-4 py-2.5 text-sm font-semibold text-[#231B17] transition-colors hover:border-[var(--accent-solid)] hover:bg-[var(--accent-soft)]"
                    >
                      <ExternalLink className="h-4 w-4 text-[var(--accent-deep)]" />
                      <span>Apple Maps</span>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Stylishly Framed OpenStreetMap + Architectural Pin Callout */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[28px] border border-[#231B17]/12 bg-[#E5DBC9] shadow-[0_14px_40px_rgba(35,27,23,0.08)] lg:col-span-6"
              >
                {/* Top Architectural Map Header Bar */}
                <div className="z-10 flex items-center justify-between gap-2 border-b border-[#231B17]/10 bg-[#FDFBF7]/95 px-5 py-3.5 backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#231B17]">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent-solid)' }}
                    />
                    <span>Greenleigh at Crossroads · Middle River, MD</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#564840]">
                    39.3545° N, 76.4158° W
                  </span>
                </div>

                {/* Architectural Editorial Neighborhood Map (Zero cross-origin iframe glitches) */}
                <div className="relative flex-1 bg-[#EFE7DA]">
                  <svg
                    viewBox="0 0 640 460"
                    role="img"
                    aria-label="Architectural neighborhood map showing Polishes Nail & Spa at 750 Concourse Cir, Suite 105 in Greenleigh at Crossroads off White Marsh Blvd (MD-43), Middle River, MD"
                    className="h-full min-h-[360px] w-full object-cover"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    <defs>
                      <pattern id="greenleigh-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                        <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#231B17" strokeOpacity="0.045" strokeWidth="1" />
                      </pattern>
                      <radialGradient id="pin-halo" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="var(--accent-solid)" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="var(--accent-solid)" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Base Warm Travertine Canvas */}
                    <rect width="640" height="460" fill="#EFE7DA" />
                    <rect width="640" height="460" fill="url(#greenleigh-grid)" />

                    {/* Soft Park / Greenbelt Zones */}
                    <path d="M0 0 H210 Q180 95 120 120 T0 190 Z" fill="#E3E6DB" opacity="0.72" />
                    <path d="M470 0 H640 V195 Q560 175 520 115 T470 0 Z" fill="#E3E6DB" opacity="0.65" />
                    <ellipse cx="475" cy="285" rx="95" ry="52" fill="#E3E6DB" opacity="0.55" />

                    {/* Secondary Neighborhood Streets (Greenleigh Townhomes & Crossroads) */}
                    <g fill="none" stroke="#FDFBF7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M40 245 Q180 215 320 205 T620 170" strokeWidth="12" opacity="0.92" />
                      <path d="M165 40 L215 380" strokeWidth="8" opacity="0.85" />
                      <path d="M420 55 Q405 170 435 340" strokeWidth="8" opacity="0.85" />
                      {/* Concourse Circle Loop */}
                      <path d="M245 140 C245 96, 375 96, 375 148 C375 208, 250 220, 245 140 Z" strokeWidth="11" />
                    </g>

                    {/* Primary Highway: White Marsh Blvd (MD-43) */}
                    <path
                      d="M-20 330 C160 295, 360 278, 660 245"
                      fill="none"
                      stroke="#D8C9B2"
                      strokeWidth="24"
                      strokeLinecap="round"
                    />
                    <path
                      d="M-20 330 C160 295, 360 278, 660 245"
                      fill="none"
                      stroke="#FDFBF7"
                      strokeWidth="2"
                      strokeDasharray="10 10"
                      opacity="0.85"
                    />

                    {/* Architectural Retail Building Footprints along Concourse Cir */}
                    <g fill="#E1D5C3" stroke="#231B17" strokeOpacity="0.14" strokeWidth="1.2">
                      <rect x="268" y="122" width="84" height="36" rx="6" />
                      <rect x="278" y="164" width="66" height="24" rx="5" fill="#EDE3D4" />
                      <rect x="112" y="145" width="58" height="42" rx="6" />
                      <rect x="448" y="132" width="76" height="44" rx="6" />
                    </g>

                    {/* Highlighted Suite 105 Studio Footprint */}
                    <rect
                      x="306"
                      y="124"
                      width="44"
                      height="32"
                      rx="5"
                      fill="var(--accent-soft)"
                      stroke="var(--accent-solid)"
                      strokeWidth="1.8"
                    />

                    {/* Route & Landmark Badges */}
                    <g fontFamily="var(--font-sans)">
                      {/* MD-43 Pill */}
                      <rect x="442" y="251" width="166" height="24" rx="12" fill="#231B17" opacity="0.88" />
                      <text x="525" y="267" textAnchor="middle" fill="#FDFBF7" fontSize="10.5" fontWeight="600" letterSpacing="0.06em">
                        WHITE MARSH BLVD (MD-43)
                      </text>

                      {/* Concourse Cir Label */}
                      <text x="310" y="96" textAnchor="middle" fill="#564840" fontSize="10.5" fontWeight="700" letterSpacing="0.14em">
                        CONCOURSE CIRCLE
                      </text>

                      {/* Neighbor Landmark: The UPS Store */}
                      <rect x="172" y="124" width="86" height="22" rx="11" fill="#FDFBF7" stroke="#231B17" strokeOpacity="0.16" />
                      <text x="215" y="138.5" textAnchor="middle" fill="#564840" fontSize="9.5" fontWeight="600">
                        The UPS Store
                      </text>

                      {/* Free Parking Badge */}
                      <rect x="374" y="166" width="112" height="22" rx="11" fill="#FDFBF7" stroke="#231B17" strokeOpacity="0.16" />
                      <text x="430" y="180.5" textAnchor="middle" fill="#231B17" fontSize="9.5" fontWeight="600">
                        P · Free Plaza Lot
                      </text>

                      {/* Regional Direction Cues */}
                      <text x="26" y="302" fill="#6F6057" fontSize="10" fontWeight="600" letterSpacing="0.08em">
                        ← WHITE MARSH &amp; I-95 (5 MIN)
                      </text>
                      <text x="530" y="228" fill="#6F6057" fontSize="10" fontWeight="600" letterSpacing="0.08em">
                        MIDDLE RIVER →
                      </text>
                    </g>

                    {/* Studio Pin Halo & Marker */}
                    <circle cx="328" cy="140" r="46" fill="url(#pin-halo)" />
                    <circle cx="328" cy="140" r="18" fill="#231B17" stroke="#FDFBF7" strokeWidth="3.5" />
                    <circle cx="328" cy="140" r="5.5" fill="#F5E6CE" />

                    {/* Floating Label Above Pin */}
                    <g transform="translate(328, 108)">
                      <rect x="-86" y="-22" width="172" height="26" rx="13" fill="#231B17" />
                      <text x="0" y="-5" textAnchor="middle" fill="#FDFBF7" fontSize="11" fontWeight="600" letterSpacing="0.04em">
                        POLISHES · SUITE 105
                      </text>
                    </g>
                  </svg>

                  {/* Interactive Architectural Pin Callout Card */}
                  <div className="absolute inset-x-4 bottom-4 z-10">
                    <div className="rounded-2xl border border-[#231B17]/15 bg-[#FDFBF7] p-4 shadow-xl">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#231B17] text-[#F5E6CE]">
                            <MapPin className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="font-editorial text-xl font-semibold leading-tight text-[#231B17]">
                              Polishes Nail &amp; Spa
                            </p>
                            <p className="mt-0.5 text-xs font-semibold text-[var(--accent-deep)]">
                              Suite 105 · Free Front-Door Parking · Off White Marsh Blvd / MD-43
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setShowLandmarkTip((prev) => !prev)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#231B17]/15 bg-[#F8F4EE] px-3.5 py-1.5 text-xs font-semibold text-[#231B17] transition-colors hover:bg-[var(--accent-soft)]"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                          <span>{showLandmarkTip ? 'Hide Landmark' : 'Arrival Tip'}</span>
                        </button>
                      </div>

                      <AnimatePresence>
                        {showLandmarkTip && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                            className="mt-3 border-t border-[#231B17]/10 pt-3 text-xs leading-relaxed text-[#564840]"
                          >
                            Turn onto Concourse Circle off White Marsh Blvd (MD-43) into
                            Greenleigh at Crossroads. Look for us directly beside{' '}
                            <strong className="text-[#231B17]">The UPS Store</strong> — step-free
                            ground-floor entry with dedicated open parking spaces right outside our glass doors.
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* 3. ACCESSIBLE FAQ ACCORDION */}
          <div className="mt-20 border-t border-[#231B17]/10 pt-20 sm:mt-24 sm:pt-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-deep)]">
                  Before You Arrive
                </p>
                <h2 className="font-editorial mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#231B17]">
                  Frequently Asked Questions
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#564840]">
                  Transparent answers on our hospital-grade sterilization, walk-in
                  availability, zero-surprise pricing, and Greenleigh parking.
                </p>
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#231B17] px-6 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Your Visit</span>
                </button>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const buttonId = `faq-btn-${idx}`;
                  const panelId = `faq-panel-${idx}`;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-2xl border border-[#231B17]/12 bg-[#FDFBF7] transition-colors"
                    >
                      <h3 className="m-0">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#231B17] transition-colors hover:bg-[#F8F4EE] sm:px-6"
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`h-5 w-5 shrink-0 text-[var(--accent-deep)] transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            className="border-t border-[#231B17]/8 px-5 py-4 text-sm leading-relaxed text-[#564840] sm:px-6"
                          >
                            {item.a}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL FOOTER */}
      <footer className="border-t border-[#231B17]/15 bg-[#231B17] text-[#FDFBF7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-editorial inline-block text-4xl font-semibold tracking-tight text-[#FDFBF7]"
              >
                Polishes
              </a>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B98A]">
                Nail &amp; Spa · {SALON_INFO.community}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E5DBC9]">
                {SALON_INFO.tagline}. Structured BIAB, Aprés Gel-X, hospital-grade
                autoclave sterilization, and botanical spa rituals in Middle River, MD.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F5E6CE] px-5 py-2 text-xs font-semibold text-[#231B17] transition-colors hover:bg-[#FDFBF7]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book Appointment</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGiftCardOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5DBC9]/30 px-5 py-2 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#FDFBF7]/10"
                >
                  <Gift className="h-3.5 w-3.5 text-[#D8B98A]" />
                  <span>Gift Cards</span>
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B98A]">
                Explore Studio
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E5DBC9]">
                {[
                  { label: 'Clean Standard', href: '#clean-standard' },
                  { label: 'Service Menu', href: '#menu' },
                  { label: 'Live Lookbook', href: '#lookbook' },
                  { label: 'Nail Studio Estimator', href: '#studio-concierge' },
                  { label: 'Our Artists', href: '#artists' },
                  { label: 'Bridal & Ritual Club', href: '#events' },
                  { label: 'Visit & Hours', href: '#visit' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-block py-0.5 transition-colors hover:text-[#FDFBF7]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Address & Hours */}
            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B98A]">
                Location &amp; Hours
              </p>
              <address className="mt-4 space-y-1 text-sm not-italic text-[#E5DBC9]">
                <p className="font-semibold text-[#FDFBF7]">{SALON_INFO.addressLine1}</p>
                <p>{SALON_INFO.addressLine2}</p>
                <p className="pt-1">
                  <a
                    href={SALON_INFO.phoneHref}
                    className="font-semibold text-[#F5E6CE] underline-offset-4 hover:underline"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </p>
              </address>

              <ul className="mt-4 space-y-1.5 border-t border-[#FDFBF7]/12 pt-4 text-xs text-[#E5DBC9]">
                {SALON_INFO.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="font-mono text-[#FDFBF7]">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar with Mobile Owner Demo Pitch Link (desktop uses floating bottom-right pill) */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#FDFBF7]/12 pt-6 pb-2 text-xs text-[#E5DBC9]/80 sm:flex-row sm:items-center md:pr-52">
            <p>
              © {new Date().getFullYear()} {SALON_INFO.name} · Greenleigh at Crossroads, Middle River, MD
            </p>

            <button
              type="button"
              onClick={() => setOwnerDrawerOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5DBC9]/25 bg-[#FDFBF7]/5 px-4 py-2 text-xs font-medium text-[#F5E6CE] transition-colors hover:border-[#D8B98A] hover:bg-[#FDFBF7]/12 hover:text-[#FDFBF7] md:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#D8B98A]" />
              <span>Owner Demo · Chủ Tiệm</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
