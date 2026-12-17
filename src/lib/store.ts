import { useSyncExternalStore } from 'react';
import {
  INITIAL_LOOKBOOK,
  type LookbookItem,
  type SwatchThemeId,
} from '../data/salonData';

export interface HolidayBannerState {
  enabled: boolean;
  enText: string;
  viText: string;
  expiresAt: string;
}

export interface BookingPrefill {
  isOpen: boolean;
  serviceId: string;
  artistId: string;
  artTier: 0 | 1 | 2 | 3 | 4;
  removalId: string;
  lookTitle?: string;
  estPrice?: string;
  estDuration?: number;
}

export interface ConciergePrefill {
  baseServiceId: string;
  shape: 'Round' | 'Squoval' | 'Square' | 'Oval' | 'Almond' | 'Coffin' | 'Stiletto';
  length: 'Short' | 'Medium' | 'Long' | 'XL';
  artTier: 0 | 1 | 2 | 3 | 4;
  finish: 'glossy' | 'matte' | 'jelly' | 'cateye' | 'chrome';
  polishHex: string;
  lookTitle?: string;
  version: number;
}

export interface PolishesStoreState {
  swatch: SwatchThemeId;
  holidayBanner: HolidayBannerState;
  lookbook: LookbookItem[];
  draftUploads: LookbookItem[];
  booking: BookingPrefill;
  conciergePrefill: ConciergePrefill;
  ownerDrawerOpen: boolean;
  giftCardOpen: boolean;
}

const initialState: PolishesStoreState = {
  swatch: 'champagne',
  holidayBanner: {
    enabled: true,
    enText: 'Winter Glow at Greenleigh — Complimentary Gel Removal with your first BIAB or Gel-X set',
    viText: 'Ưu đãi Mùa Đông tại Greenleigh — Miễn phí tháo gel cho khách mới làm BIAB hoặc Gel-X',
    expiresAt: '2026-12-31',
  },
  lookbook: INITIAL_LOOKBOOK,
  draftUploads: [],
  booking: {
    isOpen: false,
    serviceId: 'biab-mani',
    artistId: 'any',
    artTier: 1,
    removalId: 'none',
  },
  conciergePrefill: {
    baseServiceId: 'gel-x',
    shape: 'Almond',
    length: 'Medium',
    artTier: 1,
    finish: 'chrome',
    polishHex: '#EFE6DC',
    version: 0,
  },
  ownerDrawerOpen: false,
  giftCardOpen: false,
};

let state: PolishesStoreState = initialState;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

export function getStoreState(): PolishesStoreState {
  return state;
}

export function subscribeStore(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePolishesStore(): PolishesStoreState {
  return useSyncExternalStore(subscribeStore, getStoreState, () => initialState);
}

export function setSwatchTheme(swatch: SwatchThemeId) {
  state = { ...state, swatch };
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-swatch', swatch);
  }
  emit();
}

export function updateHolidayBanner(patch: Partial<HolidayBannerState>) {
  state = {
    ...state,
    holidayBanner: { ...state.holidayBanner, ...patch },
  };
  emit();
}

export function openBookingModal(prefill?: Partial<Omit<BookingPrefill, 'isOpen'>>) {
  state = {
    ...state,
    booking: {
      ...state.booking,
      ...prefill,
      isOpen: true,
    },
  };
  emit();
}

export function closeBookingModal() {
  state = {
    ...state,
    booking: { ...state.booking, isOpen: false },
  };
  emit();
}

export function loadLookIntoConcierge(look: LookbookItem) {
  state = {
    ...state,
    conciergePrefill: {
      baseServiceId: look.baseServiceId,
      shape: look.shape,
      length: look.length,
      artTier: look.artTier,
      finish: look.finish,
      polishHex: look.polishHex,
      lookTitle: look.title,
      version: state.conciergePrefill.version + 1,
    },
  };
  emit();
  if (typeof document !== 'undefined') {
    document.getElementById('studio-concierge')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function loadServiceIntoConcierge(serviceId: string) {
  state = {
    ...state,
    conciergePrefill: {
      ...state.conciergePrefill,
      baseServiceId: serviceId,
      lookTitle: undefined,
      version: state.conciergePrefill.version + 1,
    },
  };
  emit();
  if (typeof document !== 'undefined') {
    document.getElementById('studio-concierge')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function submitParentDraftUpload(item: LookbookItem) {
  state = {
    ...state,
    draftUploads: [item, ...state.draftUploads],
  };
  emit();
}

export function approveDraftUpload(id: string) {
  const target = state.draftUploads.find((d) => d.id === id);
  if (!target) return;
  const published: LookbookItem = { ...target, isNewUpload: true };
  state = {
    ...state,
    draftUploads: state.draftUploads.filter((d) => d.id !== id),
    lookbook: [published, ...state.lookbook],
  };
  emit();
}

export function rejectDraftUpload(id: string) {
  state = {
    ...state,
    draftUploads: state.draftUploads.filter((d) => d.id !== id),
  };
  emit();
}

export function setOwnerDrawerOpen(open: boolean) {
  state = { ...state, ownerDrawerOpen: open };
  emit();
}

export function setGiftCardOpen(open: boolean) {
  state = { ...state, giftCardOpen: open };
  emit();
}
