import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { SALON_INFO, SWATCH_THEMES, type SwatchThemeId } from '../data/salonData';
import {
  openBookingModal,
  setOwnerDrawerOpen,
  setSwatchTheme,
  usePolishesStore,
} from '../lib/store';

const NAV_LINKS = [
  { label: 'Clean Standard', href: '#clean-standard' },
  { label: 'Menu', href: '#menu' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Nail Studio', href: '#studio-concierge' },
  { label: 'Artists', href: '#artists' },
  { label: 'Events', href: '#events' },
  { label: 'Visit', href: '#visit' },
] as const;

function formatBannerExpiry(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!isoMatch) return trimmed;
  const year = Number(isoMatch[1]);
  const month = Number(isoMatch[2]) - 1;
  const day = Number(isoMatch[3]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return trimmed;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TopBarAndHeader() {
  const { holidayBanner, swatch, draftUploads } = usePolishesStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [swatchMenuOpen, setSwatchMenuOpen] = useState(false);
  const swatchDropdownRef = useRef<HTMLDivElement>(null);

  const activeTheme =
    SWATCH_THEMES.find((theme) => theme.id === swatch) ?? SWATCH_THEMES[0];
  const formattedExpiry = formatBannerExpiry(holidayBanner.expiresAt);
  const hasDrafts = draftUploads.length > 0;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        swatchDropdownRef.current &&
        !swatchDropdownRef.current.contains(event.target as Node)
      ) {
        setSwatchMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSwatchMenuOpen(false);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleSelectSwatch = (id: SwatchThemeId) => {
    setSwatchTheme(id);
    setSwatchMenuOpen(false);
  };

  return (
    <div id="top" className="sticky top-0 z-40 w-full">
      {/* Live Announcement / Holiday Banner */}
      <AnimatePresence initial={false}>
        {holidayBanner.enabled && holidayBanner.enText.trim().length > 0 && (
          <motion.div
            key="holiday-banner"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="region"
            aria-label="Studio announcement"
            className="bg-[#231B17] text-[#FDFBF7] border-b border-[#FDFBF7]/10"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center text-xs sm:text-[13px] leading-snug">
                <span className="inline-flex items-center gap-2 font-normal text-[#FDFBF7]/95">
                  <span
                    className="inline-block h-2 w-2 shrink-0 rounded-full ring-2 ring-[#FDFBF7]/30 transition-colors duration-300"
                    style={{ backgroundColor: 'var(--accent-swatch)' }}
                    aria-hidden="true"
                  />
                  <span>{holidayBanner.enText}</span>
                </span>

                {formattedExpiry && (
                  <span className="inline-flex items-center rounded-full border border-[#FDFBF7]/20 bg-[#FDFBF7]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase text-[#F8F4EE]">
                    Expires {formattedExpiry}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="inline-flex items-center gap-1 font-medium text-[#F8F4EE] underline decoration-[#FDFBF7]/45 underline-offset-4 transition-opacity hover:opacity-80 cursor-pointer"
                >
                  <span>Book now</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sticky Translucent Oat-Milk Header */}
      <header className="bg-[#F8F4EE]/90 backdrop-blur-md border-b border-[#231B17]/10">
        <div className="mx-auto flex h-[68px] sm:h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Serif Wordmark + Mono Sub-label */}
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex flex-col justify-center min-h-[44px] py-1 focus-visible:rounded-md"
            aria-label="Polishes Nail & Spa — Back to top"
          >
            <span className="font-editorial text-[24px] sm:text-[27px] font-medium leading-none tracking-[0.18em] text-[#231B17] transition-colors group-hover:text-[var(--accent-deep)]">
              POLISHES
            </span>
            <span className="mt-1 font-mono text-[9px] sm:text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#564840]">
              GREENLEIGH · MIDDLE RIVER
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-2 text-[13.5px] font-medium tracking-[0.01em] text-[#231B17]/85 transition-colors hover:text-[#231B17] after:absolute after:inset-x-0 after:bottom-1 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[var(--accent-deep)] after:transition-transform after:duration-250 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Compact Polish Swatch Dot Dropdown */}
            <div ref={swatchDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setSwatchMenuOpen((prev) => !prev)}
                aria-expanded={swatchMenuOpen}
                aria-haspopup="listbox"
                aria-label={`Studio shade: ${activeTheme.name}. Change color theme`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#231B17]/12 bg-[#FDFBF7]/90 px-3 text-xs font-medium text-[#231B17] transition-colors hover:border-[#231B17]/25 hover:bg-[#FDFBF7] cursor-pointer"
              >
                <span
                  className="relative h-4 w-4 rounded-full border border-[#231B17]/20 shadow-inner transition-colors duration-300"
                  style={{
                    backgroundColor: activeTheme.hex,
                    backgroundImage:
                      'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 52%)',
                  }}
                  aria-hidden="true"
                />
                <span className="hidden xl:inline text-[12px] text-[#564840]">
                  {activeTheme.name.split(' ')[0]}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#564840] transition-transform duration-200 ${
                    swatchMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {swatchMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    role="listbox"
                    aria-label="Studio polish shades"
                    className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#231B17]/12 bg-[#FDFBF7] p-2 shadow-[0_18px_40px_rgba(35,27,23,0.14)]"
                  >
                    <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#564840]">
                      Studio Shade Theme
                    </div>
                    <div className="mt-1 space-y-0.5">
                      {SWATCH_THEMES.map((theme) => {
                        const isSelected = theme.id === swatch;
                        return (
                          <button
                            key={theme.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => handleSelectSwatch(theme.id)}
                            className={`flex w-full min-h-[44px] items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#F1EAE0] text-[#231B17]'
                                : 'text-[#231B17] hover:bg-[#F8F4EE]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className="h-5 w-5 shrink-0 rounded-full border border-[#231B17]/15 shadow-sm"
                                style={{
                                  backgroundColor: theme.hex,
                                  backgroundImage:
                                    'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 52%)',
                                }}
                                aria-hidden="true"
                              />
                              <span className="flex flex-col">
                                <span className="text-[13px] font-medium leading-tight">
                                  {theme.name}
                                </span>
                                <span className="text-[11px] text-[#564840]">
                                  {theme.subtitle}
                                </span>
                              </span>
                            </span>
                            {isSelected && (
                              <Check
                                className="h-4 w-4 shrink-0 text-[var(--accent-deep)]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Subtle Owner Demo Trigger */}
            <button
              type="button"
              onClick={() => setOwnerDrawerOpen(true)}
              className="relative hidden sm:inline-flex h-11 items-center gap-2 rounded-full border border-[#231B17]/14 bg-[#FDFBF7]/80 px-3.5 text-[12.5px] font-medium text-[#231B17] transition-colors hover:border-[#231B17]/28 hover:bg-[#F1EAE0] cursor-pointer"
            >
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-[#564840]"
                aria-hidden="true"
              />
              <span>Owner Demo</span>
              {hasDrafts && (
                <span
                  aria-label={`${draftUploads.length} pending lookbook draft${draftUploads.length === 1 ? '' : 's'}`}
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B45309] px-1.5 font-mono text-[10px] font-semibold text-[#FDFBF7]"
                >
                  {draftUploads.length}
                </span>
              )}
            </button>

            {/* Primary High-Contrast Book Now CTA */}
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="hidden sm:inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--accent-deep)] px-5 text-[13px] font-semibold tracking-[0.02em] text-[#FDFBF7] shadow-sm transition-colors duration-250 hover:bg-[#231B17] cursor-pointer"
            >
              <span>Book Now</span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#231B17]/14 bg-[#FDFBF7]/90 text-[#231B17] transition-colors hover:bg-[#F1EAE0] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
              {hasDrafts && !mobileMenuOpen && (
                <span
                  className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B45309] px-1 font-mono text-[9px] font-semibold text-[#FDFBF7]"
                  aria-hidden="true"
                >
                  {draftUploads.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[#231B17]/35 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />

            <motion.div
              id="mobile-navigation-drawer"
              key="mobile-panel"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 z-50 flex w-[min(90vw,380px)] flex-col bg-[#F8F4EE] border-l border-[#231B17]/12 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#231B17]/10 px-5 py-4">
                <div>
                  <div className="font-editorial text-2xl font-medium tracking-[0.18em] text-[#231B17]">
                    POLISHES
                  </div>
                  <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#564840]">
                    Greenleigh · Middle River
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#231B17]/12 bg-[#FDFBF7] text-[#231B17] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4">
                <nav aria-label="Mobile sections" className="divide-y divide-[#231B17]/8">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-[52px] items-center justify-between py-2.5 text-[16px] font-medium text-[#231B17] transition-colors hover:text-[var(--accent-deep)]"
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#564840]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </nav>

                {/* Mobile Shade Switcher */}
                <div className="mt-6 rounded-2xl border border-[#231B17]/10 bg-[#FDFBF7] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#564840]">
                      Try a Studio Shade
                    </span>
                    <span className="text-xs font-medium text-[#231B17]">
                      {activeTheme.name}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    {SWATCH_THEMES.map((theme) => {
                      const isActive = theme.id === swatch;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => setSwatchTheme(theme.id)}
                          aria-label={`Switch theme to ${theme.name}`}
                          aria-pressed={isActive}
                          className={`flex h-12 w-12 items-center justify-center rounded-full border transition-transform cursor-pointer ${
                            isActive
                              ? 'border-[#231B17] bg-[#F1EAE0] scale-105'
                              : 'border-transparent hover:bg-[#F8F4EE]'
                          }`}
                        >
                          <span
                            className="h-7 w-7 rounded-full border border-[#231B17]/18 shadow-sm"
                            style={{
                              backgroundColor: theme.hex,
                              backgroundImage:
                                'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0) 50%)',
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Owner Demo Button in Mobile Drawer */}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setOwnerDrawerOpen(true);
                  }}
                  className="mt-4 flex min-h-[50px] w-full items-center justify-between rounded-2xl border border-[#231B17]/14 bg-[#FDFBF7] px-4 py-3 text-left text-sm font-medium text-[#231B17] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <SlidersHorizontal
                      className="h-4 w-4 text-[var(--accent-deep)]"
                      aria-hidden="true"
                    />
                    <span>Owner Demo Console</span>
                  </span>
                  {hasDrafts ? (
                    <span className="inline-flex items-center rounded-full bg-[#B45309] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FDFBF7]">
                      {draftUploads.length} draft{draftUploads.length === 1 ? '' : 's'}
                    </span>
                  ) : (
                    <Sparkles
                      className="h-4 w-4 text-[#564840]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>

              {/* Mobile Drawer Footer CTAs */}
              <div className="border-t border-[#231B17]/10 bg-[#FDFBF7] p-5 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openBookingModal();
                  }}
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-deep)] px-6 text-sm font-semibold text-[#FDFBF7] shadow-sm transition-colors hover:bg-[#231B17] cursor-pointer"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center justify-between gap-2 pt-1 text-xs text-[#564840]">
                  <a
                    href={SALON_INFO.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#231B17]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[var(--accent-deep)]" aria-hidden="true" />
                    <span>{SALON_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SALON_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#231B17]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent-deep)]" aria-hidden="true" />
                    <span>Suite 105 · Map</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
