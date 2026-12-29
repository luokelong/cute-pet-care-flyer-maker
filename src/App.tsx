import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { PetCareFlyerCanvas, THEME_OPTIONS } from './components/PetCareFlyerCanvas';
import { PET_ILLUSTRATION_OPTIONS, PetPickerThumbnail } from './components/PetVectorArt';
import type {
  HostContext,
  HostTier,
  PaperSize,
  PetIllustrationId,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'cute-pet-care-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const MAX_EYEBROW = 32;
const MAX_ARCHED_TITLE = 26;
const MAX_HEADLINE = 64;
const MAX_DESCRIPTION = 240;
const MAX_SERVICE = 24;
const MAX_PHONE = 24;
const MAX_WEBSITE = 36;
const MAX_SOCIAL = 28;

type ServiceTuple = [string, string, string, string, string, string];

interface FlyerFormState extends Record<string, unknown> {
  petId: PetIllustrationId;
  eyebrow: string;
  archedTitle: string;
  headline: string;
  description: string;
  services: ServiceTuple;
  phone: string;
  website: string;
  social: string;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const DEFAULT_SERVICES: ServiceTuple = [
  'Hygiene & Cleaning',
  'Health Products',
  'Grooming Services',
  'Training Aids',
  'Pet Food & Treats',
  'Toys & Enrichment',
];

const DEFAULT_FORM_STATE: FlyerFormState = {
  petId: 'corgi',
  eyebrow: 'SUNNY PAWS CO.',
  archedTitle: 'HAPPY PAWS & CARE',
  headline: 'Premium Pet Care Products For Your Precious Ones!',
  description:
    'From gentle daily grooming and wholesome treats to playful enrichment toys, we carry thoughtfully crafted essentials to keep your furry family members happy, healthy, and thriving every day.',
  services: [...DEFAULT_SERVICES] as ServiceTuple,
  phone: '+1 (555) 234-5678',
  website: 'www.sunnypawscare.com',
  social: '@sunnypawscare',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_PET_IDS = new Set<PetIllustrationId>(
  PET_ILLUSTRATION_OPTIONS.map((option) => option.id)
);

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const petId: PetIllustrationId =
    typeof raw.petId === 'string' && VALID_PET_IDS.has(raw.petId as PetIllustrationId)
      ? (raw.petId as PetIllustrationId)
      : defaults.petId;

  const eyebrow =
    typeof raw.eyebrow === 'string'
      ? raw.eyebrow.slice(0, MAX_EYEBROW)
      : defaults.eyebrow;

  const archedTitle =
    typeof raw.archedTitle === 'string'
      ? raw.archedTitle.slice(0, MAX_ARCHED_TITLE)
      : defaults.archedTitle;

  const headline =
    typeof raw.headline === 'string'
      ? raw.headline.slice(0, MAX_HEADLINE)
      : defaults.headline;

  const description =
    typeof raw.description === 'string'
      ? raw.description.slice(0, MAX_DESCRIPTION)
      : defaults.description;

  const rawServices = Array.isArray(raw.services) ? raw.services : null;
  const services: ServiceTuple = [0, 1, 2, 3, 4, 5].map((index) => {
    const candidate = rawServices?.[index];
    return typeof candidate === 'string'
      ? candidate.slice(0, MAX_SERVICE)
      : defaults.services[index];
  }) as ServiceTuple;

  const phone =
    typeof raw.phone === 'string' ? raw.phone.slice(0, MAX_PHONE) : defaults.phone;

  const website =
    typeof raw.website === 'string'
      ? raw.website.slice(0, MAX_WEBSITE)
      : defaults.website;

  const social =
    typeof raw.social === 'string' ? raw.social.slice(0, MAX_SOCIAL) : defaults.social;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    petId,
    eyebrow,
    archedTitle,
    headline,
    description,
    services,
    phone,
    website,
    social,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    petId,
    eyebrow,
    archedTitle,
    headline,
    description,
    services,
    phone,
    website,
    social,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const updateServiceAt = useCallback(
    (index: number, value: string) => {
      setFormState((prev) => {
        if (prev.services[index] === value) {
          return prev;
        }
        const nextServices = [...prev.services] as ServiceTuple;
        nextServices[index] = value;
        return { ...prev, services: nextServices };
      });
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState({
      ...DEFAULT_FORM_STATE,
      services: [...DEFAULT_SERVICES] as ServiceTuple,
    });
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default pet artwork, shop copy, services, US Letter size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';
  const activeServiceCount = services.filter((item) => item.trim().length > 0).length;

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(archedTitle);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const inputClass =
    'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Flyer Header & Pet */}
      <section aria-labelledby="section-header-pet" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header-pet" className="text-xs font-semibold text-slate-900">
            1. Flyer Header &amp; Pet
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Pure-Vector Pet Portrait Picker */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">Pet Illustration</span>
          <div
            role="radiogroup"
            aria-label="Pet illustration"
            className="grid grid-cols-2 gap-2"
          >
            {PET_ILLUSTRATION_OPTIONS.map((pet) => {
              const isSelected = petId === pet.id;
              return (
                <button
                  key={pet.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateFormField('petId', pet.id)}
                  className={`p-2 rounded-xl border-2 text-left transition-colors flex items-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <PetPickerThumbnail petId={pet.id} />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-slate-900 truncate">
                      {pet.name}
                    </span>
                    <span className="block text-[11px] text-slate-500 truncate">
                      {pet.caption}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-eyebrow" className="text-xs font-medium text-slate-700">
              Shop / Brand Label
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {eyebrow.length}/{MAX_EYEBROW}
            </span>
          </div>
          <input
            id="flyer-eyebrow"
            type="text"
            value={eyebrow}
            maxLength={MAX_EYEBROW}
            onChange={(e) => updateFormField('eyebrow', e.target.value)}
            placeholder="SUNNY PAWS CO."
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-arched-title" className="text-xs font-medium text-slate-700">
              Arched Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {archedTitle.length}/{MAX_ARCHED_TITLE}
            </span>
          </div>
          <input
            id="flyer-arched-title"
            type="text"
            value={archedTitle}
            maxLength={MAX_ARCHED_TITLE}
            onChange={(e) => updateFormField('archedTitle', e.target.value)}
            placeholder="HAPPY PAWS & CARE"
            className={inputClass}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Headline & Message */}
      <section aria-labelledby="section-message" className="space-y-3.5">
        <h2 id="section-message" className="text-xs font-semibold text-slate-900">
          2. Headline &amp; Message
        </h2>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-headline" className="text-xs font-medium text-slate-700">
              Main Headline
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {headline.length}/{MAX_HEADLINE}
            </span>
          </div>
          <input
            id="flyer-headline"
            type="text"
            value={headline}
            maxLength={MAX_HEADLINE}
            onChange={(e) => updateFormField('headline', e.target.value)}
            placeholder="Premium Pet Care Products For Your Precious Ones!"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-description" className="text-xs font-medium text-slate-700">
              Description
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {description.length}/{MAX_DESCRIPTION}
            </span>
          </div>
          <textarea
            id="flyer-description"
            rows={3}
            value={description}
            maxLength={MAX_DESCRIPTION}
            onChange={(e) => updateFormField('description', e.target.value)}
            placeholder="Describe your pet care services, supplies, or special offers..."
            className={`${inputClass} resize-y leading-relaxed`}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Services & Highlights */}
      <section aria-labelledby="section-services" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-services" className="text-xs font-semibold text-slate-900">
            3. Services &amp; Highlights
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {activeServiceCount}/6 active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {services.map((serviceValue, index) => (
            <div key={index} className="space-y-1">
              <label
                htmlFor={`flyer-service-${index + 1}`}
                className="text-[11px] font-medium text-slate-600 block"
              >
                Service {index + 1}
              </label>
              <input
                id={`flyer-service-${index + 1}`}
                type="text"
                value={serviceValue}
                maxLength={MAX_SERVICE}
                onChange={(e) => updateServiceAt(index, e.target.value)}
                placeholder="Optional highlight"
                className={inputClass}
              />
            </div>
          ))}
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Leave any slot blank to hide it; remaining badges automatically center on the flyer.
        </p>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Contact Details */}
      <section aria-labelledby="section-contact" className="space-y-3">
        <h2 id="section-contact" className="text-xs font-semibold text-slate-900">
          4. Contact Details
        </h2>

        <div className="space-y-2.5">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-phone" className="text-xs font-medium text-slate-700">
                Phone Number
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {phone.length}/{MAX_PHONE}
              </span>
            </div>
            <input
              id="flyer-phone"
              type="text"
              value={phone}
              maxLength={MAX_PHONE}
              onChange={(e) => updateFormField('phone', e.target.value)}
              placeholder="+1 (555) 234-5678"
              className={inputClass}
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-website" className="text-xs font-medium text-slate-700">
                Website
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {website.length}/{MAX_WEBSITE}
              </span>
            </div>
            <input
              id="flyer-website"
              type="text"
              value={website}
              maxLength={MAX_WEBSITE}
              onChange={(e) => updateFormField('website', e.target.value)}
              placeholder="www.sunnypawscare.com"
              className={inputClass}
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-social" className="text-xs font-medium text-slate-700">
                Social Handle
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {social.length}/{MAX_SOCIAL}
              </span>
            </div>
            <input
              id="flyer-social"
              type="text"
              value={social}
              maxLength={MAX_SOCIAL}
              onChange={(e) => updateFormField('social', e.target.value)}
              placeholder="@sunnypawscare"
              className={inputClass}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 5. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            5. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 32–65 lb (120–176 gsm) matte flyer stock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Select &ldquo;Actual Size&rdquo; in your PDF viewer and enable borderless printing for
          full-bleed Pro color themes, or standard margins for Ink Saver.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. 36 pt Text-Safe Margins
          </strong>
          All flyer headings, pet artwork, service badges, and contact details stay within a
          0.5 in (12.7 mm) safe zone so nothing clips on home or shop printers.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Crisp Vector Pet Artwork
          </strong>
          Every arched letter, paw print, icon, and pet portrait exports as 100% scalable vector
          graphics for sharp handouts, window posters, and counter signs.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Cute Pet Care Flyer Maker"
      toolSubtitle="Customize pet artwork, headings, services, contacts & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <PetCareFlyerCanvas
          petId={petId}
          eyebrow={eyebrow}
          archedTitle={archedTitle}
          headline={headline}
          description={description}
          services={services}
          phone={phone}
          website={website}
          social={social}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
