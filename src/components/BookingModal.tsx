import { useEffect, useMemo, useState, type SyntheticEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  MapPin,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  ARTISTS,
  BILINGUAL_REMOVALS,
  NAIL_ART_TIERS,
  SALON_INFO,
  SERVICES,
  type NailArtTier,
  type ServiceItem,
} from '../data/salonData';
import {
  closeBookingModal,
  loadServiceIntoConcierge,
  usePolishesStore,
} from '../lib/store';

type BookingStep = 1 | 2 | 3 | 4;

interface DayOption {
  iso: string;
  weekdayShort: string;
  weekdayLong: string;
  monthShort: string;
  dayNum: number;
  fullLabel: string;
  isSunday: boolean;
  isSaturday: boolean;
  hoursLabel: string;
  slots: string[];
}

const BOOKABLE_CATEGORIES: {
  id: ServiceItem['category'];
  label: string;
}[] = [
  { id: 'manicures', label: 'Manicures' },
  { id: 'enhancements', label: 'Extensions & Gel' },
  { id: 'pedicures', label: 'Spa Pedicures' },
];

const PRIMARY_SERVICES = SERVICES.filter(
  (s) =>
    s.category === 'manicures' ||
    s.category === 'enhancements' ||
    s.category === 'pedicures'
);

const WEEKDAY_SLOTS = [
  '10:30 AM',
  '11:45 AM',
  '1:15 PM',
  '2:30 PM',
  '4:00 PM',
  '5:15 PM',
];

const SATURDAY_SLOTS = [
  '10:00 AM',
  '11:15 AM',
  '12:45 PM',
  '2:00 PM',
  '3:30 PM',
  '4:45 PM',
];

const STEPS: { step: 1 | 2 | 3; label: string }[] = [
  { step: 1, label: 'Service' },
  { step: 2, label: 'Date & Time' },
  { step: 3, label: 'Guest Details' },
];

function buildNextSevenDays(): DayOption[] {
  const days: DayOption[] = [];
  const base = new Date();
  base.setHours(12, 0, 0, 0);

  for (let offset = 0; offset < 7; offset += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    const dow = d.getDay(); // 0 = Sun, 6 = Sat
    const isSunday = dow === 0;
    const isSaturday = dow === 6;

    const weekdayShort = d.toLocaleDateString('en-US', { weekday: 'short' });
    const weekdayLong = d.toLocaleDateString('en-US', { weekday: 'long' });
    const monthShort = d.toLocaleDateString('en-US', { month: 'short' });
    const dayNum = d.getDate();

    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;

    days.push({
      iso,
      weekdayShort,
      weekdayLong,
      monthShort,
      dayNum,
      fullLabel: `${weekdayLong}, ${monthShort} ${dayNum}`,
      isSunday,
      isSaturday,
      hoursLabel: isSunday
        ? 'Closed Sundays'
        : isSaturday
          ? 'Saturday · 10:00 AM – 6:00 PM'
          : 'Mon–Fri · 10:30 AM – 7:00 PM',
      slots: isSunday ? [] : isSaturday ? SATURDAY_SLOTS : WEEKDAY_SLOTS,
    });
  }

  return days;
}

function resolveIncomingBooking(
  incomingServiceId: string,
  incomingArtTier: 0 | 1 | 2 | 3 | 4,
  incomingRemovalId: string,
  incomingLookTitle?: string
): {
  serviceId: string;
  artTier: 0 | 1 | 2 | 3 | 4;
  removalId: string;
  prefilledNote: string;
} {
  // Handle invocations coming from Add-Ons or Nail Art Tiers cleanly
  if (incomingServiceId.startsWith('art-tier-')) {
    const parsedTier = Number(incomingServiceId.replace('art-tier-', ''));
    const safeTier =
      parsedTier >= 1 && parsedTier <= 4
        ? (parsedTier as 1 | 2 | 3 | 4)
        : incomingArtTier;
    return {
      serviceId: 'biab-mani',
      artTier: safeTier,
      removalId: incomingRemovalId || 'none',
      prefilledNote: incomingLookTitle ? `Inspo: ${incomingLookTitle}` : '',
    };
  }

  if (incomingServiceId === 'addon-foreign-removal') {
    return {
      serviceId: 'gel-mani',
      artTier: 0,
      removalId: 'foreign-gel',
      prefilledNote: 'Includes foreign salon removal',
    };
  }

  if (incomingServiceId === 'addon-inhouse-removal') {
    return {
      serviceId: 'gel-mani',
      artTier: 0,
      removalId: 'inhouse-gel',
      prefilledNote: 'Returning Polishes gel soak-off',
    };
  }

  if (incomingServiceId === 'addon-gel-pedi') {
    return {
      serviceId: 'hot-stone-pedi',
      artTier: 0,
      removalId: 'none',
      prefilledNote: 'Add LED-cured Gel Polish upgrade (+$15)',
    };
  }

  if (incomingServiceId.startsWith('addon-')) {
    const addon = SERVICES.find((s) => s.id === incomingServiceId);
    return {
      serviceId: 'gel-mani',
      artTier: 0,
      removalId: 'none',
      prefilledNote: addon ? `Requested add-on: ${addon.name}` : '',
    };
  }

  const validPrimary = PRIMARY_SERVICES.some((s) => s.id === incomingServiceId);
  return {
    serviceId: validPrimary ? incomingServiceId : 'biab-mani',
    artTier: incomingArtTier,
    removalId: incomingRemovalId || 'none',
    prefilledNote: incomingLookTitle ? `Inspo: ${incomingLookTitle}` : '',
  };
}

function generateConfirmationCode(): string {
  const num = 1000 + Math.floor(Math.random() * 9000);
  return `POL-${num}`;
}

export function BookingModal() {
  const { booking } = usePolishesStore();

  const [step, setStep] = useState<BookingStep>(1);
  const [serviceId, setServiceId] = useState<string>('biab-mani');
  const [removalId, setRemovalId] = useState<string>('none');
  const [artTier, setArtTier] = useState<NailArtTier['tier']>(1);
  const [artistId, setArtistId] = useState<string>('any');

  const [days, setDays] = useState<DayOption[]>([]);
  const [selectedDayIso, setSelectedDayIso] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const [guestName, setGuestName] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [guestNotes, setGuestNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [confirmationCode, setConfirmationCode] = useState<string>('POL-8421');

  // Hydrate booking state every time the modal opens
  useEffect(() => {
    if (!booking.isOpen) return;

    const resolved = resolveIncomingBooking(
      booking.serviceId,
      booking.artTier,
      booking.removalId,
      booking.lookTitle
    );

    const upcoming = buildNextSevenDays();
    const firstOpenDay = upcoming.find((day) => !day.isSunday) ?? upcoming[0];

    setStep(1);
    setServiceId(resolved.serviceId);
    setArtTier(resolved.artTier);
    setRemovalId(resolved.removalId);
    setArtistId(booking.artistId || 'any');
    setDays(upcoming);
    setSelectedDayIso(firstOpenDay?.iso ?? '');
    setSelectedTime(firstOpenDay?.slots[1] ?? firstOpenDay?.slots[0] ?? '');
    setGuestNotes(resolved.prefilledNote);
    setFormError('');
  }, [
    booking.isOpen,
    booking.serviceId,
    booking.artTier,
    booking.removalId,
    booking.artistId,
    booking.lookTitle,
  ]);

  // ESC key + background scroll lock while open
  useEffect(() => {
    if (!booking.isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBookingModal();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [booking.isOpen]);

  const selectedService = useMemo(
    () =>
      PRIMARY_SERVICES.find((item) => item.id === serviceId) ??
      PRIMARY_SERVICES[0],
    [serviceId]
  );

  const selectedRemoval = useMemo(
    () =>
      BILINGUAL_REMOVALS.find((item) => item.id === removalId) ??
      BILINGUAL_REMOVALS[0],
    [removalId]
  );

  const selectedArtMeta = useMemo(
    () =>
      NAIL_ART_TIERS.find((tier) => tier.tier === artTier) ?? NAIL_ART_TIERS[0],
    [artTier]
  );

  const selectedArtist = useMemo(
    () => ARTISTS.find((artist) => artist.id === artistId),
    [artistId]
  );

  const prefilledArtist = useMemo(
    () => ARTISTS.find((artist) => artist.id === booking.artistId),
    [booking.artistId]
  );

  const selectedDay = useMemo(
    () => days.find((day) => day.iso === selectedDayIso) ?? days.find((d) => !d.isSunday),
    [days, selectedDayIso]
  );

  const estimatedTotal =
    selectedService.price + selectedRemoval.price + selectedArtMeta.priceFull;

  const estimatedMinutes =
    selectedService.durationMin +
    selectedRemoval.minutes +
    selectedArtMeta.durationFull;

  const prefillBannerText = useMemo(() => {
    if (booking.lookTitle && prefilledArtist) {
      return `Pre-selected: ${booking.lookTitle} with ${prefilledArtist.name}`;
    }
    if (booking.lookTitle) {
      return `Pre-selected Look: ${booking.lookTitle}`;
    }
    if (prefilledArtist) {
      return `Pre-selected Artist: ${prefilledArtist.name} · ${prefilledArtist.role}`;
    }
    return null;
  }, [booking.lookTitle, prefilledArtist]);

  const handleSelectDay = (day: DayOption) => {
    if (day.isSunday) return;
    setSelectedDayIso(day.iso);
    if (!day.slots.includes(selectedTime)) {
      setSelectedTime(day.slots[1] ?? day.slots[0] ?? '');
    }
  };

  const handleConfirmSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = guestName.trim();
    const digits = guestPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your name so we can greet you at the desk.');
      return;
    }
    if (digits.length < 10) {
      setFormError(
        'Please enter a 10-digit mobile number for your SMS confirmation.'
      );
      return;
    }

    setFormError('');
    setConfirmationCode(generateConfirmationCode());
    setStep(4);
  };

  const handleOpenBriefFromReceipt = () => {
    closeBookingModal();
    loadServiceIntoConcierge(selectedService.id);
  };

  return (
    <AnimatePresence>
      {booking.isOpen && (
        <motion.div
          key="booking-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeBookingModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#231B17]/65 p-0 backdrop-blur-sm sm:items-center sm:p-5"
        >
          <motion.div
            key="booking-modal-sheet"
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] border border-[#231B17]/15 bg-[#FDFBF7] shadow-2xl sm:rounded-[28px]"
          >
            {/* Top Modal Header + Step Progress */}
            <div className="shrink-0 border-b border-[#231B17]/10 bg-[#F8F4EE] px-5 pb-4 pt-5 sm:px-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full accent-soft-bg border border-[var(--accent-solid)]/25 px-3 py-0.5 text-[11px] font-semibold text-[var(--accent-deep)]">
                      <Sparkles className="h-3 w-3" />
                      Guest Booking · No Account Needed
                    </span>
                    <span className="text-[11px] font-medium text-[#6F6057]">
                      Greenleigh Studio · Suite 105
                    </span>
                  </div>

                  <h2
                    id="booking-modal-title"
                    className="mt-2 font-editorial text-2xl font-medium text-[#231B17] sm:text-3xl leading-tight"
                  >
                    {step === 4
                      ? 'Your Chair Is Reserved'
                      : 'Reserve Your Studio Visit'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeBookingModal}
                  aria-label="Close booking modal"
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#231B17]/12 bg-[#FDFBF7] text-[#231B17] transition-colors hover:bg-[#231B17] hover:text-[#FDFBF7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Pre-filled Look / Artist Banner */}
              {prefillBannerText && step !== 4 && (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl border border-[var(--accent-solid)]/30 accent-soft-bg px-3.5 py-2.5 text-xs sm:text-sm">
                  <p className="inline-flex items-center gap-2 font-medium text-[#231B17]">
                    <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent-deep)]" />
                    <span>{prefillBannerText}</span>
                  </p>
                  <span className="hidden shrink-0 text-xs font-medium text-[var(--accent-deep)] sm:inline">
                    Editable below
                  </span>
                </div>
              )}

              {/* Step Progress Bar (Steps 1-3) */}
              {step !== 4 && (
                <nav
                  aria-label="Booking progress"
                  className="mt-4 grid grid-cols-3 gap-2"
                >
                  {STEPS.map(({ step: stepNum, label }) => {
                    const isCompleted = step > stepNum;
                    const isCurrent = step === stepNum;
                    const canNavigate = stepNum < step;

                    return (
                      <button
                        key={stepNum}
                        type="button"
                        disabled={!canNavigate}
                        onClick={() => canNavigate && setStep(stepNum)}
                        className={`group flex min-h-[44px] flex-col justify-center rounded-xl border px-3 py-2 text-left transition-colors ${
                          isCurrent
                            ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                            : isCompleted
                              ? 'cursor-pointer border-[var(--accent-solid)]/35 bg-[#FDFBF7] text-[#231B17] hover:bg-[#F1EAE0]'
                              : 'border-[#231B17]/10 bg-[#FDFBF7]/60 text-[#6F6057]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold ${
                              isCurrent
                                ? 'bg-[#FDFBF7] text-[#231B17]'
                                : isCompleted
                                  ? 'bg-[var(--accent-deep)] text-[#FDFBF7]'
                                  : 'bg-[#F1EAE0] text-[#564840]'
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              stepNum
                            )}
                          </span>
                          <span className="truncate text-xs font-semibold">
                            {label}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              )}
            </div>

            {/* Mobile/Tablet Compact Live Summary Strip (Steps 1-3) */}
            {step !== 4 && (
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#231B17]/10 bg-[#F1EAE0] px-5 py-2.5 lg:hidden">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#231B17]">
                    {selectedService.name}
                    {artTier > 0 ? ` + Tier ${artTier}` : ''}
                  </p>
                  <p className="truncate text-[11px] text-[#564840]">
                    {selectedArtist ? selectedArtist.name : 'Any Available Artist'}
                    {selectedDay && selectedTime && step >= 2
                      ? ` · ${selectedDay.weekdayShort}, ${selectedDay.monthShort} ${selectedDay.dayNum} at ${selectedTime}`
                      : ''}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-bold tabular-nums text-[#231B17]">
                    ${estimatedTotal}
                  </p>
                  <p className="text-[11px] tabular-nums text-[#564840]">
                    ~{estimatedMinutes} min
                  </p>
                </div>
              </div>
            )}

            {/* Main Scrollable Content Area */}
            <div className="flex-1 overflow-y-auto">
              {step === 4 ? (
                /* STEP 4 — CONFIRMED RECEIPT VIEW */
                <motion.div
                  key="booking-step-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="p-6 sm:p-8"
                >
                  <div className="mx-auto max-w-2xl">
                    {/* Confirmation Crest */}
                    <div className="flex flex-col items-center text-center">
                      <motion.div
                        initial={{ scale: 0.75, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 22,
                        }}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-deep)] text-[#FDFBF7] shadow-lg"
                      >
                        <CheckCircle2 className="h-8 w-8" />
                      </motion.div>

                      <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#231B17]/12 bg-[#F8F4EE] px-4 py-1 font-mono text-xs font-semibold tracking-wider text-[#231B17]">
                        CONFIRMATION #{confirmationCode}
                      </p>

                      <h3 className="mt-3 font-editorial text-3xl font-medium text-[#231B17] sm:text-4xl">
                        We can&apos;t wait to welcome you, {guestName.trim()}.
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#564840]">
                        A calendar text confirmation and 24-hour reminder have
                        been queued for{' '}
                        <span className="font-semibold text-[#231B17]">
                          {guestPhone}
                        </span>
                        . No charge today.
                      </p>
                    </div>

                    {/* Receipt Calendar Summary Card */}
                    <div className="mt-7 rounded-3xl border border-[#231B17]/12 bg-[#F8F4EE] p-5 sm:p-6">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl bg-[#FDFBF7] p-4 border border-[#231B17]/8">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6F6057]">
                            <Calendar className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                            Date &amp; Time
                          </p>
                          <p className="mt-1.5 font-editorial text-2xl font-medium text-[#231B17]">
                            {selectedDay?.fullLabel}
                          </p>
                          <p className="text-sm font-semibold text-[var(--accent-deep)]">
                            {selectedTime} &middot; ~{estimatedMinutes} mins
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[#FDFBF7] p-4 border border-[#231B17]/8">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#6F6057]">
                            <User className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                            Your Artist
                          </p>
                          <div className="mt-1.5 flex items-center gap-2.5">
                            {selectedArtist && (
                              <img
                                src={selectedArtist.portrait}
                                alt={selectedArtist.name}
                                className="h-9 w-9 rounded-full object-cover"
                              />
                            )}
                            <div>
                              <p className="text-base font-semibold text-[#231B17]">
                                {selectedArtist
                                  ? selectedArtist.name
                                  : 'First Available Artist'}
                              </p>
                              <p className="text-xs text-[#564840]">
                                {selectedArtist
                                  ? selectedArtist.role
                                  : 'Matched to your service craft'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Itemized Receipt Breakdown */}
                      <div className="mt-4 divide-y divide-[#231B17]/10 rounded-2xl border border-[#231B17]/8 bg-[#FDFBF7] px-4 py-2 text-sm">
                        <div className="flex items-center justify-between py-2.5">
                          <span className="font-medium text-[#231B17]">
                            {selectedService.name}
                          </span>
                          <span className="font-semibold tabular-nums text-[#231B17]">
                            ${selectedService.price}
                          </span>
                        </div>
                        {artTier > 0 && (
                          <div className="flex items-center justify-between py-2.5">
                            <span className="text-[#564840]">
                              {selectedArtMeta.name}
                            </span>
                            <span className="font-semibold tabular-nums text-[#231B17]">
                              +${selectedArtMeta.priceFull}
                            </span>
                          </div>
                        )}
                        {selectedRemoval.id !== 'none' && (
                          <div className="flex items-center justify-between py-2.5">
                            <span className="text-[#564840]">
                              {selectedRemoval.en}
                            </span>
                            <span className="font-semibold tabular-nums text-[#231B17]">
                              {selectedRemoval.price === 0
                                ? 'Complimentary'
                                : `+$${selectedRemoval.price}`}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center justify-between py-3">
                          <span className="font-semibold text-[#231B17]">
                            Estimated Studio Total
                          </span>
                          <span className="font-editorial text-2xl font-semibold tabular-nums text-[#231B17]">
                            ${estimatedTotal}
                          </span>
                        </div>
                      </div>

                      {guestNotes.trim() && (
                        <p className="mt-3 text-xs text-[#564840]">
                          <span className="font-semibold text-[#231B17]">
                            Note for artist:{' '}
                          </span>
                          {guestNotes.trim()}
                        </p>
                      )}
                    </div>

                    {/* Greenleigh Parking Reminder */}
                    <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-[var(--accent-solid)]/25 accent-soft-bg p-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#231B17] text-[#FDFBF7]">
                          <Car className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-deep)]">
                            Greenleigh Arrival &amp; Parking
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#231B17]">
                            750 Concourse Cir #105, Middle River, MD 21220
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#564840]">
                            Complimentary surface parking directly outside Suite
                            105 beside The UPS Store, just off White Marsh Blvd
                            (MD-43).
                          </p>
                        </div>
                      </div>

                      <a
                        href={SALON_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#231B17]/20 bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#231B17] transition-colors hover:bg-[#231B17] hover:text-[#FDFBF7]"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        Directions
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    {/* Final Actions */}
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={handleOpenBriefFromReceipt}
                        className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#231B17]/20 bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#231B17] transition-colors hover:bg-[#F1EAE0]"
                      >
                        <FileText className="h-4 w-4 text-[var(--accent-deep)]" />
                        Open Bilingual Nail Brief
                      </button>

                      <button
                        type="button"
                        onClick={closeBookingModal}
                        className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-full bg-[#231B17] px-6 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* STEPS 1–3 TWO-COLUMN STUDIO CHECKOUT */
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Active Step Panel */}
                  <div className="p-5 sm:p-7 lg:col-span-8">
                    <AnimatePresence mode="wait">
                      {/* STEP 1 — SERVICE & PREFERENCES */}
                      {step === 1 && (
                        <motion.div
                          key="booking-step-1"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-6"
                        >
                          {/* 1. Primary Service Selector */}
                          <div>
                            <label
                              htmlFor="booking-service-select"
                              className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#564840]"
                            >
                              1. Choose Your Base Service
                            </label>
                            <div className="relative mt-2">
                              <select
                                id="booking-service-select"
                                value={serviceId}
                                onChange={(e) => setServiceId(e.target.value)}
                                className="min-h-[48px] w-full cursor-pointer appearance-none rounded-2xl border border-[#231B17]/18 bg-[#FDFBF7] px-4 py-3 pr-10 text-sm font-semibold text-[#231B17] transition-colors hover:border-[#231B17]/35 focus:border-[var(--accent-solid)]"
                              >
                                {BOOKABLE_CATEGORIES.map((category) => (
                                  <optgroup
                                    key={category.id}
                                    label={category.label}
                                  >
                                    {PRIMARY_SERVICES.filter(
                                      (s) => s.category === category.id
                                    ).map((item) => (
                                      <option key={item.id} value={item.id}>
                                        {item.name} — {item.priceLabel} (
                                        {item.durationMin} min)
                                      </option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#564840]"
                              >
                                ▼
                              </span>
                            </div>

                            {/* Quick-tap signature service chips */}
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {['gel-mani', 'biab-mani', 'gel-x', 'botanical-pedi'].map(
                                (quickId) => {
                                  const svc = PRIMARY_SERVICES.find(
                                    (s) => s.id === quickId
                                  );
                                  if (!svc) return null;
                                  const isSelected = serviceId === quickId;
                                  return (
                                    <button
                                      key={quickId}
                                      type="button"
                                      onClick={() => setServiceId(quickId)}
                                      className={`min-h-[44px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                        isSelected
                                          ? 'bg-[#231B17] text-[#FDFBF7]'
                                          : 'border border-[#231B17]/12 bg-[#F8F4EE] text-[#564840] hover:border-[#231B17]/30 hover:text-[#231B17]'
                                      }`}
                                    >
                                      {svc.name.replace('Structured ', '')}{' '}
                                      <span className="tabular-nums opacity-85">
                                        {svc.priceLabel}
                                      </span>
                                    </button>
                                  );
                                }
                              )}
                            </div>
                          </div>

                          {/* 2. Removal Option */}
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#564840]">
                              2. Do You Need Removal?
                            </p>
                            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {BILINGUAL_REMOVALS.map((removal) => {
                                const isSelected = removalId === removal.id;
                                return (
                                  <button
                                    key={removal.id}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => setRemovalId(removal.id)}
                                    className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                                      isSelected
                                        ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                        : 'border-[#231B17]/12 bg-[#FDFBF7] text-[#231B17] hover:border-[#231B17]/30 hover:bg-[#F8F4EE]'
                                    }`}
                                  >
                                    <div className="min-w-0">
                                      <p className="text-xs sm:text-sm font-semibold leading-snug">
                                        {removal.en}
                                      </p>
                                      <p
                                        className={`text-[11px] ${
                                          isSelected
                                            ? 'text-[#F8F4EE]/80'
                                            : 'text-[#6F6057]'
                                        }`}
                                      >
                                        {removal.minutes === 0
                                          ? 'No extra time'
                                          : `+${removal.minutes} min`}
                                      </p>
                                    </div>
                                    <span
                                      className={`shrink-0 text-xs font-semibold tabular-nums ${
                                        isSelected
                                          ? 'text-[#FDFBF7]'
                                          : 'text-[var(--accent-deep)]'
                                      }`}
                                    >
                                      {removal.price === 0
                                        ? 'Free'
                                        : `+$${removal.price}`}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* 3. Nail Art Tier (0-4) */}
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#564840]">
                                3. Nail Art Tier (Optional)
                              </p>
                              <span className="text-xs text-[#6F6057]">
                                {selectedArtMeta.durationFull > 0
                                  ? `+${selectedArtMeta.durationFull} min`
                                  : 'Solid gloss'}
                              </span>
                            </div>
                            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-5">
                              {NAIL_ART_TIERS.map((tier) => {
                                const isSelected = artTier === tier.tier;
                                return (
                                  <button
                                    key={tier.tier}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => setArtTier(tier.tier)}
                                    className={`flex min-h-[54px] cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-2 text-center transition-colors ${
                                      isSelected
                                        ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                        : 'border-[#231B17]/12 bg-[#FDFBF7] text-[#231B17] hover:border-[#231B17]/30 hover:bg-[#F8F4EE]'
                                    }`}
                                  >
                                    <span className="text-xs font-semibold">
                                      {tier.tier === 0
                                        ? 'No Art'
                                        : `Tier ${tier.tier}`}
                                    </span>
                                    <span
                                      className={`mt-0.5 text-[11px] font-medium tabular-nums ${
                                        isSelected
                                          ? 'text-[#F8F4EE]/85'
                                          : 'text-[#6F6057]'
                                      }`}
                                    >
                                      {tier.priceFull === 0
                                        ? '$0'
                                        : `+$${tier.priceFull}`}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                            <p className="mt-2 text-xs text-[#564840]">
                              <span className="font-semibold text-[#231B17]">
                                {selectedArtMeta.name}:
                              </span>{' '}
                              {selectedArtMeta.examples}.
                            </p>
                          </div>

                          {/* 4. Artist Preference */}
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#564840]">
                              4. Preferred Artist
                            </p>
                            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                              <button
                                type="button"
                                aria-pressed={artistId === 'any'}
                                onClick={() => setArtistId('any')}
                                className={`flex min-h-[56px] cursor-pointer items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-colors ${
                                  artistId === 'any'
                                    ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                    : 'border-[#231B17]/12 bg-[#FDFBF7] text-[#231B17] hover:border-[#231B17]/30 hover:bg-[#F8F4EE]'
                                }`}
                              >
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                                    artistId === 'any'
                                      ? 'bg-[#FDFBF7]/15 text-[#FDFBF7]'
                                      : 'accent-soft-bg text-[var(--accent-deep)]'
                                  }`}
                                >
                                  <Sparkles className="h-4 w-4" />
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-semibold">
                                    Any Available
                                  </p>
                                  <p
                                    className={`truncate text-[11px] ${
                                      artistId === 'any'
                                        ? 'text-[#F8F4EE]/80'
                                        : 'text-[#6F6057]'
                                    }`}
                                  >
                                    Earliest chair
                                  </p>
                                </div>
                              </button>

                              {ARTISTS.map((artist) => {
                                const isSelected = artistId === artist.id;
                                return (
                                  <button
                                    key={artist.id}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => setArtistId(artist.id)}
                                    className={`flex min-h-[56px] cursor-pointer items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-colors ${
                                      isSelected
                                        ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                        : 'border-[#231B17]/12 bg-[#FDFBF7] text-[#231B17] hover:border-[#231B17]/30 hover:bg-[#F8F4EE]'
                                    }`}
                                  >
                                    <img
                                      src={artist.portrait}
                                      alt={artist.name}
                                      className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-[#231B17]/15"
                                    />
                                    <div className="min-w-0">
                                      <p className="truncate text-xs font-semibold">
                                        {artist.name}
                                      </p>
                                      <p
                                        className={`truncate text-[11px] ${
                                          isSelected
                                            ? 'text-[#F8F4EE]/80'
                                            : 'text-[#6F6057]'
                                        }`}
                                      >
                                        {artist.featuredTier}
                                      </p>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231B17] px-6 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                            >
                              Continue to Date &amp; Time
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 2 — DATE & TIME */}
                      {step === 2 && (
                        <motion.div
                          key="booking-step-2"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-6"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#564840]">
                                Select a Day (Next 7 Days)
                              </p>
                              <p className="text-xs font-medium text-[#6F6057]">
                                Mon–Fri 10:30–7 &middot; Sat 10–6 &middot; Sun
                                Closed
                              </p>
                            </div>

                            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
                              {days.map((day) => {
                                const isSelected = selectedDay?.iso === day.iso;
                                return (
                                  <button
                                    key={day.iso}
                                    type="button"
                                    disabled={day.isSunday}
                                    aria-pressed={isSelected}
                                    onClick={() => handleSelectDay(day)}
                                    className={`flex min-h-[76px] flex-col items-center justify-center rounded-2xl border px-2 py-2.5 text-center transition-colors ${
                                      day.isSunday
                                        ? 'cursor-not-allowed border-[#231B17]/8 bg-[#F1EAE0]/70 text-[#6F6057]/70'
                                        : isSelected
                                          ? 'cursor-pointer border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-sm'
                                          : 'cursor-pointer border-[#231B17]/12 bg-[#FDFBF7] text-[#231B17] hover:border-[#231B17]/35 hover:bg-[#F8F4EE]'
                                    }`}
                                  >
                                    <span
                                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                                        day.isSunday
                                          ? 'text-[#6F6057]'
                                          : isSelected
                                            ? 'text-[#F8F4EE]/80'
                                            : 'text-[#6F6057]'
                                      }`}
                                    >
                                      {day.weekdayShort}
                                    </span>
                                    <span className="mt-1 font-editorial text-2xl font-semibold tabular-nums leading-none">
                                      {day.dayNum}
                                    </span>
                                    <span
                                      className={`mt-1 text-[10px] font-medium ${
                                        day.isSunday
                                          ? 'text-[#6F6057]'
                                          : isSelected
                                            ? 'text-[#E5DBC9]'
                                            : 'text-[#6F6057]'
                                      }`}
                                    >
                                      {day.isSunday ? 'Closed' : day.monthShort}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Available Time Slot Pills */}
                          {selectedDay && (
                            <div>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#564840]">
                                  Available Times for {selectedDay.fullLabel}
                                </p>
                                <span className="text-xs font-medium text-[var(--accent-deep)]">
                                  {selectedDay.hoursLabel}
                                </span>
                              </div>

                              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                                {selectedDay.slots.map((slot) => {
                                  const isSelected = selectedTime === slot;
                                  return (
                                    <button
                                      key={slot}
                                      type="button"
                                      aria-pressed={isSelected}
                                      onClick={() => setSelectedTime(slot)}
                                      className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border px-4 py-2.5 text-sm font-semibold tabular-nums transition-colors ${
                                        isSelected
                                          ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7] shadow-sm'
                                          : 'border-[#231B17]/14 bg-[#FDFBF7] text-[#231B17] hover:border-[#231B17]/35 hover:bg-[#F8F4EE]'
                                      }`}
                                    >
                                      <Clock className="h-3.5 w-3.5 opacity-80" />
                                      {slot}
                                    </button>
                                  );
                                })}
                              </div>

                              <p className="mt-3 text-xs text-[#6F6057]">
                                Full ~{estimatedMinutes}-minute chair block
                                reserved with{' '}
                                <span className="font-semibold text-[#231B17]">
                                  {selectedArtist
                                    ? selectedArtist.name
                                    : 'your matched Polishes artist'}
                                </span>
                                .
                              </p>
                            </div>
                          )}

                          <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#231B17]/18 bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#231B17] transition-colors hover:bg-[#F1EAE0]"
                            >
                              <ArrowLeft className="h-4 w-4" />
                              Back
                            </button>
                            <button
                              type="button"
                              disabled={!selectedDay || !selectedTime}
                              onClick={() => setStep(3)}
                              className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231B17] px-6 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Continue to Guest Details
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 3 — GUEST CHECKOUT (ZERO LOGIN) */}
                      {step === 3 && (
                        <motion.form
                          key="booking-step-3"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          onSubmit={handleConfirmSubmit}
                          noValidate
                          className="space-y-5"
                        >
                          <div className="rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE] px-4 py-3 text-xs leading-relaxed text-[#564840]">
                            <span className="font-semibold text-[#231B17]">
                              Zero passwords or app downloads.
                            </span>{' '}
                            Enter your name and mobile number below to lock in
                            your chair instantly.
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="booking-guest-name"
                                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#564840]"
                              >
                                Full Name <span aria-hidden="true">*</span>
                              </label>
                              <input
                                id="booking-guest-name"
                                type="text"
                                required
                                autoComplete="name"
                                placeholder="e.g., Lauren Miller"
                                value={guestName}
                                onChange={(e) => {
                                  setGuestName(e.target.value);
                                  if (formError) setFormError('');
                                }}
                                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#231B17]/18 bg-[#FDFBF7] px-4 py-3 text-sm text-[#231B17] placeholder:text-[#6F6057]/75 focus:border-[var(--accent-solid)]"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="booking-guest-phone"
                                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#564840]"
                              >
                                Mobile Phone (SMS Reminder){' '}
                                <span aria-hidden="true">*</span>
                              </label>
                              <input
                                id="booking-guest-phone"
                                type="tel"
                                required
                                autoComplete="tel"
                                placeholder="(410) 555-0192"
                                value={guestPhone}
                                onChange={(e) => {
                                  setGuestPhone(e.target.value);
                                  if (formError) setFormError('');
                                }}
                                className="mt-1.5 min-h-[48px] w-full rounded-2xl border border-[#231B17]/18 bg-[#FDFBF7] px-4 py-3 text-sm text-[#231B17] placeholder:text-[#6F6057]/75 focus:border-[var(--accent-solid)]"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="booking-guest-notes"
                              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#564840]"
                            >
                              Optional Notes / Inspo Note
                            </label>
                            <textarea
                              id="booking-guest-notes"
                              rows={3}
                              placeholder="Share shape preference, sensitive cuticles, quiet appointment request, or bridal party notes..."
                              value={guestNotes}
                              onChange={(e) => setGuestNotes(e.target.value)}
                              className="mt-1.5 w-full rounded-2xl border border-[#231B17]/18 bg-[#FDFBF7] px-4 py-3 text-sm text-[#231B17] placeholder:text-[#6F6057]/75 focus:border-[var(--accent-solid)]"
                            />
                          </div>

                          {formError && (
                            <p
                              role="alert"
                              className="rounded-xl border border-[#7A2B33]/30 bg-[#F3E0E2] px-4 py-2.5 text-xs font-semibold text-[#5C1D24]"
                            >
                              {formError}
                            </p>
                          )}

                          {/* Transparent Policy Summary */}
                          <div className="rounded-2xl border border-[#231B17]/10 bg-[#F1EAE0] p-4">
                            <div className="flex items-start gap-2.5">
                              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]" />
                              <div>
                                <p className="text-xs font-semibold text-[#231B17]">
                                  Transparent Studio Policy
                                </p>
                                <p className="mt-1 text-xs leading-relaxed text-[#564840]">
                                  No charge today &middot; Free reschedule up to
                                  12 hours prior &middot; Card holds reserve
                                  artist time. Pay smoothly at checkout after
                                  your service.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#231B17]/18 bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#231B17] transition-colors hover:bg-[#F1EAE0]"
                            >
                              <ArrowLeft className="h-4 w-4" />
                              Back
                            </button>
                            <button
                              type="submit"
                              className="inline-flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231B17] px-6 py-3 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-colors hover:bg-[var(--accent-deep)]"
                            >
                              <Check className="h-4 w-4" />
                              Confirm Appointment
                            </button>
                          </div>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Right Live Summary Sidebar (Desktop) */}
                  <aside
                    aria-label="Appointment summary"
                    className="hidden border-l border-[#231B17]/10 bg-[#F8F4EE] p-6 lg:col-span-4 lg:flex lg:flex-col lg:justify-between"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-deep)]">
                        Live Appointment Summary
                      </p>

                      <div className="mt-4 space-y-3.5 text-sm">
                        <div className="rounded-2xl border border-[#231B17]/10 bg-[#FDFBF7] p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold text-[#231B17]">
                                {selectedService.name}
                              </p>
                              <p className="mt-0.5 text-xs text-[#6F6057]">
                                {selectedService.durationMin} min base
                              </p>
                            </div>
                            <span className="font-semibold tabular-nums text-[#231B17]">
                              ${selectedService.price}
                            </span>
                          </div>

                          {artTier > 0 && (
                            <div className="mt-3 flex items-start justify-between gap-2 border-t border-[#231B17]/8 pt-3 text-xs">
                              <span className="text-[#564840]">
                                {selectedArtMeta.shortName} (+
                                {selectedArtMeta.durationFull}m)
                              </span>
                              <span className="font-semibold tabular-nums text-[#231B17]">
                                +${selectedArtMeta.priceFull}
                              </span>
                            </div>
                          )}

                          {selectedRemoval.id !== 'none' && (
                            <div className="mt-3 flex items-start justify-between gap-2 border-t border-[#231B17]/8 pt-3 text-xs">
                              <span className="text-[#564840]">
                                {selectedRemoval.en} (+{selectedRemoval.minutes}
                                m)
                              </span>
                              <span className="font-semibold tabular-nums text-[#231B17]">
                                {selectedRemoval.price === 0
                                  ? 'Free'
                                  : `+$${selectedRemoval.price}`}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Artist & Slot Preview */}
                        <div className="space-y-2.5 rounded-2xl border border-[#231B17]/10 bg-[#FDFBF7] p-4 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#6F6057]">Artist</span>
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#231B17]">
                              {selectedArtist && (
                                <img
                                  src={selectedArtist.portrait}
                                  alt=""
                                  className="h-5 w-5 rounded-full object-cover"
                                />
                              )}
                              {selectedArtist
                                ? selectedArtist.name
                                : 'Any Available'}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-[#231B17]/8 pt-2.5">
                            <span className="text-[#6F6057]">Date</span>
                            <span className="font-semibold text-[#231B17]">
                              {selectedDay
                                ? `${selectedDay.weekdayShort}, ${selectedDay.monthShort} ${selectedDay.dayNum}`
                                : 'Choose next'}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-[#231B17]/8 pt-2.5">
                            <span className="text-[#6F6057]">Time</span>
                            <span className="font-semibold tabular-nums text-[#231B17]">
                              {selectedTime || 'Choose next'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Total Footer */}
                    <div className="mt-6 border-t border-[#231B17]/12 pt-4">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#564840]">
                          Estimated Total
                        </span>
                        <span className="font-editorial text-3xl font-semibold tabular-nums text-[#231B17]">
                          ${estimatedTotal}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-xs text-[#6F6057]">
                        <span>Estimated chair time</span>
                        <span className="inline-flex items-center gap-1 font-medium tabular-nums text-[#231B17]">
                          <Clock className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                          ~{estimatedMinutes} mins
                        </span>
                      </div>
                      <p className="mt-3 text-[11px] leading-relaxed text-[#6F6057]">
                        Due today: <strong className="text-[#231B17]">$0</strong>
                        . Confirmed upfront with your artist before starting.
                      </p>
                    </div>
                  </aside>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BookingModal;
