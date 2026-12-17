import { Calendar, MapPin, Phone, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { openBookingModal } from '../lib/store';

export default function StickyMobileBar() {
  return (
    <nav
      aria-label="Quick studio actions"
      className="fixed inset-x-0 bottom-0 z-30 md:hidden border-t border-[#231B17]/12 bg-[#FDFBF7]/95 backdrop-blur-lg shadow-[0_-10px_28px_rgba(35,27,23,0.1)] pt-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1fr_1.45fr] items-center gap-1.5">
        <a
          href={SALON_INFO.phoneHref}
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[#231B17] transition-colors active:bg-[#F1EAE0]"
        >
          <Phone
            className="h-[18px] w-[18px] text-[var(--accent-deep)]"
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium leading-none">Call</span>
        </a>

        <a
          href={SALON_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[#231B17] transition-colors active:bg-[#F1EAE0]"
        >
          <MapPin
            className="h-[18px] w-[18px] text-[var(--accent-deep)]"
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium leading-none">
            Directions
          </span>
        </a>

        <a
          href="#studio-concierge"
          className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-1.5 text-[#231B17] transition-colors active:bg-[#F1EAE0]"
        >
          <Sparkles
            className="h-[18px] w-[18px] text-[var(--accent-deep)]"
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium leading-none">
            Nail Brief
          </span>
        </a>

        <button
          type="button"
          onClick={() => openBookingModal()}
          className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-[var(--accent-deep)] px-3.5 text-[13px] font-semibold tracking-[0.01em] text-[#FDFBF7] shadow-sm transition-colors active:bg-[#231B17] cursor-pointer"
        >
          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Now</span>
        </button>
      </div>
    </nav>
  );
}
