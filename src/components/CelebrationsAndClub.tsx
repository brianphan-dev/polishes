import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Crown,
  Gift,
  Heart,
  Phone,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { setGiftCardOpen, usePolishesStore } from '../lib/store';

const GUEST_TIERS = ['4–6 Guests', '7–9 Guests', '10–12 Guests'] as const;
const SERVICE_MIX_OPTIONS = [
  'Gel Mani',
  'BIAB / Gel-X',
  'Botanical Spa Pedicures',
  'Bridal Nail Art',
] as const;
const REMOVAL_OPTIONS = ['Yes', 'No', 'Not Sure'] as const;
const GIFT_AMOUNTS = [50, 75, 100, 150] as const;

const QUICK_GIFT_NOTES = [
  'Treat yourself to a calm afternoon in Greenleigh.',
  'Happy Birthday! Your next manicure & pedicure are on me.',
  'Thank you for everything — enjoy a little unhurried luxury.',
] as const;

export default function CelebrationsAndClub() {
  const { giftCardOpen } = usePolishesStore();

  // Private Party Concierge Form State
  const [eventDate, setEventDate] = useState('2026-06-13');
  const [guestCount, setGuestCount] = useState<(typeof GUEST_TIERS)[number]>('4–6 Guests');
  const [readyByTime, setReadyByTime] = useState('14:00');
  const [serviceMix, setServiceMix] = useState<string[]>([
    'Gel Mani',
    'Botanical Spa Pedicures',
  ]);
  const [needsRemoval, setNeedsRemoval] = useState<(typeof REMOVAL_OPTIONS)[number]>('Not Sure');
  const [hostName, setHostName] = useState('');
  const [hostContact, setHostContact] = useState('');
  const [occasionNote, setOccasionNote] = useState('');
  const [partySubmitted, setPartySubmitted] = useState(false);

  // Ritual Club Mini Join State
  const [clubOpen, setClubOpen] = useState(false);
  const [clubContact, setClubContact] = useState('');
  const [clubJoined, setClubJoined] = useState(false);

  // Digital Gift Card Modal State
  const [giftAmount, setGiftAmount] = useState<(typeof GIFT_AMOUNTS)[number]>(100);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [giftNote, setGiftNote] = useState(
    'Treat yourself to a calm afternoon in Greenleigh.'
  );
  const [deliveryDate, setDeliveryDate] = useState('');
  const [giftSent, setGiftSent] = useState(false);

  useEffect(() => {
    if (!giftCardOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGiftCardOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [giftCardOpen]);

  function toggleServiceMix(option: string) {
    setServiceMix((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  }

  function handlePartySubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!hostName.trim() || !hostContact.trim()) return;
    setPartySubmitted(true);
  }

  function handleClubSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!clubContact.trim()) return;
    setClubJoined(true);
  }

  function handleGiftSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!recipientName.trim() || !recipientEmail.trim()) return;
    setGiftSent(true);
  }

  function formatReadyBy(val: string) {
    if (!val) return 'Flexible';
    const [hStr, mStr] = val.split(':');
    const h = Number(hStr);
    if (Number.isNaN(h)) return val;
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${mStr ?? '00'} ${suffix}`;
  }

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative scroll-mt-24 border-t border-[#231B17]/8 bg-[#FDFBF7] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* PART A: Bridal, Mother-Daughter & Private Group Celebrations */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-deep)]">
              Private Gatherings · Bridal · Mother–Daughter
            </p>
            <h2
              id="events-heading"
              className="font-editorial mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#231B17] sm:text-5xl"
            >
              Side-by-Side Sanctuary for 4 to 12 Guests
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#564840]">
              Unlike cramped strip-center shops that scatter your bridal morning across
              separate rooms, Polishes reserves synchronized multi-chair herbal pedicure
              and manicure stations so your entire party relaxes, laughs, and finishes
              right on schedule together.
            </p>

            {/* Editorial Diptych Image */}
            <div className="mt-7 grid grid-cols-12 gap-3.5">
              <div className="col-span-7 overflow-hidden rounded-[24px] border border-[#231B17]/10 bg-[#F1EAE0]">
                <img
                  src="/images/spa-pedicure.jpg"
                  alt="Synchronized botanical herbal spa pedicure station at Polishes Nail & Spa"
                  loading="lazy"
                  className="h-56 w-full object-cover sm:h-64"
                />
              </div>
              <div className="col-span-5 overflow-hidden rounded-[24px] border border-[#231B17]/10 bg-[#F1EAE0]">
                <img
                  src="/images/studio-interior.jpg"
                  alt="Warm sunlit interior of Polishes Nail & Spa in Greenleigh"
                  loading="lazy"
                  className="h-56 w-full object-cover sm:h-64"
                />
              </div>
            </div>

            {/* Competitive Moat Feature Pills */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE] p-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl accent-soft-bg text-[var(--accent-deep)]">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#231B17]">
                    Synchronized Stations (4–12)
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#564840]">
                    Reserved side-by-side herbal pedicure &amp; manicure seating so no one waits alone.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE] p-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl accent-soft-bg text-[var(--accent-deep)]">
                  <Coffee className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#231B17]">
                    Eucalyptus Towels &amp; Tea Bar
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#564840]">
                    Steamed botanical towels, complimentary herbal tea &amp; coffee, calm playlist.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE] p-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl accent-soft-bg text-[var(--accent-deep)]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#231B17]">
                    Ready-By Timeline Precision
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#564840]">
                    We plan removal buffers upfront so brides &amp; brunch plans depart right on time.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE] p-4">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl accent-soft-bg text-[var(--accent-deep)]">
                  <Car className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#231B17]">
                    Effortless Greenleigh Parking
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#564840]">
                    Abundant complimentary parking directly outside Suite 105 off MD-43.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Private Party Concierge Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-[28px] border border-[#231B17]/12 bg-[#F8F4EE] p-6 shadow-[0_14px_40px_rgba(35,27,23,0.06)] sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#231B17]/10 pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-deep)]">
                  Private Party Concierge
                </span>
                <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#231B17]">
                  Plan Your Celebration
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDFBF7] px-3 py-1.5 text-xs font-semibold text-[#231B17] border border-[#231B17]/10">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                No Deposit to Inquire
              </span>
            </div>

            <AnimatePresence mode="wait">
              {partySubmitted ? (
                <motion.div
                  key="party-confirmed"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 rounded-2xl border border-[#1F6E43]/25 bg-[#FDFBF7] p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E5F2EA] text-[#1F6E43]">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1F6E43]">
                        Concierge Request Received
                      </p>
                      <h4 className="font-editorial text-2xl font-semibold text-[#231B17]">
                        Bridal &amp; Group Lookbook Sent
                      </h4>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#564840]">
                    Thank you, <strong className="text-[#231B17]">{hostName}</strong>! We&apos;ve
                    sent our synchronized group guide &amp; timing estimate to{' '}
                    <strong className="text-[#231B17]">{hostContact}</strong>. Linh &amp; our
                    studio coordinator will follow up within 24 hours to lock in your side-by-side
                    chairs.
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#F8F4EE] p-4 text-xs">
                    <div>
                      <dt className="text-[#6F6057]">Target Date</dt>
                      <dd className="mt-0.5 font-semibold text-[#231B17]">
                        {eventDate || 'Flexible'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#6F6057]">Party Size &amp; Ready-By</dt>
                      <dd className="mt-0.5 font-semibold text-[#231B17]">
                        {guestCount} · By {formatReadyBy(readyByTime)}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[#6F6057]">Service Mix</dt>
                      <dd className="mt-0.5 font-semibold text-[#231B17]">
                        {serviceMix.length > 0 ? serviceMix.join(', ') : 'Custom Consultation'}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[#6F6057]">Removal Buffer</dt>
                      <dd className="mt-0.5 font-semibold text-[#231B17]">
                        {needsRemoval === 'No'
                          ? 'No prior removal needed'
                          : `${needsRemoval} — 20-min gentle soak-off buffer planned`}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setPartySubmitted(false)}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full border border-[#231B17]/20 bg-[#FDFBF7] px-5 py-2.5 text-sm font-semibold text-[#231B17] transition-colors hover:bg-[#F1EAE0]"
                    >
                      Edit Inquiry
                    </button>
                    <a
                      href={SALON_INFO.phoneHref}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#231B17] px-5 py-2.5 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                    >
                      <Phone className="h-4 w-4" />
                      Call Studio
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="party-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handlePartySubmit}
                  className="mt-5 space-y-5"
                >
                  {/* Row 1: Date & Ready-By Time */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                        <Calendar className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                        Preferred Date
                      </span>
                      <input
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        required
                        className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm font-medium text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                        <Clock className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                        &ldquo;Ready-By&rdquo; Departure Time
                      </span>
                      <input
                        type="time"
                        value={readyByTime}
                        onChange={(e) => setReadyByTime(e.target.value)}
                        required
                        className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm font-medium text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                      />
                    </label>
                  </div>

                  {/* Row 2: Guest Count */}
                  <div>
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                      Guest Count
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {GUEST_TIERS.map((tier) => {
                        const active = guestCount === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setGuestCount(tier)}
                            className={`min-h-[46px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                              active
                                ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-sm'
                                : 'border-[#231B17]/15 bg-[#FDFBF7] text-[#231B17] hover:border-[var(--accent-solid)]'
                            }`}
                          >
                            {tier}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 3: Service Mix Checkboxes */}
                  <div>
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                      Service Mix (Select all that apply)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICE_MIX_OPTIONS.map((option) => {
                        const checked = serviceMix.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleServiceMix(option)}
                            className={`flex min-h-[46px] items-center gap-2.5 rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all sm:text-sm ${
                              checked
                                ? 'border-[var(--accent-solid)] bg-[var(--accent-soft)] text-[#231B17]'
                                : 'border-[#231B17]/12 bg-[#FDFBF7] text-[#564840] hover:border-[#231B17]/30'
                            }`}
                          >
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                checked
                                  ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                  : 'border-[#231B17]/25 bg-[#FDFBF7]'
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5" />}
                            </span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Crucial Operational Toggle: Prior Removal */}
                  <div className="rounded-2xl border border-[#231B17]/12 bg-[#F1EAE0] p-4">
                    <p className="text-sm font-semibold text-[#231B17]">
                      Do any guests currently have gel, dip, or acrylic that needs removal?
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {REMOVAL_OPTIONS.map((opt) => {
                        const selected = needsRemoval === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setNeedsRemoval(opt)}
                            className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                              selected
                                ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                : 'border-[#231B17]/15 bg-[#FDFBF7] text-[#231B17] hover:border-[var(--accent-solid)]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#564840]">
                      {needsRemoval === 'No'
                        ? 'Wonderful — bare nails mean we can jump straight into shaping and botanical prep.'
                        : 'Thank you for letting us know! We automatically pad 20 minutes of gentle soak-off buffer so your group finishes right on time.'}
                    </p>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                        Your Name *
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Rachel T."
                        value={hostName}
                        onChange={(e) => setHostName(e.target.value)}
                        className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#231B17] placeholder:text-[#6F6057]/70 focus:border-[var(--accent-solid)] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                        Phone or Email *
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="(410) 555-0192 or email"
                        value={hostContact}
                        onChange={(e) => setHostContact(e.target.value)}
                        className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#231B17] placeholder:text-[#6F6057]/70 focus:border-[var(--accent-solid)] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                      Occasion &amp; Mood Notes (Optional)
                    </span>
                    <input
                      type="text"
                      placeholder="Bridal morning, Mother–Daughter brunch, champagne neutrals..."
                      value={occasionNote}
                      onChange={(e) => setOccasionNote(e.target.value)}
                      className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#231B17] placeholder:text-[#6F6057]/70 focus:border-[var(--accent-solid)] focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#231B17] px-6 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Bridal &amp; Group Lookbook Request</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* PART B: Two High-Margin Retention Cards Side-by-Side */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-2">
          {/* Card 1: The Polishes Ritual Club */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-[28px] border border-[#231B17]/12 bg-[#F8F4EE] p-7 shadow-[0_12px_36px_rgba(35,27,23,0.05)] sm:p-9"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full accent-soft-bg px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#231B17]">
                  <Crown className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                  Capped Perks Membership
                </span>
                <span className="text-xs font-medium text-[#564840]">
                  Pause or cancel anytime
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="font-editorial text-3xl font-semibold text-[#231B17] sm:text-4xl">
                  The Polishes Ritual Club
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="font-editorial text-4xl font-semibold text-[#231B17]">
                    $25
                  </span>
                  <span className="text-sm font-medium text-[#564840]">/ month</span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#564840]">
                Designed for our every-three-week BIAB, Gel-X, and spa pedicure regulars.
                Smart, transparent perks that pay for themselves in a single visit.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  '$10 off every manicure or pedicure — every visit',
                  'Complimentary gentle soak-off anytime',
                  'Free Botanical Herbal Pedicure upgrade during your birthday month',
                  'Priority Friday & Saturday booking windows',
                ].map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-3 text-sm font-medium text-[#231B17]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#231B17] text-[#FDFBF7]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-[#231B17]/10 pt-5">
              {clubJoined ? (
                <div className="flex items-center gap-3 rounded-2xl border border-[#1F6E43]/25 bg-[#FDFBF7] px-4 py-3.5 text-sm text-[#231B17]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1F6E43]" />
                  <span>
                    You&apos;re on the Ritual Club list! Mention{' '}
                    <strong>{clubContact}</strong> at check-in to activate your perks.
                  </span>
                </div>
              ) : clubOpen ? (
                <form onSubmit={handleClubSubmit} className="flex flex-col gap-2.5 sm:flex-row">
                  <input
                    type="text"
                    required
                    placeholder="Phone or email to activate at visit"
                    value={clubContact}
                    onChange={(e) => setClubContact(e.target.value)}
                    className="min-h-[48px] flex-1 rounded-full border border-[#231B17]/20 bg-[#FDFBF7] px-4 text-sm text-[#231B17] placeholder:text-[#6F6057] focus:border-[var(--accent-solid)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#231B17] px-6 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                  >
                    Reserve Spot
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setClubOpen(true)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#231B17] px-6 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Join the Ritual Club · $25/mo</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Card 2: Instant Digital Gift Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col justify-between rounded-[28px] border border-[#231B17]/15 bg-[#231B17] p-7 text-[#FDFBF7] shadow-[0_16px_44px_rgba(35,27,23,0.16)] sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C899]/35 bg-[#FDFBF7]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F1DFC2]">
                  <Gift className="h-3.5 w-3.5" />
                  Instant Digital Delivery
                </span>
                <span className="text-xs font-medium text-[#E5DBC9]">
                  Never expires
                </span>
              </div>

              <h3 className="font-editorial mt-5 text-3xl font-semibold text-[#FDFBF7] sm:text-4xl">
                Instant Digital Gift Cards
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E5DBC9]">
                Give an unhurried hour of calm care in Greenleigh — redeemable toward
                BIAB, Aprés Gel-X, custom nail artistry, or our signature herbal pedicures.
              </p>

              {/* Editorial Gold / Espresso Gift Card Visual */}
              <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#D8B98A]/45 bg-gradient-to-br from-[#352922] via-[#261D19] to-[#1A1310] p-5 shadow-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25 blur-2xl"
                  style={{ backgroundColor: 'var(--accent-swatch)' }}
                />
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-editorial text-2xl font-semibold tracking-wide text-[#F5E6CE]">
                      Polishes
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D8B98A]">
                      Nail &amp; Spa · Greenleigh
                    </p>
                  </div>
                  <span className="rounded-full border border-[#D8B98A]/40 bg-[#FDFBF7]/10 px-3 py-1 font-mono text-sm font-medium text-[#F5E6CE]">
                    $50 – $150
                  </span>
                </div>
                <div className="mt-7 flex items-end justify-between border-t border-[#D8B98A]/20 pt-3.5 text-xs text-[#E5DBC9]">
                  <span>750 Concourse Cir, Suite 105</span>
                  <span className="inline-flex items-center gap-1 text-[#F5E6CE]">
                    <Heart className="h-3.5 w-3.5 fill-current text-[#D8B98A]" />
                    Digital Voucher
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-1">
              <button
                type="button"
                onClick={() => {
                  setGiftSent(false);
                  setGiftCardOpen(true);
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F5E6CE] px-6 py-3 text-sm font-semibold text-[#231B17] transition-colors hover:bg-[#FDFBF7]"
              >
                <Gift className="h-4 w-4" />
                <span>Send a Gift Card</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Digital Gift Card Modal */}
      <AnimatePresence>
        {giftCardOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231B17]/65 p-4 backdrop-blur-sm"
            onClick={() => setGiftCardOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="gift-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-[#231B17]/15 bg-[#FDFBF7] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#231B17]/10 px-6 py-4 sm:px-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                    Polishes Nail &amp; Spa · Middle River
                  </p>
                  <h3
                    id="gift-modal-title"
                    className="font-editorial text-2xl font-semibold text-[#231B17] sm:text-3xl"
                  >
                    Compose a Digital Gift Card
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setGiftCardOpen(false)}
                  aria-label="Close gift card modal"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#231B17]/15 bg-[#F8F4EE] text-[#231B17] transition-colors hover:bg-[#F1EAE0]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                {giftSent ? (
                  <div className="rounded-2xl border border-[#1F6E43]/25 bg-[#F8F4EE] p-6 text-center">
                    <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F2EA] text-[#1F6E43]">
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h4 className="font-editorial mt-4 text-3xl font-semibold text-[#231B17]">
                      ${giftAmount} Gift Card Ready for {recipientName}
                    </h4>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#564840]">
                      Scheduled for{' '}
                      <strong className="text-[#231B17]">
                        {deliveryDate ? deliveryDate : 'instant delivery'}
                      </strong>{' '}
                      to <strong className="text-[#231B17]">{recipientEmail}</strong>.
                    </p>
                    <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl border border-[#231B17]/15 bg-[#FDFBF7] px-4 py-2.5 font-mono text-sm font-semibold text-[#231B17]">
                      Voucher Preview: POLISHES-{giftAmount}-GL26
                    </div>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGiftSent(false)}
                        className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#231B17]/20 bg-[#FDFBF7] px-6 text-sm font-semibold text-[#231B17] hover:bg-[#F1EAE0]"
                      >
                        Send Another
                      </button>
                      <button
                        type="button"
                        onClick={() => setGiftCardOpen(false)}
                        className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#231B17] px-6 text-sm font-semibold text-[#FDFBF7] hover:bg-[var(--accent-deep)]"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
                    {/* Live Gift Card Preview */}
                    <div className="md:col-span-5">
                      <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#564840]">
                        Live Card Preview
                      </p>
                      <div className="relative overflow-hidden rounded-[22px] border border-[#D8B98A]/50 bg-gradient-to-br from-[#352922] via-[#231B17] to-[#16100D] p-5 text-[#FDFBF7] shadow-xl">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-30 blur-2xl"
                          style={{ backgroundColor: 'var(--accent-swatch)' }}
                        />
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-editorial text-2xl font-semibold text-[#F5E6CE]">
                              Polishes
                            </p>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8B98A]">
                              Nail &amp; Spa
                            </p>
                          </div>
                          <span className="font-editorial text-4xl font-semibold text-[#FDFBF7]">
                            ${giftAmount}
                          </span>
                        </div>

                        <div className="mt-6 space-y-2 border-y border-[#D8B98A]/20 py-4">
                          <p className="text-[11px] uppercase tracking-[0.16em] text-[#D8B98A]">
                            For{' '}
                            <span className="font-semibold text-[#FDFBF7]">
                              {recipientName.trim() || 'Someone Special'}
                            </span>
                          </p>
                          <p className="font-editorial min-h-[48px] text-lg italic leading-snug text-[#F5E6CE]">
                            &ldquo;{giftNote.trim() || 'A quiet hour of calm care in Greenleigh.'}&rdquo;
                          </p>
                          <p className="text-xs text-[#E5DBC9]">
                            From {senderName.trim() || 'With Love'}
                          </p>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between text-[11px] text-[#E5DBC9]">
                          <span>Greenleigh · Suite 105</span>
                          <span>
                            {deliveryDate ? `Arrives ${deliveryDate}` : 'Instant Delivery'}
                          </span>
                        </div>
                      </div>

                      {/* Quick Inspiration Notes */}
                      <div className="mt-4">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
                          Quick Note Ideas
                        </p>
                        <div className="flex flex-col gap-1.5">
                          {QUICK_GIFT_NOTES.map((note) => (
                            <button
                              key={note}
                              type="button"
                              onClick={() => setGiftNote(note)}
                              className="min-h-[40px] rounded-xl border border-[#231B17]/10 bg-[#F8F4EE] px-3 py-2 text-left text-xs text-[#564840] transition-colors hover:border-[var(--accent-solid)] hover:text-[#231B17]"
                            >
                              &ldquo;{note}&rdquo;
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Gift Card Form */}
                    <form onSubmit={handleGiftSubmit} className="space-y-4 md:col-span-7">
                      <div>
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#564840]">
                          Select Value
                        </span>
                        <div className="grid grid-cols-4 gap-2">
                          {GIFT_AMOUNTS.map((amount) => {
                            const active = giftAmount === amount;
                            return (
                              <button
                                key={amount}
                                type="button"
                                onClick={() => setGiftAmount(amount)}
                                className={`min-h-[46px] rounded-xl border text-sm font-semibold transition-all ${
                                  active
                                    ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                    : 'border-[#231B17]/15 bg-[#F8F4EE] text-[#231B17] hover:border-[var(--accent-solid)]'
                                }`}
                              >
                                ${amount}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                            Recipient Name *
                          </span>
                          <input
                            type="text"
                            required
                            placeholder="Mom, Sarah, Jessica..."
                            value={recipientName}
                            onChange={(e) => setRecipientName(e.target.value)}
                            className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] px-3.5 text-sm text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                            Recipient Email or SMS *
                          </span>
                          <input
                            type="text"
                            required
                            placeholder="name@email.com or mobile"
                            value={recipientEmail}
                            onChange={(e) => setRecipientEmail(e.target.value)}
                            className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] px-3.5 text-sm text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label className="block">
                          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                            From (Your Name)
                          </span>
                          <input
                            type="text"
                            placeholder="Your name"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] px-3.5 text-sm text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                            Delivery Date (Blank = Instant)
                          </span>
                          <input
                            type="date"
                            value={deliveryDate}
                            onChange={(e) => setDeliveryDate(e.target.value)}
                            className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] px-3.5 text-sm text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                          />
                        </label>
                      </div>

                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#564840]">
                          Personal Note
                        </span>
                        <textarea
                          rows={2}
                          value={giftNote}
                          onChange={(e) => setGiftNote(e.target.value)}
                          className="w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] p-3 text-sm text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                        />
                      </label>

                      <button
                        type="submit"
                        className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#231B17] px-6 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                      >
                        <Gift className="h-4 w-4" />
                        <span>Send ${giftAmount} Digital Gift Card</span>
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
