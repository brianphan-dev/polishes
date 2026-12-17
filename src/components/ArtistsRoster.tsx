import { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Calendar, Globe, Sparkles, Star } from 'lucide-react';
import { ARTISTS, type Artist, type LookbookItem } from '../data/salonData';
import {
  loadLookIntoConcierge,
  openBookingModal,
  usePolishesStore,
} from '../lib/store';

const SPECIALTY_TO_SERVICE: Record<string, string> = {
  'MMA-Free Acrylic': 'sculpted-acrylic',
  'Micro-French': 'biab-mani',
  'Bridal Sets': 'russian-mani',
  'Natural Rehab': 'biab-mani',
  'BIAB / Builder Gel': 'biab-mani',
  'Russian Dry Mani': 'russian-mani',
  'Glazed Chrome': 'gel-x',
  'Nail Health': 'biab-mani',
  'Aprés Gel-X': 'gel-x',
  'Velvet Cat-Eye': 'gel-x',
  '3D & Hand-Painted Art': 'biab-mani',
  'Aura & Swirls': 'gel-x',
  'Herbal Spa Pedicures': 'botanical-pedi',
  'Hot Stone Reflexology': 'hot-stone-pedi',
  'Pour-Over Dip': 'dip-powder',
  'Sensitive Care': 'classic-pedi',
};

const ARTIST_FALLBACK_RITUAL: Record<
  string,
  { title: string; image: string; serviceId: string; label: string }
> = {
  hannah: {
    title: 'Botanical Herbal Pedicure Ritual',
    image: '/images/spa-pedicure.jpg',
    serviceId: 'botanical-pedi',
    label: 'Spa Ritual',
  },
};

function handleLookImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = '/images/look-cat-eye-velvet.jpg';
}

interface ArtistCardProps {
  artist: Artist;
  looks: LookbookItem[];
  index: number;
}

function ArtistCard({ artist, looks, index }: ArtistCardProps) {
  const visibleLooks = looks.slice(0, 3);
  const supplementalRitual =
    visibleLooks.length < 2 ? ARTIST_FALLBACK_RITUAL[artist.id] : undefined;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-[28px] border border-[#231B17]/10 bg-[#FDFBF7] shadow-[0_12px_36px_rgba(35,27,23,0.05)] transition-shadow duration-300 hover:shadow-[0_20px_48px_rgba(35,27,23,0.09)]"
    >
      {/* Editorial 3:4 Portrait */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F1EAE0]">
        <img
          src={artist.portrait}
          alt={`${artist.name}, ${artist.role} at Polishes Nail & Spa`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#231B17]/70 via-[#231B17]/20 to-transparent"
        />

        {/* Featured Tier Pill */}
        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#231B17]/10 bg-[#FDFBF7]/95 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#231B17] shadow-sm backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: 'var(--accent-solid)' }}
          />
          {artist.featuredTier}
        </div>

        {/* Bottom Portrait Meta */}
        <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2 text-xs font-medium text-[#FDFBF7]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#231B17]/70 px-3 py-1 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-current text-[#E8C899]" />
            {artist.experience}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#231B17]/70 px-2.5 py-1 text-[11px] backdrop-blur-sm">
            <Globe className="h-3 w-3 text-[#E8C899]" />
            {artist.languages}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-editorial text-3xl font-semibold leading-none tracking-tight text-[#231B17]">
              {artist.name}
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-[var(--accent-deep)]">
              {artist.role}
            </p>
          </div>
        </div>

        {/* Warm Personality Vibe Tag */}
        <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#231B17]/10 bg-[#F1EAE0] px-3 py-1 text-xs font-medium text-[#564840]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
          <span>{artist.vibe}</span>
        </div>

        {/* Bio */}
        <p className="mt-3.5 text-sm leading-relaxed text-[#564840]">
          {artist.bio}
        </p>

        {/* Clickable Specialty Tags */}
        <div className="mt-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
            Specialties · Tap to Book
          </p>
          <div className="flex flex-wrap gap-1.5">
            {artist.specialties.map((specialty) => {
              const serviceId = SPECIALTY_TO_SERVICE[specialty] ?? 'biab-mani';
              return (
                <button
                  key={specialty}
                  type="button"
                  onClick={() =>
                    openBookingModal({
                      artistId: artist.id,
                      serviceId,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#231B17]/12 bg-[#F8F4EE] px-3 py-1.5 text-xs font-medium text-[#231B17] transition-colors hover:border-[var(--accent-solid)] hover:bg-[var(--accent-soft)] sm:min-h-[36px]"
                >
                  {specialty}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mini Horizontal Strip of Artist's Live Lookbook Sets */}
        <div className="mt-5 border-t border-[#231B17]/10 pt-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
              Recent Sets by {artist.name}
            </span>
            <span className="text-[11px] font-medium text-[var(--accent-deep)]">
              Tap to try
            </span>
          </div>

          <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {visibleLooks.map((look) => (
              <button
                key={look.id}
                type="button"
                onClick={() => loadLookIntoConcierge(look)}
                aria-label={`Load ${look.title} by ${artist.name} into Nail Studio Concierge`}
                className="group/thumb relative flex w-[124px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#231B17]/12 bg-[#F8F4EE] text-left transition-all hover:border-[var(--accent-solid)] focus-visible:ring-2 focus-visible:ring-[var(--accent-solid)]"
              >
                <div className="relative h-20 w-full overflow-hidden bg-[#F1EAE0]">
                  <img
                    src={look.image}
                    alt={look.title}
                    loading="lazy"
                    onError={handleLookImgError}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                  />
                  {look.isNewUpload && (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-[#1F6E43] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#FDFBF7] shadow-sm">
                      New
                    </span>
                  )}
                  <span className="absolute bottom-1 right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#231B17]/80 text-[#FDFBF7] opacity-90 transition-transform group-hover/thumb:scale-105">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <span className="block w-full truncate px-2.5 py-2 text-[11px] font-medium text-[#231B17]" title={look.title}>
                  {look.title}
                </span>
              </button>
            ))}

            {supplementalRitual && (
              <button
                type="button"
                onClick={() =>
                  openBookingModal({
                    artistId: artist.id,
                    serviceId: supplementalRitual.serviceId,
                  })
                }
                aria-label={`Book ${supplementalRitual.title} with ${artist.name}`}
                className="group/thumb relative flex w-[124px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#231B17]/12 bg-[#F8F4EE] text-left transition-all hover:border-[var(--accent-solid)]"
              >
                <div className="relative h-20 w-full overflow-hidden bg-[#F1EAE0]">
                  <img
                    src={supplementalRitual.image}
                    alt={supplementalRitual.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                  />
                  <span className="absolute left-1.5 top-1.5 rounded-full bg-[#231B17]/80 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#FDFBF7]">
                    {supplementalRitual.label}
                  </span>
                </div>
                <span className="block w-full truncate px-2.5 py-2 text-[11px] font-medium text-[#231B17]" title={supplementalRitual.title}>
                  {supplementalRitual.title}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Direct Book CTA */}
        <div className="mt-5 pt-1">
          <button
            type="button"
            onClick={() => openBookingModal({ artistId: artist.id })}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#231B17] px-5 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors duration-200 hover:bg-[var(--accent-deep)]"
          >
            <Calendar className="h-4 w-4" />
            <span>Book with {artist.name}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ArtistsRoster() {
  const { lookbook } = usePolishesStore();

  const looksByArtist = useMemo(() => {
    const map: Record<string, LookbookItem[]> = {};
    for (const artist of ARTISTS) {
      map[artist.id] = [];
    }
    for (const look of lookbook) {
      if (map[look.artistId]) {
        map[look.artistId].push(look);
      }
    }
    return map;
  }, [lookbook]);

  return (
    <section
      id="artists"
      aria-labelledby="artists-heading"
      className="relative scroll-mt-24 border-t border-[#231B17]/8 bg-[#F8F4EE] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-deep)]">
              Studio Artisans · Greenleigh at Crossroads
            </p>
            <h2
              id="artists-heading"
              className="font-editorial mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#231B17] sm:text-5xl"
            >
              Meet the Hands Behind Every Set
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#564840]">
              Great nails start with unhurried chemistry between guest and artist.
              Explore each specialist&apos;s craft, preview their latest studio sets,
              and book directly with the hand that fits your style.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl border border-[#231B17]/10 bg-[#FDFBF7] px-4 py-3 text-xs text-[#564840] shadow-sm lg:self-auto">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: 'var(--accent-solid)' }}
            />
            <span>
              <strong className="font-semibold text-[#231B17]">Live Lookbook Sync:</strong>{' '}
              Tap any mini thumbnail to load that artist&apos;s set straight into the Studio Concierge.
            </span>
          </div>
        </div>

        {/* 4 Warm Editorial Portrait Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ARTISTS.map((artist, idx) => (
            <ArtistCard
              key={artist.id}
              artist={artist}
              looks={looksByArtist[artist.id] ?? []}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
