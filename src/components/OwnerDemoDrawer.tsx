import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  CalendarClock,
  Camera,
  Check,
  CheckCircle2,
  Megaphone,
  Send,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ARTISTS, NAIL_ART_TIERS, type LookbookItem } from '../data/salonData';
import {
  approveDraftUpload,
  rejectDraftUpload,
  setOwnerDrawerOpen,
  submitParentDraftUpload,
  updateHolidayBanner,
  usePolishesStore,
} from '../lib/store';

type OwnerTab = 'upload' | 'holiday';

interface DemoPhotoPreset {
  id: string;
  label: string;
  src: string;
  fallbackSrc: string;
  defaultTitle: string;
  serviceKey: ServicePillKey;
  shape: ShapePill;
  artTier: 1 | 2 | 3 | 4;
  artistId: string;
  polishHex: string;
  finish: LookbookItem['finish'];
}

type ServicePillKey = 'gel-x' | 'biab' | 'son-gel' | 've-3d';
type ShapePill = 'Almond' | 'Square' | 'Coffin' | 'Squoval';

const DEMO_PHOTO_PRESETS: DemoPhotoPreset[] = [
  {
    id: 'preset-matcha',
    label: 'Matcha Swirls',
    src: '/images/look-matcha-swirls.jpg',
    fallbackSrc: '/images/look-cat-eye-velvet.jpg',
    defaultTitle: 'Matcha Cream Organic Swirls',
    serviceKey: 'biab',
    shape: 'Almond',
    artTier: 2,
    artistId: 'hannah',
    polishHex: '#8FA38A',
    finish: 'glossy',
  },
  {
    id: 'preset-glazed',
    label: 'Glazed Oat',
    src: '/images/look-glazed-almond.jpg',
    fallbackSrc: '/images/look-micro-french.jpg',
    defaultTitle: 'Sunlit Glazed Oat Almond',
    serviceKey: 'gel-x',
    shape: 'Almond',
    artTier: 1,
    artistId: 'mai',
    polishHex: '#EFE6DC',
    finish: 'chrome',
  },
  {
    id: 'preset-botanical',
    label: 'Botanical 3D',
    src: '/images/look-botanical-3d.jpg',
    fallbackSrc: '/images/look-bridal-pearl.jpg',
    defaultTitle: 'Sculpted 3D Botanical Dewdrop',
    serviceKey: 've-3d',
    shape: 'Almond',
    artTier: 3,
    artistId: 'chloe',
    polishHex: '#EAE2D7',
    finish: 'glossy',
  },
];

const SERVICE_PILLS: Array<{
  key: ServicePillKey;
  label: string;
  sub: string;
  baseServiceId: string;
  baseServiceName: string;
  basePrice: number;
  baseMinutes: number;
  vibe: LookbookItem['vibe'];
}> = [
  {
    key: 'gel-x',
    label: 'Gel-X',
    sub: 'Nối móng úp',
    baseServiceId: 'gel-x',
    baseServiceName: 'Aprés Gel-X Full Set',
    basePrice: 65,
    baseMinutes: 65,
    vibe: 'Chrome & Cat-Eye',
  },
  {
    key: 'biab',
    label: 'BIAB',
    sub: 'Builder Gel',
    baseServiceId: 'biab-mani',
    baseServiceName: 'Structured BIAB / Builder Gel',
    basePrice: 55,
    baseMinutes: 60,
    vibe: 'Minimalist',
  },
  {
    key: 'son-gel',
    label: 'Sơn Gel',
    sub: 'Gel Manicure',
    baseServiceId: 'gel-mani',
    baseServiceName: 'Signature Gel Manicure',
    basePrice: 40,
    baseMinutes: 40,
    vibe: 'French',
  },
  {
    key: 've-3d',
    label: 'Vẽ 3D',
    sub: 'Hoa & Nổi 3D',
    baseServiceId: 'biab-mani',
    baseServiceName: 'Structured BIAB + 3D Art',
    basePrice: 55,
    baseMinutes: 60,
    vibe: 'Floral & 3D',
  },
];

const SHAPE_PILLS: ShapePill[] = ['Almond', 'Square', 'Coffin', 'Squoval'];
const ART_TIER_PILLS: Array<1 | 2 | 3 | 4> = [1, 2, 3, 4];

const HOLIDAY_PRESETS = [
  {
    id: 'winter',
    label: 'Winter Promo',
    enText:
      'Winter Glow at Greenleigh — Complimentary Gel Removal with your first BIAB or Gel-X set',
    viText:
      'Ưu đãi Mùa Đông tại Greenleigh — Miễn phí tháo gel cho khách mới làm BIAB hoặc Gel-X',
    expiresAt: '2026-12-31',
  },
  {
    id: 'tet',
    label: 'Closed for Tết / Lunar New Year',
    enText:
      'Chúc Mừng Năm Mới — Closed Feb 17–18 for Lunar New Year. Normal Greenleigh hours resume Feb 19!',
    viText:
      'Chúc Mừng Năm Mới — Tiệm nghỉ Tết Nguyên Đán ngày 17–18/02. Mở cửa lại bình thường ngày 19/02!',
    expiresAt: '2027-02-19',
  },
  {
    id: 'mothers-day',
    label: "Mother's Day Gift Cards",
    enText:
      "Mother's Day at Polishes — Receive a complimentary $15 bonus voucher with every $100 Gift Card",
    viText:
      'Quà Ngày Của Mẹ — Tặng ngay phiếu $15 khi mua thẻ quà tặng từ $100 tại Polishes',
    expiresAt: '2027-05-11',
  },
  {
    id: 'christmas',
    label: 'Closed Christmas Day',
    enText:
      'Happy Holidays — Closed December 25 to celebrate with family. Open Dec 26 at 10:30 AM',
    viText:
      'Giáng Sinh An Lành — Tiệm nghỉ lễ ngày 25/12. Mở cửa lại ngày 26/12 lúc 10:30 sáng',
    expiresAt: '2026-12-26',
  },
] as const;

export default function OwnerDemoDrawer() {
  const { ownerDrawerOpen, draftUploads, holidayBanner } = usePolishesStore();
  const [activeTab, setActiveTab] = useState<OwnerTab>('upload');

  // Step 1–3 Photo Uploader State
  const [selectedImage, setSelectedImage] = useState<string>(DEMO_PHOTO_PRESETS[1].src);
  const [resolvedPresets, setResolvedPresets] = useState<Record<string, string>>({});
  const [title, setTitle] = useState<string>(DEMO_PHOTO_PRESETS[1].defaultTitle);
  const [serviceKey, setServiceKey] = useState<ServicePillKey>('gel-x');
  const [shape, setShape] = useState<ShapePill>('Almond');
  const [artTier, setArtTier] = useState<1 | 2 | 3 | 4>(1);
  const [artistId, setArtistId] = useState<string>('chloe');
  const [selectedPolishHex, setSelectedPolishHex] = useState<string>('#EFE6DC');
  const [selectedFinish, setSelectedFinish] = useState<LookbookItem['finish']>('chrome');
  const [justSubmittedMsg, setJustSubmittedMsg] = useState<string | null>(null);
  const [lastPublishedTitle, setLastPublishedTitle] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const queueRef = useRef<HTMLDivElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0 });
  }, [activeTab, ownerDrawerOpen]);

  useEffect(() => {
    if (!ownerDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOwnerDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ownerDrawerOpen]);

  function getPresetSrc(preset: DemoPhotoPreset): string {
    return resolvedPresets[preset.id] ?? preset.src;
  }

  function handlePresetImgError(preset: DemoPhotoPreset) {
    setResolvedPresets((prev) => {
      if (prev[preset.id] === preset.fallbackSrc) return prev;
      return { ...prev, [preset.id]: preset.fallbackSrc };
    });
    if (selectedImage === preset.src) {
      setSelectedImage(preset.fallbackSrc);
    }
  }

  function handlePickPreset(preset: DemoPhotoPreset) {
    const src = getPresetSrc(preset);
    setSelectedImage(src);
    setTitle(preset.defaultTitle);
    setServiceKey(preset.serviceKey);
    setShape(preset.shape);
    setArtTier(preset.artTier);
    setArtistId(preset.artistId);
    setSelectedPolishHex(preset.polishHex);
    setSelectedFinish(preset.finish);
    setJustSubmittedMsg(null);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedImage(reader.result);
        const cleanName = file.name
          .replace(/\.[^/.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .trim();
        if (cleanName && cleanName.length <= 42) {
          setTitle(
            cleanName.replace(/\b\w/g, (ch) => ch.toUpperCase())
          );
        } else {
          setTitle('Fresh Studio Nail Set');
        }
        setJustSubmittedMsg(null);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleSubmitDraft(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const serviceObj =
      SERVICE_PILLS.find((s) => s.key === serviceKey) ?? SERVICE_PILLS[0];
    const artistObj = ARTISTS.find((a) => a.id === artistId) ?? ARTISTS[0];
    const tierObj =
      NAIL_ART_TIERS.find((t) => t.tier === artTier) ?? NAIL_ART_TIERS[1];

    const shapeFee = shape === 'Almond' || shape === 'Coffin' ? 5 : 0;
    const estPriceMin = serviceObj.basePrice + tierObj.priceFull + shapeFee;
    const estPriceMax = estPriceMin + 8;
    const estMinutes = serviceObj.baseMinutes + tierObj.durationFull;

    const cleanTitle =
      title.trim() || `${serviceObj.label} ${shape} · Tier ${artTier}`;

    const newItem: LookbookItem = {
      id: `owner-upload-${Date.now()}`,
      title: cleanTitle,
      image: selectedImage,
      vibe: serviceObj.vibe,
      shape,
      length: 'Medium',
      baseServiceId: serviceObj.baseServiceId,
      baseServiceName: serviceObj.baseServiceName,
      artTier,
      estPriceMin,
      estPriceMax,
      estMinutes,
      artistId: artistObj.id,
      artistName: artistObj.name,
      finish: selectedFinish,
      polishHex: selectedPolishHex,
      notes: `Uploaded fresh from the salon floor by ${artistObj.name} (${serviceObj.label}, ${shape}, Tier ${artTier}).`,
      isNewUpload: true,
    };

    submitParentDraftUpload(newItem);
    setJustSubmittedMsg(
      `Đã gửi "${cleanTitle}" vào hàng chờ duyệt! Nhấn Duyệt & Đăng bên dưới.`
    );
    setTimeout(() => {
      queueRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  }

  function handleApprove(draft: LookbookItem) {
    approveDraftUpload(draft.id);
    setLastPublishedTitle(draft.title);
    setJustSubmittedMsg(null);
  }

  function jumpToLiveLookbook() {
    setOwnerDrawerOpen(false);
    setTimeout(() => {
      document
        .getElementById('lookbook')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
  }

  function jumpToLiveTopBar() {
    setOwnerDrawerOpen(false);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 180);
  }

  return (
    <>
      {/* Floating Sleek Pill Button (Desktop only; mobile uses Header & Footer links so nothing covers cards) */}
      <button
        type="button"
        onClick={() => setOwnerDrawerOpen(true)}
        aria-label="Open Owner Demo · Chủ Tiệm drawer"
        className="fixed bottom-6 right-6 z-40 hidden min-h-[48px] items-center gap-2.5 rounded-full border border-[#D8B98A]/50 bg-[#231B17] px-5 py-2.5 text-sm font-semibold text-[#FDFBF7] shadow-[0_14px_34px_rgba(35,27,23,0.34)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#332721] md:inline-flex"
      >
        <SlidersHorizontal className="h-4 w-4 text-[#E8C899]" />
        <span>Owner Demo · Chủ Tiệm</span>
        {draftUploads.length > 0 && (
          <span className="relative flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[#1F6E43] px-1.5 text-xs font-bold text-[#FDFBF7]">
            <span
              aria-hidden="true"
              className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3BB273] opacity-60"
            />
            <span className="relative">{draftUploads.length}</span>
          </span>
        )}
      </button>

      {/* Slide-Over Pitch Drawer */}
      <AnimatePresence>
        {ownerDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#231B17]/60 backdrop-blur-sm"
            onClick={() => setOwnerDrawerOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="owner-drawer-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-[540px] flex-col bg-[#FDFBF7] shadow-2xl"
            >
              {/* Top Pitch Explanation Header */}
              <div className="bg-[#231B17] px-5 py-5 text-[#FDFBF7] sm:px-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B98A]/40 bg-[#FDFBF7]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5E6CE]">
                      <Sparkles className="h-3.5 w-3.5 text-[#D8B98A]" />
                      Owner Studio · Chủ Tiệm
                    </span>
                    <h2
                      id="owner-drawer-title"
                      className="font-editorial mt-2.5 text-2xl font-semibold leading-tight text-[#FDFBF7] sm:text-3xl"
                    >
                      Interactive Demo for Your Family
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#E5DBC9]">
                      Interactive Demo for Your Family — Zero Code, 100% Vietnamese-Friendly Operations
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOwnerDrawerOpen(false)}
                    aria-label="Close Owner Demo drawer"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FDFBF7]/20 bg-[#FDFBF7]/10 text-[#FDFBF7] transition-colors hover:bg-[#FDFBF7]/20"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Big 2-Tab Navigation */}
                <div className="mt-5 grid grid-cols-2 gap-2" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'upload'}
                    onClick={() => setActiveTab('upload')}
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                      activeTab === 'upload'
                        ? 'bg-[#FDFBF7] text-[#231B17] shadow-sm'
                        : 'bg-[#FDFBF7]/10 text-[#E5DBC9] hover:bg-[#FDFBF7]/15'
                    }`}
                  >
                    <Camera className="h-4 w-4 shrink-0" />
                    <span>Đăng Ảnh Nail</span>
                    {draftUploads.length > 0 && (
                      <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1F6E43] px-1.5 text-[11px] font-bold text-[#FDFBF7]">
                        {draftUploads.length}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'holiday'}
                    onClick={() => setActiveTab('holiday')}
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                      activeTab === 'holiday'
                        ? 'bg-[#FDFBF7] text-[#231B17] shadow-sm'
                        : 'bg-[#FDFBF7]/10 text-[#E5DBC9] hover:bg-[#FDFBF7]/15'
                    }`}
                  >
                    <Megaphone className="h-4 w-4 shrink-0" />
                    <span>Thông Báo Ngày Lễ</span>
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full ${
                        holidayBanner.enabled ? 'bg-[#3BB273]' : 'bg-[#73635A]'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Scrollable Body */}
              <div ref={scrollBodyRef} className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                {activeTab === 'upload' ? (
                  <div className="space-y-6">
                    {/* Friendly Bilingual Orientation */}
                    <div className="rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE] p-4 text-xs leading-relaxed text-[#564840]">
                      <p className="font-semibold text-[#231B17]">
                        3 Chạm Đăng Ảnh Lên Web · 3-Tap Mobile Photo Upload
                      </p>
                      <p className="mt-1">
                        Thợ hoặc ba mẹ chụp xong chỉ cần chọn ảnh, bấm dịch vụ &amp; gửi lên nháp.
                        Người quản lý duyệt 1 chạm là bộ nail lên thẳng trang chủ!
                      </p>
                    </div>

                    <form onSubmit={handleSubmitDraft} className="space-y-5">
                      {/* STEP 1: Pick Photo (Real File Input + 3 One-Tap Demo Photos) */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-deep)]">
                            Bước 1 · Chọn Ảnh (Pick Photo)
                          </span>
                          <span className="text-[11px] text-[#6F6057]">
                            Ảnh thật hoặc ảnh mẫu
                          </span>
                        </div>

                        {/* Real File Upload Box + Live Preview */}
                        <div className="flex items-center gap-3.5 rounded-2xl border border-dashed border-[#231B17]/25 bg-[#F8F4EE] p-3.5">
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#231B17]/15 bg-[#F1EAE0]">
                            <img
                              src={selectedImage}
                              alt="Selected nail set preview"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="sr-only"
                              id="owner-nail-photo-input"
                            />
                            <label
                              htmlFor="owner-nail-photo-input"
                              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#231B17]/20 bg-[#FDFBF7] px-3.5 py-2 text-xs font-semibold text-[#231B17] shadow-xs transition-colors hover:border-[var(--accent-solid)] hover:bg-[var(--accent-soft)]"
                            >
                              <Upload className="h-4 w-4 text-[var(--accent-deep)]" />
                              <span>Chọn Ảnh Từ Máy / Điện Thoại</span>
                            </label>
                            <p className="mt-1.5 text-[11px] text-[#6F6057]">
                              Upload any real photo from your phone or tap a 2-second demo below.
                            </p>
                          </div>
                        </div>

                        {/* 3 One-Tap Ready-Made Demo Photos */}
                        <div>
                          <p className="mb-2 text-[11px] font-semibold text-[#564840]">
                            Hoặc chọn nhanh 1 chạm để thử ngay (1-Tap Demo Photos):
                          </p>
                          <div className="grid grid-cols-3 gap-2">
                            {DEMO_PHOTO_PRESETS.map((preset) => {
                              const resolvedSrc = getPresetSrc(preset);
                              const isSelected = selectedImage === resolvedSrc;
                              return (
                                <button
                                  key={preset.id}
                                  type="button"
                                  onClick={() => handlePickPreset(preset)}
                                  className={`group relative overflow-hidden rounded-xl border-2 text-left transition-all ${
                                    isSelected
                                      ? 'border-[#231B17] ring-2 ring-[var(--accent-solid)]/35'
                                      : 'border-[#231B17]/10 hover:border-[var(--accent-solid)]'
                                  }`}
                                >
                                  <div className="relative h-20 w-full bg-[#F1EAE0]">
                                    <img
                                      src={resolvedSrc}
                                      alt={preset.label}
                                      onError={() => handlePresetImgError(preset)}
                                      className="h-full w-full object-cover"
                                    />
                                    {isSelected && (
                                      <span className="absolute right-1.5 top-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#231B17] text-[#FDFBF7]">
                                        <Check className="h-3 w-3" />
                                      </span>
                                    )}
                                  </div>
                                  <span className="block truncate bg-[#FDFBF7] px-2 py-1.5 text-[11px] font-semibold text-[#231B17]">
                                    {preset.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* STEP 2: Chọn Dịch Vụ & Kiểu */}
                      <div className="space-y-4 border-t border-[#231B17]/10 pt-5">
                        <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-deep)]">
                          Bước 2 · Chọn Dịch Vụ &amp; Kiểu
                        </span>

                        {/* Smart Pre-filled Title Input */}
                        <label className="block">
                          <span className="mb-1.5 block text-xs font-semibold text-[#564840]">
                            Tên mẫu nail (Title)
                          </span>
                          <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="VD: Glazed Oat Almond..."
                            className="min-h-[46px] w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] px-3.5 text-sm font-medium text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                          />
                        </label>

                        {/* Service Pills */}
                        <div>
                          <span className="mb-1.5 block text-xs font-semibold text-[#564840]">
                            Dịch vụ (Service)
                          </span>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {SERVICE_PILLS.map((pill) => {
                              const active = serviceKey === pill.key;
                              return (
                                <button
                                  key={pill.key}
                                  type="button"
                                  onClick={() => setServiceKey(pill.key)}
                                  className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border px-2 py-1.5 text-center transition-all ${
                                    active
                                      ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                      : 'border-[#231B17]/15 bg-[#F8F4EE] text-[#231B17] hover:border-[var(--accent-solid)]'
                                  }`}
                                >
                                  <span className="text-xs font-bold">{pill.label}</span>
                                  <span
                                    className={`text-[10px] ${
                                      active ? 'text-[#E5DBC9]' : 'text-[#6F6057]'
                                    }`}
                                  >
                                    {pill.sub}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Shape Pills */}
                        <div>
                          <span className="mb-1.5 block text-xs font-semibold text-[#564840]">
                            Dáng móng (Shape)
                          </span>
                          <div className="grid grid-cols-4 gap-2">
                            {SHAPE_PILLS.map((s) => {
                              const active = shape === s;
                              return (
                                <button
                                  key={s}
                                  type="button"
                                  onClick={() => setShape(s)}
                                  className={`min-h-[44px] rounded-xl border px-2 text-xs font-semibold transition-all ${
                                    active
                                      ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                      : 'border-[#231B17]/15 bg-[#F8F4EE] text-[#231B17] hover:border-[var(--accent-solid)]'
                                  }`}
                                >
                                  {s}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Art Tier Pills (Cấp 1–4) */}
                        <div>
                          <span className="mb-1.5 block text-xs font-semibold text-[#564840]">
                            Mức độ vẽ (Art Tier)
                          </span>
                          <div className="grid grid-cols-4 gap-2">
                            {ART_TIER_PILLS.map((tier) => {
                              const active = artTier === tier;
                              const tierData = NAIL_ART_TIERS.find((t) => t.tier === tier);
                              return (
                                <button
                                  key={tier}
                                  type="button"
                                  onClick={() => setArtTier(tier)}
                                  className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border px-2 py-1 text-center transition-all ${
                                    active
                                      ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                      : 'border-[#231B17]/15 bg-[#F8F4EE] text-[#231B17] hover:border-[var(--accent-solid)]'
                                  }`}
                                >
                                  <span className="text-xs font-bold">Cấp {tier}</span>
                                  <span
                                    className={`text-[10px] ${
                                      active ? 'text-[#E5DBC9]' : 'text-[#6F6057]'
                                    }`}
                                  >
                                    +${tierData?.priceFull ?? 0}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Artist Pills */}
                        <div>
                          <span className="mb-1.5 block text-xs font-semibold text-[#564840]">
                            Thợ thực hiện (Artist)
                          </span>
                          <div className="grid grid-cols-4 gap-2">
                            {ARTISTS.map((artist) => {
                              const active = artistId === artist.id;
                              return (
                                <button
                                  key={artist.id}
                                  type="button"
                                  onClick={() => setArtistId(artist.id)}
                                  className={`min-h-[44px] rounded-xl border px-2 text-xs font-semibold transition-all ${
                                    active
                                      ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                      : 'border-[#231B17]/15 bg-[#F8F4EE] text-[#231B17] hover:border-[var(--accent-solid)]'
                                  }`}
                                >
                                  {artist.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* STEP 3: Submit Draft CTA */}
                      <button
                        type="submit"
                        className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#231B17] px-5 py-3 text-sm font-semibold text-[#FDFBF7] shadow-md transition-colors hover:bg-[var(--accent-deep)]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Gửi Ảnh Lên Nháp · Submit Draft</span>
                      </button>

                      {justSubmittedMsg && (
                        <div className="flex items-center gap-2 rounded-xl border border-[var(--accent-solid)]/30 bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs font-semibold text-[#231B17]">
                          <Sparkles className="h-4 w-4 shrink-0 text-[var(--accent-deep)]" />
                          <span>{justSubmittedMsg}</span>
                        </div>
                      )}
                    </form>

                    {/* FAMILY CURATOR APPROVAL QUEUE */}
                    <div
                      ref={queueRef}
                      className="rounded-[24px] border border-[#231B17]/12 bg-[#F8F4EE] p-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-deep)]">
                            Family Curator Gate · Hàng Chờ Duyệt
                          </p>
                          <p className="mt-0.5 text-xs text-[#564840]">
                            Approve in 1 tap to publish live to Lookbook &amp; Artist cards.
                          </p>
                        </div>
                        <span className="rounded-full bg-[#231B17] px-3 py-1 text-xs font-bold text-[#FDFBF7]">
                          {draftUploads.length} Pending
                        </span>
                      </div>

                      {/* Live Published Banner with 1-Tap Jump */}
                      {lastPublishedTitle && (
                        <div className="mt-4 rounded-2xl border border-[#1F6E43]/30 bg-[#E5F2EA] p-4">
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1F6E43]" />
                            <div className="flex-1">
                              <p className="text-xs font-bold text-[#175534]">
                                Đã đăng trực tiếp! · Live in Lookbook Now
                              </p>
                              <p className="mt-0.5 text-xs text-[#231B17]">
                                &ldquo;{lastPublishedTitle}&rdquo; is now visible on the main
                                page Lookbook and its artist&apos;s card.
                              </p>
                              <button
                                type="button"
                                onClick={jumpToLiveLookbook}
                                className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#1F6E43] px-4 py-2 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#175534]"
                              >
                                <span>View Live in Lookbook</span>
                                <ArrowUpRight className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {draftUploads.length === 0 ? (
                        <p className="mt-4 rounded-xl border border-dashed border-[#231B17]/15 bg-[#FDFBF7] px-4 py-4 text-center text-xs text-[#6F6057]">
                          Chưa có ảnh chờ duyệt · Tap{' '}
                          <strong className="text-[#231B17]">Gửi Ảnh Lên Nháp</strong> above
                          to test the live 1-tap approval queue!
                        </p>
                      ) : (
                        <div className="mt-4 space-y-3">
                          {draftUploads.map((draft) => (
                            <div
                              key={draft.id}
                              className="overflow-hidden rounded-2xl border border-[#231B17]/12 bg-[#FDFBF7] p-3.5 shadow-sm"
                            >
                              <div className="flex gap-3.5">
                                <img
                                  src={draft.image}
                                  alt={draft.title}
                                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-start justify-between gap-2">
                                    <h4 className="truncate text-sm font-bold text-[#231B17]">
                                      {draft.title}
                                    </h4>
                                    <span className="shrink-0 rounded-full accent-soft-bg px-2 py-0.5 font-mono text-[11px] font-semibold text-[#231B17]">
                                      ${draft.estPriceMin}–${draft.estPriceMax}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-xs text-[#564840]">
                                    {draft.baseServiceName} · {draft.shape} · Cấp {draft.artTier}
                                  </p>
                                  <p className="mt-1 text-xs font-semibold text-[var(--accent-deep)]">
                                    Thợ / Artist: {draft.artistName}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-3.5 flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleApprove(draft)}
                                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1F6E43] px-3.5 py-2 text-xs font-bold text-[#FDFBF7] transition-colors hover:bg-[#175534]"
                                >
                                  <Check className="h-4 w-4" />
                                  <span>Duyệt &amp; Đăng (1-Tap Approve)</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => rejectDraftUpload(draft.id)}
                                  aria-label={`Dismiss ${draft.title}`}
                                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-[#231B17]/20 bg-[#F8F4EE] px-3.5 py-2 text-xs font-semibold text-[#564840] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-800"
                                >
                                  <Trash2 className="h-4 w-4" />
                                  <span>Bỏ</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* TAB 2: Thông Báo Ngày Lễ (Auto-Expiring Holiday Banner) */
                  <div className="space-y-5">
                    <div className="rounded-2xl border border-[#231B17]/10 bg-[#F8F4EE] p-4 text-xs leading-relaxed text-[#564840]">
                      <p className="font-semibold text-[#231B17]">
                        Thông Báo Đầu Trang Tự Động Ẩn · Real-Time Top Banner
                      </p>
                      <p className="mt-1">
                        Thay đổi lịch nghỉ Tết, Giáng Sinh hoặc ưu đãi ngay lập tức — thanh thông
                        báo trên cùng website tự động cập nhật và tự ẩn sau ngày hết hạn.
                      </p>
                    </div>

                    {/* Toggle Switch: Bật / Tắt Thông Báo */}
                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#231B17]/12 bg-[#FDFBF7] p-4 shadow-xs">
                      <div>
                        <p className="text-sm font-bold text-[#231B17]">
                          Bật / Tắt Thông Báo
                        </p>
                        <p className="text-xs text-[#564840]">
                          {holidayBanner.enabled
                            ? 'Đang hiển thị trực tiếp trên đầu website (Live)'
                            : 'Đang tạm ẩn khỏi trang chủ (Hidden)'}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={holidayBanner.enabled}
                        aria-label="Toggle Holiday Banner"
                        onClick={() =>
                          updateHolidayBanner({ enabled: !holidayBanner.enabled })
                        }
                        className={`relative inline-flex h-10 w-[72px] shrink-0 items-center rounded-full p-1 transition-colors ${
                          holidayBanner.enabled ? 'bg-[#1F6E43]' : 'bg-[#C9BFB3]'
                        }`}
                      >
                        <span
                          className={`inline-block h-8 w-8 rounded-full bg-[#FDFBF7] shadow-md transition-transform ${
                            holidayBanner.enabled ? 'translate-x-8' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Live Preview Pill */}
                    <div className="rounded-2xl border border-[#231B17]/12 bg-[#231B17] p-4 text-[#FDFBF7]">
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#D8B98A]">
                        <span>Live Top-Bar Preview</span>
                        <span>
                          {holidayBanner.enabled ? '● LIVE' : '○ PAUSED'}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-medium leading-relaxed text-[#FDFBF7]">
                        {holidayBanner.enText || '(Empty English banner)'}
                      </p>
                      {holidayBanner.viText && (
                        <p className="mt-1.5 border-t border-[#FDFBF7]/15 pt-1.5 text-[11px] leading-relaxed text-[#E5DBC9]">
                          VI: {holidayBanner.viText}
                        </p>
                      )}
                    </div>

                    {/* Preset Holiday Quick-Chips */}
                    <div>
                      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-deep)]">
                        Mẫu Thông Báo Nhanh (1-Tap Presets)
                      </span>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {HOLIDAY_PRESETS.map((preset) => {
                          const isCurrent =
                            holidayBanner.enText === preset.enText && holidayBanner.enabled;
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() =>
                                updateHolidayBanner({
                                  enabled: true,
                                  enText: preset.enText,
                                  viText: preset.viText,
                                  expiresAt: preset.expiresAt,
                                })
                              }
                              className={`flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                                isCurrent
                                  ? 'border-[#231B17] bg-[#231B17] text-[#FDFBF7]'
                                  : 'border-[#231B17]/15 bg-[#F8F4EE] text-[#231B17] hover:border-[var(--accent-solid)] hover:bg-[var(--accent-soft)]'
                              }`}
                            >
                              <span>{preset.label}</span>
                              {isCurrent && <Check className="h-4 w-4 shrink-0 text-[#E8C899]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Editable English + Vietnamese Announcement Text */}
                    <div className="space-y-3.5">
                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold text-[#564840]">
                          Nội dung Tiếng Anh (English Live Banner)
                        </span>
                        <textarea
                          rows={2}
                          value={holidayBanner.enText}
                          onChange={(e) =>
                            updateHolidayBanner({ enText: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] p-3 text-sm text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-xs font-semibold text-[#564840]">
                          Nội dung Tiếng Việt (Vietnamese Reference / Bilingual Note)
                        </span>
                        <textarea
                          rows={2}
                          value={holidayBanner.viText}
                          onChange={(e) =>
                            updateHolidayBanner({ viText: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] p-3 text-sm text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                        />
                      </label>

                      {/* Auto-Expire Date */}
                      <label className="block">
                        <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#564840]">
                          <CalendarClock className="h-4 w-4 text-[var(--accent-deep)]" />
                          Ngày tự động ẩn (Auto-Expire Date)
                        </span>
                        <input
                          type="date"
                          value={holidayBanner.expiresAt}
                          onChange={(e) =>
                            updateHolidayBanner({ expiresAt: e.target.value })
                          }
                          className="min-h-[48px] w-full rounded-xl border border-[#231B17]/15 bg-[#F8F4EE] px-3.5 text-sm font-medium text-[#231B17] focus:border-[var(--accent-solid)] focus:outline-none"
                        />
                        <span className="mt-1.5 block text-[11px] text-[#6F6057]">
                          Website tự động ẩn thông báo sau ngày{' '}
                          <strong className="text-[#231B17]">
                            {holidayBanner.expiresAt || '—'}
                          </strong>{' '}
                          để không bao giờ hiển thị khuyến mãi cũ.
                        </span>
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={jumpToLiveTopBar}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#231B17] px-5 py-3 text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[var(--accent-deep)]"
                    >
                      <span>Xem Thanh Thông Báo Trực Tiếp · View Live Top Bar</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
