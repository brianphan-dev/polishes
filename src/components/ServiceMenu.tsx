import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Flower2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  NAIL_ART_TIERS,
  SERVICES,
  type ServiceItem,
} from '../data/salonData';
import {
  loadServiceIntoConcierge,
  openBookingModal,
} from '../lib/store';

type MenuTabId = ServiceItem['category'];

interface MenuTab {
  id: MenuTabId;
  label: string;
  shortLabel: string;
  tagline: string;
}

const MENU_TABS: MenuTab[] = [
  {
    id: 'manicures',
    label: 'Manicures',
    shortLabel: 'Manicures',
    tagline: 'HEMA-free soft gels, structured BIAB strength & waterless Russian precision.',
  },
  {
    id: 'enhancements',
    label: 'Extensions & Gel',
    shortLabel: 'Extensions & Gel',
    tagline: 'Featherlight Aprés Gel-X, hygienic pour-over dip & MMA-free sculpted sets.',
  },
  {
    id: 'pedicures',
    label: 'Spa Pedicures',
    shortLabel: 'Spa Pedicures',
    tagline: 'Single-use tub liners, steeped botanical infusions & basalt hot-stone calm.',
  },
  {
    id: 'nail-art',
    label: 'Nail Art Tiers',
    shortLabel: 'Nail Art Tiers',
    tagline: 'Visual, upfront artistry tiers—never guess what your inspiration photo costs.',
  },
  {
    id: 'addons',
    label: 'Add-Ons & Removals',
    shortLabel: 'Add-Ons & Removals',
    tagline: 'Honest removal rates, custom shaping & restorative paraffin upgrades.',
  },
];

const VISUAL_ART_TIERS = NAIL_ART_TIERS.filter((tier) => tier.tier > 0);

export function ServiceMenu() {
  const [activeTab, setActiveTab] = useState<MenuTabId>('manicures');

  const currentTabMeta =
    MENU_TABS.find((tab) => tab.id === activeTab) ?? MENU_TABS[0];

  const tabServices = SERVICES.filter((service) => service.category === activeTab);

  return (
    <section
      id="menu"
      aria-labelledby="service-menu-heading"
      className="relative py-20 md:py-28 scroll-mt-20 bg-[#F8F4EE]"
    >
      {/* Subtle architectural top divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#231B17]/15 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-deep)]">
              <span
                aria-hidden="true"
                className="inline-block h-px w-6 bg-[var(--accent-solid)]"
              />
              Interactive Studio Menu · Zero PDFs
            </p>
            <h2
              id="service-menu-heading"
              className="mt-3 font-editorial text-4xl font-medium tracking-tight text-[#231B17] sm:text-5xl md:text-[54px] leading-[1.05]"
            >
              Curated Nail Care &amp; Botanical Rituals
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#564840]">
            Every service includes autoclave-sterilized stainless tools, single-use
            files, and unhurried artist time—priced transparently from the first
            tap to checkout.
          </p>
        </div>

        {/* Interactive Tab Rail */}
        <div className="mt-10 md:mt-12">
          <div
            role="tablist"
            aria-label="Service menu categories"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#231B17]/10 bg-[#F1EAE0] p-1.5 sm:flex-wrap sm:overflow-visible"
          >
            {MENU_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 sm:px-5 ${
                    isActive
                      ? 'text-[#FDFBF7]'
                      : 'text-[#564840] hover:text-[#231B17]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceMenuActiveTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#231B17] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Subtitle */}
          <div className="mt-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[#564840]">{currentTabMeta.tagline}</p>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#6F6057]">
              {activeTab === 'nail-art'
                ? '4 Visual Artistry Tiers'
                : `${tabServices.length} Studio Offerings`}
            </p>
          </div>
        </div>

        {/* Animated Tab Panel Content */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id={`panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Special Editorial Feature Banner for Spa Pedicures */}
              {activeTab === 'pedicures' && (
                <div className="mb-6 overflow-hidden rounded-3xl border border-[#231B17]/10 bg-[#FDFBF7] shadow-[0_12px_36px_-20px_rgba(35,27,23,0.18)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="relative aspect-[16/10] overflow-hidden lg:col-span-5 lg:aspect-auto">
                      <img
                        src="/images/spa-pedicure.jpg"
                        alt="Polishes Nail and Spa calm botanical pedicure suite with eucalyptus infusion and warm towels"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231B17]/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#231B17]/10"
                      />
                      <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#231B17]/85 px-3 py-1.5 text-xs font-medium text-[#FDFBF7] backdrop-blur-md">
                        <Flower2 className="h-3.5 w-3.5 text-[#E5DBC9]" />
                        Botanical Pedicure Sanctuary
                      </span>
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                          Unhurried Sanctuary Seating
                        </p>
                        <h3 className="mt-2 font-editorial text-3xl font-medium text-[#231B17] sm:text-[34px] leading-tight">
                          Fresh Liners, Steeped Eucalyptus &amp; Synchronized Comfort
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#564840]">
                          Settle into serene pedicure suites crafted for deep calm.
                          Every basin is fitted with a brand-new single-use protective
                          liner before you sit, infused with fresh eucalyptus and
                          ginger botanicals, and aligned for effortless side-by-side
                          visits.
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div className="rounded-2xl bg-[#F8F4EE] p-3.5 border border-[#231B17]/8">
                            <ShieldCheck className="h-4 w-4 text-[var(--accent-deep)]" />
                            <p className="mt-2 text-xs font-semibold text-[#231B17]">
                              Fresh Single-Use Liners
                            </p>
                            <p className="mt-0.5 text-xs text-[#564840]">
                              Replaced &amp; sanitized between every guest.
                            </p>
                          </div>
                          <div className="rounded-2xl bg-[#F8F4EE] p-3.5 border border-[#231B17]/8">
                            <Flower2 className="h-4 w-4 text-[var(--accent-deep)]" />
                            <p className="mt-2 text-xs font-semibold text-[#231B17]">
                              Eucalyptus &amp; Ginger
                            </p>
                            <p className="mt-0.5 text-xs text-[#564840]">
                              Steeped herbal infusions &amp; warm basalt stones.
                            </p>
                          </div>
                          <div className="rounded-2xl bg-[#F8F4EE] p-3.5 border border-[#231B17]/8">
                            <Users className="h-4 w-4 text-[var(--accent-deep)]" />
                            <p className="mt-2 text-xs font-semibold text-[#231B17]">
                              Multi-Chair Seating
                            </p>
                            <p className="mt-0.5 text-xs text-[#564840]">
                              Synchronized side-by-side rows for pairs &amp; bridal mornings.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            openBookingModal({ serviceId: 'botanical-pedi' })
                          }
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#231B17] px-5 py-2.5 text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                        >
                          <Calendar className="h-4 w-4" />
                          Book Botanical Herbal Detox
                        </button>
                        <span className="text-xs font-medium text-[#6F6057]">
                          Add LED-cured Gel Polish to any pedicure for +$15
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Nail Art Tiers Editorial Photo Cards */}
              {activeTab === 'nail-art' ? (
                <div>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {VISUAL_ART_TIERS.map((tier) => (
                      <article
                        key={tier.tier}
                        className="group flex flex-col overflow-hidden rounded-3xl border border-[#231B17]/10 bg-[#FDFBF7] transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(35,27,23,0.28)]"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#F1EAE0]">
                          <img
                            src={tier.previewImage}
                            alt={`${tier.name} nail art example`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231B17]/75 via-[#231B17]/15 to-transparent"
                          />

                          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#FDFBF7]/95 px-3 py-1 text-xs font-semibold tracking-wide text-[#231B17] shadow-sm backdrop-blur-sm">
                            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                            Tier {tier.tier}
                          </div>

                          <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                            <h3 className="font-editorial text-2xl sm:text-[28px] font-medium text-[#FDFBF7] leading-tight">
                              {tier.name}
                            </h3>
                            <span className="shrink-0 rounded-full bg-[#231B17]/85 px-3 py-1 text-sm font-semibold tabular-nums text-[#FDFBF7] backdrop-blur-sm">
                              +${tier.priceFull}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                          <div>
                            {/* Pricing & Time Breakdown Strip */}
                            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#231B17]/8 bg-[#F8F4EE] p-3.5">
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
                                  Full 10-Nail Set
                                </p>
                                <p className="mt-0.5 text-base font-semibold tabular-nums text-[#231B17]">
                                  +${tier.priceFull}{' '}
                                  <span className="text-xs font-normal text-[#564840]">
                                    · +{tier.durationFull} min
                                  </span>
                                </p>
                              </div>
                              <div className="border-l border-[#231B17]/10 pl-3">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6F6057]">
                                  Accent (1–2 Nails)
                                </p>
                                <p className="mt-0.5 text-base font-semibold tabular-nums text-[#231B17]">
                                  +${tier.priceAccent}{' '}
                                  <span className="text-xs font-normal text-[#564840]">
                                    · +{tier.durationAccent} min
                                  </span>
                                </p>
                              </div>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-[#564840]">
                              <span className="font-semibold text-[#231B17]">
                                Includes examples like:{' '}
                              </span>
                              {tier.examples}.
                            </p>
                          </div>

                          <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#231B17]/8">
                            <button
                              type="button"
                              onClick={() =>
                                loadServiceIntoConcierge(`art-tier-${tier.tier}`)
                              }
                              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#231B17]/15 bg-[#FDFBF7] px-4 py-2 text-sm font-medium text-[#231B17] transition-colors hover:border-[#231B17]/35 hover:bg-[#F1EAE0]"
                            >
                              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                              Estimate
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openBookingModal({
                                  serviceId: 'biab-mani',
                                  artTier: tier.tier,
                                })
                              }
                              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#231B17] px-4 py-2 text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                            >
                              <Calendar className="h-3.5 w-3.5" />
                              Book Tier {tier.tier}
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  <p className="mt-4 text-center text-xs text-[#6F6057]">
                    Art tiers layer seamlessly onto any Manicure, Structured BIAB,
                    Aprés Gel-X, Dip, or Sculpted Acrylic base service.
                  </p>
                </div>
              ) : (
                /* Crisp Editorial Service Ledger */
                <div className="overflow-hidden rounded-3xl border border-[#231B17]/10 bg-[#FDFBF7] divide-y divide-[#231B17]/10 shadow-[0_14px_40px_-24px_rgba(35,27,23,0.16)]">
                  {tabServices.map((service) => (
                    <article
                      key={service.id}
                      className="group relative p-5 sm:p-7 transition-colors duration-200 hover:bg-[#F8F4EE]/65"
                    >
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
                        {/* Left Editorial Copy */}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="font-editorial text-2xl sm:text-[28px] font-medium text-[#231B17] leading-snug">
                              {service.name}
                            </h3>
                            {service.badge && (
                              <span className="inline-flex items-center rounded-full accent-soft-bg border border-[var(--accent-solid)]/25 px-3 py-0.5 text-xs font-semibold text-[var(--accent-deep)]">
                                {service.badge}
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-sm leading-snug text-[#231B17]">
                            <span className="font-semibold">Best for:</span>{' '}
                            <span className="font-medium text-[#3D302A]">
                              {service.bestFor}
                            </span>
                          </p>

                          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#564840]">
                            {service.description}
                          </p>
                        </div>

                        {/* Right Price, Duration & Action Pair */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:flex-col md:items-end md:justify-start md:shrink-0">
                          <div className="flex items-baseline gap-3 md:flex-col md:items-end md:gap-1">
                            <span className="font-editorial text-3xl font-semibold tabular-nums text-[#231B17] leading-none">
                              {service.priceLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6F6057]">
                              <Clock className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                              {service.durationMin} min
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => loadServiceIntoConcierge(service.id)}
                              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#231B17]/15 bg-[#FDFBF7] px-4 py-2 text-xs sm:text-sm font-medium text-[#231B17] transition-colors hover:border-[#231B17]/35 hover:bg-[#F1EAE0]"
                            >
                              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-deep)]" />
                              Estimate
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openBookingModal({ serviceId: service.id })
                              }
                              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#231B17] px-5 py-2 text-xs sm:text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                            >
                              Book
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Zero-Surprise Pricing Promise Strip */}
        <div className="mt-10 rounded-3xl border border-[var(--accent-solid)]/25 bg-[#F1EAE0] p-6 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5 lg:max-w-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#231B17] text-[#FDFBF7]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-deep)]">
                  The Polishes Standard
                </p>
                <h3 className="mt-0.5 font-editorial text-2xl font-medium text-[#231B17]">
                  Zero-Surprise Pricing Promise
                </h3>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3 lg:pl-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]" />
                <div>
                  <p className="text-sm font-semibold text-[#231B17]">
                    Complimentary In-House Removal
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#564840]">
                    Gentle gel soak-off is free with every returning Polishes gel
                    manicure.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]" />
                <div>
                  <p className="text-sm font-semibold text-[#231B17]">
                    Flat $15 Foreign Removal
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#564840]">
                    Patient removal of prior gel, dip, or acrylic from another
                    salon—one clear rate.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-deep)]" />
                <div>
                  <p className="text-sm font-semibold text-[#231B17]">
                    Upfront Artist Confirmation
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#564840]">
                    Your artist confirms shape, length, and exact art quote
                    before starting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceMenu;
