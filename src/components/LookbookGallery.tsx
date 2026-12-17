import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  Clock,
  FileText,
  Filter,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ARTISTS,
  BILINGUAL_FINISHES,
  NAIL_ART_TIERS,
  type LookbookItem,
} from '../data/salonData';
import {
  loadLookIntoConcierge,
  openBookingModal,
  usePolishesStore,
} from '../lib/store';

type VibeFilter = 'All' | LookbookItem['vibe'];
type ShapeFilter = 'All Shapes' | LookbookItem['shape'];
type TierFilter = 'All Tiers' | 1 | 2 | 3 | 4;
type ArtistFilter = 'All Artists' | 'Linh' | 'Mai' | 'Chloe' | 'Hannah';

const VIBE_OPTIONS: VibeFilter[] = [
  'All',
  'Minimalist',
  'Chrome & Cat-Eye',
  'French',
  'Floral & 3D',
  'Bridal',
];

const SHAPE_OPTIONS: ShapeFilter[] = [
  'All Shapes',
  'Almond',
  'Squoval',
  'Square',
  'Coffin',
  'Oval',
];

const TIER_OPTIONS: { value: TierFilter; label: string }[] = [
  { value: 'All Tiers', label: 'All Tiers' },
  { value: 1, label: 'Tier 1' },
  { value: 2, label: 'Tier 2' },
  { value: 3, label: 'Tier 3' },
  { value: 4, label: 'Tier 4' },
];

const ARTIST_OPTIONS: ArtistFilter[] = [
  'All Artists',
  'Linh',
  'Mai',
  'Chloe',
  'Hannah',
];

export function LookbookGallery() {
  const { lookbook } = usePolishesStore();

  const [selectedVibe, setSelectedVibe] = useState<VibeFilter>('All');
  const [selectedShape, setSelectedShape] = useState<ShapeFilter>('All Shapes');
  const [selectedTier, setSelectedTier] = useState<TierFilter>('All Tiers');
  const [selectedArtist, setSelectedArtist] =
    useState<ArtistFilter>('All Artists');
  const [activeLook, setActiveLook] = useState<LookbookItem | null>(null);

  const hasActiveFilters =
    selectedVibe !== 'All' ||
    selectedShape !== 'All Shapes' ||
    selectedTier !== 'All Tiers' ||
    selectedArtist !== 'All Artists';

  const filteredLooks = useMemo(() => {
    return lookbook.filter((item) => {
      if (selectedVibe !== 'All' && item.vibe !== selectedVibe) return false;
      if (selectedShape !== 'All Shapes' && item.shape !== selectedShape)
        return false;
      if (selectedTier !== 'All Tiers' && item.artTier !== selectedTier)
        return false;
      if (selectedArtist !== 'All Artists' && item.artistName !== selectedArtist)
        return false;
      return true;
    });
  }, [lookbook, selectedVibe, selectedShape, selectedTier, selectedArtist]);

  const hiddenNewUploadsCount = useMemo(() => {
    const totalNew = lookbook.filter((item) => item.isNewUpload).length;
    const visibleNew = filteredLooks.filter((item) => item.isNewUpload).length;
    return totalNew - visibleNew;
  }, [lookbook, filteredLooks]);

  const resetFilters = () => {
    setSelectedVibe('All');
    setSelectedShape('All Shapes');
    setSelectedTier('All Tiers');
    setSelectedArtist('All Artists');
  };

  // Close Look Detail modal on ESC & lock background scroll cleanly
  useEffect(() => {
    if (!activeLook) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLook(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeLook]);

  const activeArtist = activeLook
    ? ARTISTS.find((artist) => artist.id === activeLook.artistId)
    : undefined;

  const activeTierMeta = activeLook
    ? NAIL_ART_TIERS.find((tier) => tier.tier === activeLook.artTier)
    : undefined;

  const activeFinishMeta = activeLook
    ? BILINGUAL_FINISHES.find((finish) => finish.id === activeLook.finish)
    : undefined;

  const handleBookLook = (look: LookbookItem) => {
    setActiveLook(null);
    openBookingModal({
      serviceId: look.baseServiceId,
      artistId: look.artistId,
      artTier: look.artTier,
      lookTitle: look.title,
      estPrice: `$${look.estPriceMin}–$${look.estPriceMax}`,
      estDuration: look.estMinutes,
    });
  };

  const handleOpenInConcierge = (look: LookbookItem) => {
    setActiveLook(null);
    loadLookIntoConcierge(look);
  };

  return (
    <section
      id="lookbook"
      aria-labelledby="lookbook-heading"
      className="relative py-20 md:py-28 scroll-mt-20 bg-[#FDFBF7]"
    >
      {/* Fine hairline top divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#231B17]/15 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-deep)]">
              <span
                aria-hidden="true"
                className="inline-block h-px w-6 bg-[var(--accent-solid)]"
              />
              Studio Portfolio · Shoppable Recipes
            </p>
            <h2
              id="lookbook-heading"
              className="mt-3 font-editorial text-4xl font-medium tracking-tight text-[#231B17] sm:text-5xl md:text-[54px] leading-[1.05]"
            >
              The Seasonal Lookbook
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#564840]">
            Real sets crafted at our Greenleigh studio. Tap any look to inspect
            its exact base service, art tier, price range, and chair time—then
            book it in one click.
          </p>
        </div>

        {/* Multi-Facet Filter Bar */}
        <div className="mt-10 rounded-3xl border border-[#231B17]/10 bg-[#F8F4EE] p-4 sm:p-6">
          {/* Primary Vibe Pills */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter looks by vibe"
              className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              {VIBE_OPTIONS.map((vibe) => {
                const isActive = selectedVibe === vibe;
                return (
                  <button
                    key={vibe}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedVibe(vibe)}
                    className={`min-h-[44px] shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#231B17] text-[#FDFBF7] shadow-sm'
                        : 'border border-[#231B17]/12 bg-[#FDFBF7] text-[#564840] hover:border-[#231B17]/30 hover:text-[#231B17]'
                    }`}
                  >
                    {vibe}
                  </button>
                );
              })}
            </div>

            {/* Live Count & Quick Reset */}
            <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
              <p
                aria-live="polite"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#564840]"
              >
                {filteredLooks.length}{' '}
                {filteredLooks.length === 1 ? 'Look' : 'Looks'}
                <span className="font-normal text-[#6F6057]">
                  {' '}
                  of {lookbook.length}
                </span>
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--accent-solid)]/35 bg-[#FDFBF7] px-3.5 py-2 text-xs font-semibold text-[var(--accent-deep)] transition-colors hover:bg-[var(--accent-soft)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Secondary Refinement Filters: Shape, Art Tier, Artist */}
          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#231B17]/10 pt-4 lg:grid-cols-3">
            {/* Shape Filter */}
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6F6057]">
                <Filter className="h-3 w-3 text-[var(--accent-deep)]" />
                Shape
              </p>
              <div
                role="group"
                aria-label="Filter looks by nail shape"
                className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
              >
                {SHAPE_OPTIONS.map((shape) => {
                  const isActive = selectedShape === shape;
                  return (
                    <button
                      key={shape}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedShape(shape)}
                      className={`min-h-[44px] shrink-0 cursor-pointer rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-deep)] text-[#FDFBF7]'
                          : 'border border-[#231B17]/10 bg-[#FDFBF7] text-[#564840] hover:border-[#231B17]/30 hover:text-[#231B17]'
                      }`}
                    >
                      {shape}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Art Tier Filter */}
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6F6057]">
                Art Tier
              </p>
              <div
                role="group"
                aria-label="Filter looks by nail art tier"
                className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
              >
                {TIER_OPTIONS.map((tier) => {
                  const isActive = selectedTier === tier.value;
                  return (
                    <button
                      key={String(tier.value)}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedTier(tier.value)}
                      className={`min-h-[44px] shrink-0 cursor-pointer rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-deep)] text-[#FDFBF7]'
                          : 'border border-[#231B17]/10 bg-[#FDFBF7] text-[#564840] hover:border-[#231B17]/30 hover:text-[#231B17]'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Artist Filter */}
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6F6057]">
                Artist
              </p>
              <div
                role="group"
                aria-label="Filter looks by nail artist"
                className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
              >
                {ARTIST_OPTIONS.map((artist) => {
                  const isActive = selectedArtist === artist;
                  return (
                    <button
                      key={artist}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedArtist(artist)}
                      className={`min-h-[44px] shrink-0 cursor-pointer rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-deep)] text-[#FDFBF7]'
                          : 'border border-[#231B17]/10 bg-[#FDFBF7] text-[#564840] hover:border-[#231B17]/30 hover:text-[#231B17]'
                      }`}
                    >
                      {artist}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live notice if a newly approved studio photo is hidden by current filters */}
          {hiddenNewUploadsCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl accent-soft-bg border border-[var(--accent-solid)]/30 px-4 py-3">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#231B17]">
                <Sparkles className="h-4 w-4 text-[var(--accent-deep)]" />
                {hiddenNewUploadsCount} newly published studio{' '}
                {hiddenNewUploadsCount === 1 ? 'look is' : 'looks are'} hidden by
                your active filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] cursor-pointer rounded-full bg-[#231B17] px-4 py-2 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
              >
                Show Just Added
              </button>
            </div>
          )}
        </div>

        {/* Lookbook Editorial Portrait Grid or Empty State */}
        <div className="mt-8">
          {filteredLooks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-[#231B17]/10 bg-[#F8F4EE] px-6 py-16 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl accent-soft-bg text-[var(--accent-deep)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-editorial text-3xl font-medium text-[#231B17]">
                No looks match that exact recipe yet
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#564840]">
                Clear your filters to browse all studio sets, or design any
                custom combination directly in our interactive Nail Studio
                Estimator below.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#231B17] px-6 py-3 text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredLooks.map((look) => (
                  <motion.article
                    key={look.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{
                      duration: 0.34,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveLook(look)}
                      aria-label={`Inspect ${look.title} by ${look.artistName}, Tier ${look.artTier}, $${look.estPriceMin} to $${look.estPriceMax}`}
                      className="relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[24px] border border-[#231B17]/10 bg-[#F1EAE0] text-left shadow-[0_14px_34px_-22px_rgba(35,27,23,0.3)] transition-shadow duration-300 hover:shadow-[0_22px_46px_-22px_rgba(35,27,23,0.42)]"
                    >
                      <img
                        src={look.image}
                        alt={`${look.title} — ${look.shape} ${look.baseServiceName} by ${look.artistName}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />

                      {/* Subtle top scrim for crisp badge contrast */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#231B17]/45 to-transparent"
                      />

                      {/* Deep espresso bottom gradient scrim for WCAG-safe white text */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#231B17]/95 via-[#231B17]/58 to-transparent"
                      />

                      {/* Top Badges Row */}
                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {look.isNewUpload && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-deep)] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FDFBF7] shadow-md ring-1 ring-[#FDFBF7]/30">
                              <Sparkles className="h-3 w-3" />
                              Just Added
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#231B17]/75 px-2.5 py-1 text-[11px] font-medium text-[#FDFBF7] backdrop-blur-md">
                            <span
                              aria-hidden="true"
                              className="h-2.5 w-2.5 rounded-full border border-[#FDFBF7]/50"
                              style={{ backgroundColor: look.polishHex }}
                            />
                            {look.shape}
                          </span>
                        </div>

                        <span className="shrink-0 rounded-full bg-[#FDFBF7]/92 px-2.5 py-1 text-[11px] font-semibold text-[#231B17] shadow-sm backdrop-blur-md">
                          By {look.artistName}
                        </span>
                      </div>

                      {/* Bottom Editorial Metadata */}
                      <div className="absolute inset-x-4 bottom-4">
                        <h3 className="font-editorial text-2xl font-medium text-[#FDFBF7] leading-[1.12] tracking-tight">
                          {look.title}
                        </h3>

                        <p className="mt-1.5 text-xs font-medium tabular-nums text-[#F8F4EE]/95">
                          Tier {look.artTier} &middot; ${look.estPriceMin}–$
                          {look.estPriceMax} &middot; ~{look.estMinutes}m
                        </p>

                        <div className="mt-3 flex items-center justify-between border-t border-[#FDFBF7]/20 pt-2.5 text-xs font-medium text-[#F8F4EE]">
                          <span>Inspect Look Recipe</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </button>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Interactive "Book This Look" Editorial Detail Modal */}
      <AnimatePresence>
        {activeLook && (
          <motion.div
            key="look-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setActiveLook(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="look-modal-title"
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#231B17]/65 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          >
            <motion.div
              key="look-detail-sheet"
              initial={{ opacity: 0, y: 36, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[28px] border border-[#231B17]/15 bg-[#FDFBF7] shadow-2xl sm:rounded-[28px] md:grid md:grid-cols-12"
            >
              {/* Floating Close Button (≥44px thumb target) */}
              <button
                type="button"
                onClick={() => setActiveLook(null)}
                aria-label="Close look recipe modal"
                className="absolute right-3.5 top-3.5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#FDFBF7]/92 text-[#231B17] shadow-md backdrop-blur-md transition-colors hover:bg-[#231B17] hover:text-[#FDFBF7]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Left Column: Crisp Editorial Look Photo */}
              <div className="relative h-64 shrink-0 overflow-hidden bg-[#F1EAE0] sm:h-80 md:col-span-5 md:h-auto">
                <img
                  src={activeLook.image}
                  alt={activeLook.title}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231B17]/65 via-transparent to-transparent"
                />

                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  {activeLook.isNewUpload && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-deep)] px-3 py-1 text-xs font-semibold text-[#FDFBF7] shadow">
                      <Sparkles className="h-3.5 w-3.5" />
                      Just Added
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#231B17]/80 px-3 py-1 text-xs font-medium text-[#FDFBF7] backdrop-blur-md">
                    {activeLook.vibe}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#FDFBF7]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#231B17]/80 px-3 py-1.5 font-medium backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="h-3 w-3 rounded-full border border-[#FDFBF7]/60"
                      style={{ backgroundColor: activeLook.polishHex }}
                    />
                    {activeFinishMeta?.en ?? activeLook.finish}
                  </span>
                  <span className="rounded-full bg-[#231B17]/80 px-3 py-1.5 font-semibold tabular-nums backdrop-blur-md">
                    ${activeLook.estPriceMin}–${activeLook.estPriceMax}
                  </span>
                </div>
              </div>

              {/* Right Column: Complete Look Recipe & Action CTAs */}
              <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 sm:p-8 md:col-span-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                    Studio Look Recipe
                  </p>
                  <h3
                    id="look-modal-title"
                    className="mt-1.5 pr-10 font-editorial text-3xl font-medium text-[#231B17] sm:text-4xl leading-tight"
                  >
                    {activeLook.title}
                  </h3>

                  {/* Recipe Breakdown Grid */}
                  <dl className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-[#231B17]/8 bg-[#F8F4EE] p-3.5">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
                        Base Service
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#231B17]">
                        {activeLook.baseServiceName}
                      </dd>
                    </div>

                    <div className="rounded-2xl border border-[#231B17]/8 bg-[#F8F4EE] p-3.5">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
                        Shape &amp; Length
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#231B17]">
                        {activeLook.shape} &middot; {activeLook.length}
                      </dd>
                    </div>

                    <div className="rounded-2xl border border-[#231B17]/8 bg-[#F8F4EE] p-3.5">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
                        Art Tier
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#231B17]">
                        {activeTierMeta?.shortName ??
                          `Tier ${activeLook.artTier}`}
                      </dd>
                    </div>

                    <div className="rounded-2xl border border-[#231B17]/8 bg-[#F8F4EE] p-3.5">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
                        Est. Price &amp; Time
                      </dt>
                      <dd className="mt-1 flex items-center gap-2 text-sm font-semibold tabular-nums text-[#231B17]">
                        <span>
                          ${activeLook.estPriceMin}–${activeLook.estPriceMax}
                        </span>
                        <span className="text-[#6F6057]">&middot;</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#564840]">
                          <Clock className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                          ~{activeLook.estMinutes} mins
                        </span>
                      </dd>
                    </div>
                  </dl>

                  {/* Artist Credit Card */}
                  <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#231B17]/10 bg-[#F1EAE0]/70 p-3.5">
                    {activeArtist ? (
                      <img
                        src={activeArtist.portrait}
                        alt={activeArtist.name}
                        className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-[#FDFBF7]"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#231B17] text-sm font-semibold text-[#FDFBF7]">
                        {activeLook.artistName.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-deep)]">
                        Created By
                      </p>
                      <p className="text-sm font-semibold text-[#231B17]">
                        {activeLook.artistName}
                        {activeArtist && (
                          <span className="font-normal text-[#564840]">
                            {' '}
                            &middot; {activeArtist.role}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Stylist Notes */}
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
                      Stylist Notes
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#564840]">
                      {activeLook.notes}
                    </p>
                  </div>
                </div>

                {/* Prominent Dual CTAs */}
                <div className="mt-6 flex flex-col gap-2.5 border-t border-[#231B17]/10 pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleBookLook(activeLook)}
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231B17] px-5 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                  >
                    <Calendar className="h-4 w-4" />
                    Book This Look
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenInConcierge(activeLook)}
                    className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#231B17]/20 bg-[#FDFBF7] px-5 py-3 text-sm font-semibold text-[#231B17] transition-colors hover:border-[#231B17]/40 hover:bg-[#F1EAE0]"
                  >
                    <FileText className="h-4 w-4 text-[var(--accent-deep)]" />
                    Open in Bilingual Nail Brief
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default LookbookGallery;
