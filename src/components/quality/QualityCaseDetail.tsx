import {
  AlertCircle,
  ArrowUpRight,
  Ban,
  Check,
  CheckCheck,
  CheckCircle2,
  Circle,
  Flag,
  Image as ImageIcon,
  RotateCcw,
} from 'lucide-react';
import { useMemo, useState } from 'react';

import { pickCoding } from '../../../shared/fhirQueries';
import { resolveEye } from '../../../shared/laterality';
import { resolveQualityParams } from '../../../shared/qualityParams';
import {
  CRITICAL_CRT_THRESHOLD,
  CRITICAL_VISUS_THRESHOLD,
  VISUS_JUMP_THRESHOLD,
} from '../../config/clinicalThresholds';
import { useLanguage } from '../../context/LanguageContext';
import {
  getAge,
  getObservationsByCode,
  LOINC_CRT,
  LOINC_VISUS,
  SNOMED_IVI,
} from '../../services/fhirLoader';
import { getCachedDisplay } from '../../services/terminology';
import type { PatientCase, QualityFlag } from '../../types/fhir';
import OctViewer from '../OctViewer';
import InfoTooltip from '../primitives/InfoTooltip';
import Tooltip from '../primitives/Tooltip';
import type { TherapyStatusEntry } from './QualityCaseList';

/**
 * Sentinel errorType values written when a reviewer confirms a value or marks it
 * corrected-upstream from the inline measurements list (C1). They are wire/DB
 * strings (NOT user-facing labels) and stay verbatim per D-05 — the existing
 * server already requires a non-empty errorType, so a positive verdict reuses
 * the same quality-flag store/endpoint with no new persistence path.
 */
export const CONFIRMED_ERROR_TYPE = 'confirmed';
export const CORRECTED_ERROR_TYPE = 'corrected';

/** Derived per-row review verdict shown in the Status cell. */
type RowVerdict = 'open' | 'confirmed' | 'anomalous' | 'missing' | 'resolved';

interface ReviewRow {
  /** Stable parameter key used to associate flags ("Display (YYYY-MM-DD)" or bare param for missing). */
  paramKey: string;
  /** Display name of the parameter (without the date suffix). */
  label: string;
  /** ISO date string (empty for synthetic missing rows). */
  date: string;
  /** Rendered value cell content. */
  value: string;
  /** Anomaly/missing reason, if any (relocated inline from the old amber card). */
  reason?: string;
  /** True for synthetic missing-data rows (no observation behind them). */
  missing: boolean;
  /** True when the system flagged this row as anomalous (threshold/jump). */
  anomalous: boolean;
}

export interface QualityCaseDetailProps {
  selectedCase: PatientCase;
  caseFlags: QualityFlag[];
  therapyStatus: TherapyStatusEntry | undefined;
  isExcluded: boolean;
  isReviewed: boolean;
  dateFmt: string;
  /** When set, only the listed quality-check keys run for this case (resolveQualityParams fallback: all). */
  activeQualityParams?: string[];
  onMarkReviewed: (caseId: string) => void;
  onExclude: (caseId: string) => void;
  onNavigateToCase: (caseId: string) => void;
  onOpenFlagDialog: (parameter: string, value: string) => void;
  /** Confirm a row as correct → persists a QualityFlag (acknowledged, errorType "confirmed"). */
  onConfirmRow: (caseId: string, parameter: string, value: string) => void;
  /** Revert a row's verdict back to "open" (deletes the flag, returns the row to needs-review). */
  onResetRow: (caseId: string, parameter: string) => void;
}

const PILL_BASE =
  'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium';

export default function QualityCaseDetail({
  selectedCase,
  caseFlags,
  therapyStatus,
  isExcluded,
  isReviewed,
  dateFmt,
  activeQualityParams,
  onMarkReviewed,
  onExclude,
  onNavigateToCase,
  onOpenFlagDialog,
  onConfirmRow,
  onResetRow,
}: QualityCaseDetailProps) {
  const { locale, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'values' | 'oct'>('values');
  const [filter, setFilter] = useState<'all' | 'anomalies' | 'open'>('all');

  // Derive OCT images the same way useCaseData does on the patient detail page,
  // stripping any leading directory segment from the FHIR instance title.
  const octImages = useMemo(
    () =>
      (selectedCase.imagingStudies ?? []).flatMap((study) =>
        (study.series ?? []).flatMap((s) =>
          (s.instance ?? []).map((inst) => ({
            title: study.description ?? 'OCT',
            date: study.started?.substring(0, 10) ?? '',
            path: `/api/fhir/images/${(inst.title ?? '').replace(/^.*\//, '')}`,
          })),
        ),
      ),
    [selectedCase],
  );

  // Anomaly + missing-data derivation (N03.05, EMDREQ-QUAL-004). "auffällig"/"fehlt"
  // are DERIVED display states (D-05) — they key off observation values and presence,
  // never off a stored wire enum. activeQualityParams gates which checks run; undefined
  // ⇒ resolveQualityParams fallback (all six).
  //   - Value anomalies are keyed by the observation's *own* id, so they attach to the
  //     exact row regardless of how the parameter is displayed (real data renders
  //     "Visual acuity"/"Central retinal thickness", not the literals "Visus"/"CRT").
  //   - Missing items become synthetic rows; their parameter key keeps the existing
  //     literal ("Visus"/"CRT"/"IVOM") so a flag/confirm/correct on a missing item
  //     persists and re-associates the same way the prior anomaly card did.
  const { anomalyByObsId, missingItems } = useMemo(() => {
    const byObs = new Map<string, string>(); // observation.id → reason
    // AT-M-014: `label` is the displayed (translated) name; `parameter` stays the literal flag key.
    const missing: Array<{ parameter: string; label: string; reason: string }> = [];
    const activeKeys = new Set(resolveQualityParams(activeQualityParams));

    const visObs = getObservationsByCode(selectedCase.observations, LOINC_VISUS);
    const crtObs = getObservationsByCode(selectedCase.observations, LOINC_CRT);
    const injections = selectedCase.procedures.filter((p) =>
      p.code.coding.some((c) => c.code === SNOMED_IVI),
    );

    if (activeKeys.has('missingVisus') && visObs.length === 0)
      missing.push({ parameter: 'Visus', label: t('visus'), reason: t('missingVisus') });
    if (activeKeys.has('missingCrt') && crtObs.length === 0)
      missing.push({ parameter: 'CRT', label: 'CRT', reason: t('missingCrt') });
    if (activeKeys.has('missingInjections') && injections.length === 0)
      missing.push({ parameter: 'IVOM', label: 'IVOM', reason: t('missingInjections') });

    if (activeKeys.has('crtCritical')) {
      crtObs.forEach((o) => {
        const v = o.valueQuantity?.value;
        if (v != null && v > CRITICAL_CRT_THRESHOLD()) byObs.set(o.id, t('crtAnomaly'));
      });
    }
    if (activeKeys.has('visusCritical')) {
      visObs.forEach((o) => {
        const v = o.valueQuantity?.value;
        if (v != null && v < CRITICAL_VISUS_THRESHOLD()) byObs.set(o.id, t('visusAnomaly'));
      });
    }
    if (activeKeys.has('visusJump')) {
      for (let i = 1; i < visObs.length; i++) {
        const prev = visObs[i - 1].valueQuantity?.value ?? 0;
        const curr = visObs[i].valueQuantity?.value ?? 0;
        if (Math.abs(curr - prev) > VISUS_JUMP_THRESHOLD()) byObs.set(visObs[i].id, t('visusJump'));
      }
    }
    return { anomalyByObsId: byObs, missingItems: missing };
  }, [selectedCase, activeQualityParams, t]);

  // Unified review-row model: every observation becomes a row, plus a synthetic
  // row for each MISSING parameter so missing data is visible inline (NF point 2).
  const rows = useMemo<ReviewRow[]>(() => {
    const result: ReviewRow[] = [];
    const usedKeys = new Set<string>();

    selectedCase.observations.forEach((obs) => {
      const label = obs.code.coding[0]?.display ?? '';
      const date = obs.effectiveDateTime?.substring(0, 10) ?? '';
      // AT-M-007: the flag key must identify exactly one row. The first observation of a parameter on a date keeps
      // the established key "<label> (<date>)" (stored flags stay attached); a further same-day observation (e.g. the
      // other eye) gets the eye, or failing that its observation id, appended.
      let paramKey = `${label} (${date})`;
      if (usedKeys.has(paramKey)) {
        const eye = resolveEye(obs.bodySite);
        paramKey = `${label} (${date}, ${eye ? eye.toUpperCase() : obs.id})`;
        if (usedKeys.has(paramKey)) paramKey = `${label} (${date}, ${obs.id})`;
      }
      usedKeys.add(paramKey);
      const reason = anomalyByObsId.get(obs.id);
      result.push({
        paramKey,
        label,
        date,
        value: `${obs.valueQuantity?.value ?? ''} ${obs.valueQuantity?.unit ?? ''}`.trim(),
        reason,
        missing: false,
        anomalous: reason != null,
      });
    });

    // Synthetic rows for missing parameters (keyed by literal param: 'Visus'/'CRT'/'IVOM').
    missingItems.forEach((m) => {
      result.push({
        paramKey: m.parameter,
        label: m.label,
        date: '',
        value: '—',
        reason: m.reason,
        missing: true,
        anomalous: true,
      });
    });

    return result;
  }, [selectedCase, anomalyByObsId, missingItems]);

  // Resolve the current verdict of a row from its flag (if any) + derived anomaly.
  const verdictOf = (row: ReviewRow, flag: QualityFlag | undefined): RowVerdict => {
    if (flag?.status === 'acknowledged') return 'confirmed';
    if (flag?.status === 'resolved') return 'resolved';
    // No positive verdict yet → anomaly/missing surfaces as the derived state.
    if (row.missing) return 'missing';
    if (row.anomalous) return 'anomalous';
    return 'open';
  };

  const flagFor = (paramKey: string) => caseFlags.find((f) => f.parameter === paramKey);

  // Counts for the filter chips + progress.
  const counts = useMemo(() => {
    let anomalies = 0;
    let open = 0;
    let judged = 0;
    rows.forEach((row) => {
      const v = verdictOf(row, flagFor(row.paramKey));
      if (v === 'anomalous' || v === 'missing') anomalies++;
      if (v === 'open' || v === 'anomalous' || v === 'missing') open++;
      if (v === 'confirmed' || v === 'resolved') judged++;
    });
    return { all: rows.length, anomalies, open, judged };
  }, [rows, caseFlags]); // eslint-disable-line react-hooks/exhaustive-deps -- verdictOf/flagFor close over caseFlags

  const visibleRows = rows.filter((row) => {
    if (filter === 'all') return true;
    const v = verdictOf(row, flagFor(row.paramKey));
    if (filter === 'anomalies') return v === 'anomalous' || v === 'missing';
    return v === 'open' || v === 'anomalous' || v === 'missing';
  });

  // Bulk confirm: ONLY rows that are non-anomalous, non-missing, AND un-judged
  // (verdict 'open'), respecting the current filter (D-07). Skips anomalies/missing
  // (need an explicit verdict) and already-judged rows.
  const handleBulkConfirm = () => {
    visibleRows.forEach((row) => {
      if (verdictOf(row, flagFor(row.paramKey)) === 'open') {
        onConfirmRow(selectedCase.id, row.paramKey, row.value);
      }
    });
  };

  const statusPill = (verdict: RowVerdict) => {
    switch (verdict) {
      case 'confirmed':
        return (
          <span className={`${PILL_BASE} bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300`} aria-label={`${t('status')}: ${t('statusConfirmed')}`}>
            <Check className="w-3 h-3" /> {t('statusConfirmed')}
          </span>
        );
      case 'resolved':
        return (
          <span className={`${PILL_BASE} bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300`} aria-label={`${t('status')}: ${t('statusResolved')}`}>
            <ArrowUpRight className="w-3 h-3" /> {t('statusResolved')}
          </span>
        );
      case 'anomalous':
        return (
          <span className={`${PILL_BASE} bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-300`} aria-label={`${t('status')}: ${t('statusAnomalous')}`}>
            <AlertCircle className="w-3 h-3" /> {t('statusAnomalous')}
          </span>
        );
      case 'missing':
        return (
          <span className={`${PILL_BASE} bg-amber-50 text-amber-600 border border-dashed border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-700`} aria-label={`${t('status')}: ${t('statusMissing')}`}>
            <AlertCircle className="w-3 h-3" /> {t('statusMissing')}
          </span>
        );
      default:
        return (
          <span className={`${PILL_BASE} bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-200`} aria-label={`${t('status')}: ${t('statusOpen')}`}>
            <Circle className="w-3 h-3" /> {t('statusOpen')}
          </span>
        );
    }
  };

  const rowActions = (row: ReviewRow, verdict: RowVerdict) => {
    const subj = `${row.label} ${row.date}`.trim();
    // Already judged → single reset.
    if (verdict === 'confirmed' || verdict === 'resolved') {
      return (
        <button
          onClick={() => onResetRow(selectedCase.id, row.paramKey)}
          aria-label={`${t('resetStatus')} ${subj}`}
          title={t('resetStatus')}
          className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      );
    }
    return (
      <div className="inline-flex items-center gap-1.5">
        {/* Missing rows cannot be "confirmed correct" — only corrected upstream or flagged. */}
        {/* Z0-P24 (C16 a): title stays "Bestätigen" (AT-SYS-RB-001-01); the explanation is the shared
            hover/focus tooltip, referenced via aria-describedby. */}
        {!row.missing && (
          <Tooltip text={t('confirmValueHint')} align="end" wrap>
            {(tooltipId) => (
              <button
                onClick={() => onConfirmRow(selectedCase.id, row.paramKey, row.value)}
                aria-label={`${t('confirmValue')} ${subj}`}
                aria-describedby={tooltipId}
                title={t('confirmValue')}
                className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-lg border border-green-200 text-green-700 hover:bg-green-50"
              >
                <Check className="w-3.5 h-3.5" /> {t('confirmValue')}
              </button>
            )}
          </Tooltip>
        )}
        {/* J6b: the "Behoben" (corrected-upstream) action was removed — the site
            is not planning to access the Quellsystem, so a reviewer can no longer
            SET resolved. The wire `resolved` status + CORRECTED_ERROR_TYPE sentinel
            stay untouched (D-05); pre-existing resolved rows still render below. */}
        <button
          onClick={() => onOpenFlagDialog(row.paramKey, row.value)}
          aria-label={`${t('reportError')} ${subj}`}
          title={t('reportError')}
          className="inline-flex items-center px-2 py-1 text-xs rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
        >
          <Flag className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  };

  // Read-only audit log entries for Card B (who/when/what per flag).
  const logVerb = (flag: QualityFlag): string => {
    if (flag.status === 'acknowledged') return t('logConfirmed');
    if (flag.status === 'resolved') return t('logCorrectedUpstream');
    return t('logFlagged');
  };

  // I6a (v1.14-p2): the reviewer's reported errorType note is preserved across a
  // confirm (status-only update), but previously only rendered while the flag was
  // still 'open'. Surface the real note for acknowledged/resolved rows too — and
  // suppress the CONFIRMED_ERROR_TYPE / CORRECTED_ERROR_TYPE sentinels (which are
  // wire/DB markers a verdict writes, NOT user notes) so they never display as a
  // fake annotation. Returns null when there is no displayable note.
  const displayNote = (flag: QualityFlag | undefined): string | null => {
    const note = flag?.errorType?.trim();
    if (!note) return null;
    if (note === CONFIRMED_ERROR_TYPE || note === CORRECTED_ERROR_TYPE) return null;
    return note;
  };

  return (
    <div className="space-y-4">
      {/* Header strip — condensed meta + case-level actions (no duplicate approve control). */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-gray-900 dark:text-white">{selectedCase.pseudonym}</h3>
            {/* Z0-P14 (C10, Q13): the single "Vollständige Fallansicht" control, moved into the header row as a
                visible button with the shared hover/focus tooltip. */}
            <Tooltip text={t('fullCaseViewHint')} align="start">
              {(tooltipId) => (
                <button
                  onClick={() => onNavigateToCase(selectedCase.id)}
                  aria-describedby={tooltipId}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-blue-200 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60 flex items-center gap-1.5"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  {t('fullCaseView')}
                </button>
              )}
            </Tooltip>
            {isExcluded && (
              <span className="px-2 py-0.5 bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300 rounded text-xs font-medium flex items-center gap-1">
                <Ban className="w-3 h-3" /> {t('excludedCase')}
              </span>
            )}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            {t('reviewProgress')}:{' '}
            <span className="font-semibold text-green-700 dark:text-green-400">{counts.judged}</span> / {counts.all}{' '}
            {t('reviewProgressJudged')}
          </div>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-600 dark:text-gray-300">
          <span><span className="font-medium text-gray-900 dark:text-white">{getAge(selectedCase.birthDate)}</span> {t('age')}</span>
          <span>
            {t('diagnosis')}:{' '}
            <span className="font-medium text-gray-900 dark:text-white">
              {selectedCase.conditions
                .map((c) => {
                  const { system, code } = pickCoding(c);
                  return getCachedDisplay(system, code, locale);
                })
                .join(', ')}
            </span>
          </span>
          <span>{t('center')}: <span className="font-medium text-gray-900 dark:text-white">{selectedCase.centerName}</span></span>
          <span>
            {t('therapyDiscontinuation')}:{' '}
            {therapyStatus?.status === 'breaker' ? (
              <span className="font-medium px-1.5 py-0.5 rounded bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-100">{t('therapyBreaker')} ({therapyStatus.gapDays}d)</span>
            ) : therapyStatus?.status === 'interrupter' ? (
              <span className="font-medium px-1.5 py-0.5 rounded bg-sky-200 text-sky-900 dark:bg-sky-900/60 dark:text-sky-200">{t('therapyInterrupter')} ({therapyStatus.gapDays}d)</span>
            ) : (
              <span className="font-medium text-green-600">{t('therapyActive')}</span>
            )}
          </span>
          <span>{t('totalMeasurements')}: <span className="font-medium text-gray-900 dark:text-white">{selectedCase.observations.length}</span></span>
        </div>
        {/* Z0-P14: points to the cohort comparison in the full case view. */}
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{t('fullCaseViewCompareHint')}</p>
        <div className="mt-3 flex gap-2">
          {/* Z0-P24: the exclude action explains effect, per-user scope and how to undo it (hover and focus). */}
          {/* One wrapper in both states, so the button keeps keyboard focus across the toggle. */}
          <Tooltip text={isExcluded ? '' : t('excludeFromAnalysisHint')} align="start" wrap>
            {(tooltipId) => (
              <button
                onClick={() => onExclude(selectedCase.id)}
                aria-describedby={isExcluded ? undefined : tooltipId}
                className={`px-3 py-1.5 text-xs rounded-lg border flex items-center gap-1.5 ${
                  isExcluded
                    ? 'border-green-200 text-green-700 hover:bg-green-50'
                    : 'border-red-200 text-red-700 hover:bg-red-50'
                }`}
              >
                {isExcluded ? (
                  <><CheckCheck className="w-3.5 h-3.5" /> {t('includeInAnalysis')}</>
                ) : (
                  <><Ban className="w-3.5 h-3.5" /> {t('excludeFromAnalysis')}</>
                )}
              </button>
            )}
          </Tooltip>
        </div>
      </div>

      {/* Card A — the single review surface: inline per-row confirm/correct/flag. */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <div className="flex items-center gap-1 border-b border-gray-200 dark:border-gray-700 mb-4">
          <button
            onClick={() => setActiveTab('values')}
            className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              activeTab === 'values'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {t('valuesToReview')}
          </button>
          <button
            onClick={() => setActiveTab('oct')}
            className={`px-3 py-2 text-sm font-medium border-b-2 -mb-px flex items-center gap-1.5 transition-colors ${
              activeTab === 'oct'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            {t('octTitle')}
            {octImages.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-[10px] rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                {octImages.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'values' ? (
          <>
            {/* Filter chips — the old amber card's anomaly count survives as "Nur auffällige (n)". */}
            <div role="group" aria-label={t('status')} className="flex items-center gap-2 mb-3">
              {([
                ['all', t('filterAll'), counts.all],
                ['anomalies', t('filterOnlyAnomalies'), counts.anomalies],
                ['open', t('filterOnlyOpen'), counts.open],
              ] as const).map(([key, label, count]) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                  className={`text-xs rounded-full px-3 py-1 border transition-colors ${
                    filter === key
                      ? 'bg-gray-900 text-white border-gray-900 dark:bg-gray-600 dark:text-white dark:border-gray-400'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600'
                  }`}
                >
                  {label} <span className="opacity-70">{count}</span>
                </button>
              ))}
            </div>

            {/* J6a + v1.17 WS-4 (L9): table-fixed + an explicit colgroup pins the
                Status, Annotation and Aktion columns to stable widths. The status
                pills live in their own fixed-width "Status" column; a SEPARATE
                "Annotation" column on the right carries the per-row flag/anomaly
                content (e.g. "Duplikat" or an implausible-value reason). Changing a
                row's status never re-sizes a column and the action buttons never
                shift. Parameter takes the remaining flexible width.

                v1.18 WS-C (M10): Parameter was eating too much width and the
                Annotation badge overflowed its cell. Pin Parameter to a fixed
                w-40 (it only ever holds short labels like "Visual acuity") and
                widen Annotation to w-56 so its (possibly multi-word) badge has
                room; the badge itself wraps WITHIN the cell (see the Annotation
                <td> below). Fixed-width budget: 40+24+20+28+56+28 = 196 (~12rem
                less than the prior layout's Parameter-flex), comfortably fitting a
                typical case-detail width without horizontal overflow. */}
            <table className="w-full text-sm table-fixed">
              <colgroup>
                <col className="w-40" />
                <col className="w-24" />
                <col className="w-20" />
                <col className="w-28" />
                <col className="w-56" />
                <col className="w-28" />
              </colgroup>
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400">{t('parameter')}</th>
                  <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400">{t('date')}</th>
                  <th scope="col" className="px-3 py-2 text-right text-xs font-medium text-gray-500 dark:text-gray-400">{t('value')}</th>
                  {/* L9: the status-pill column gets its OWN "Status" header back
                      (it was wrongly relabelled "Annotation" in v1.16). */}
                  <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400">{t('status')}</th>
                  {/* L9: NEW separate Annotation column on the right. */}
                  <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400">{t('annotation')}</th>
                  <th scope="col" className="px-3 py-2 text-center text-xs font-medium text-gray-500 dark:text-gray-400">{t('action')}</th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => {
                  const flag = flagFor(row.paramKey);
                  const verdict = verdictOf(row, flag);
                  // I6a: real (non-sentinel) reviewer note, shown regardless of status.
                  const note = displayNote(flag);
                  const highlight = verdict === 'anomalous' || verdict === 'missing';
                  return (
                    <tr key={row.paramKey} className={highlight ? 'bg-amber-50/60 dark:bg-amber-900/10' : ''}>
                      <td className="px-3 py-2 border-t border-gray-100 dark:border-gray-700 align-top break-words">{row.label}</td>
                      <td className="px-3 py-2 border-t border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400 align-top">{row.date || '—'}</td>
                      <td className={`px-3 py-2 border-t border-gray-100 dark:border-gray-700 text-right font-mono align-top ${verdict === 'resolved' ? 'line-through text-gray-400' : ''}`}>
                        {row.value || '—'}
                      </td>
                      {/* J6a: fixed-width status column — left-aligned + nowrap so a
                          longer/shorter pill never changes the column width. */}
                      <td className="px-3 py-2 border-t border-gray-100 dark:border-gray-700 text-left align-top whitespace-nowrap">{statusPill(verdict)}</td>
                      {/* v1.17 WS-4 (L9): SEPARATE Annotation column — the per-row
                          flag/anomaly CONTENT (system reason, the reviewer's flagged
                          annotation e.g. "Duplikat"/implausible value, and the
                          corrected-upstream note). Em-dash when the row has none.
                          Lives in its own fixed-width column so the amber/red badges
                          wrap WITHIN the column and never reflow the action buttons. */}
                      {/* v1.18 WS-C (M10): overflow-hidden + max-w-full keep a
                          long badge clipped to the column box; the badges below
                          use whitespace-normal/break-words so multi-word reasons
                          WRAP inside the cell instead of floating outside the
                          table. */}
                      <td className="px-3 py-2 border-t border-gray-100 dark:border-gray-700 align-top text-xs overflow-hidden">
                        {(row.reason || note || verdict === 'resolved') ? (
                          <div className="flex flex-wrap items-start gap-1.5 max-w-full">
                            {row.reason && (
                              <span className={`inline-flex items-start gap-1 rounded-md px-2 py-0.5 border max-w-full whitespace-normal break-words ${
                                row.missing
                                  ? 'text-red-600 bg-red-50 border-red-200 dark:text-red-300 dark:bg-red-900/30 dark:border-red-800'
                                  : 'text-amber-800 bg-amber-50 border-amber-200 dark:text-amber-200 dark:bg-amber-900/30 dark:border-amber-800'
                              }`}>
                                <AlertCircle className="w-3 h-3 shrink-0 mt-0.5" />
                                <span className="min-w-0 break-words">{row.missing ? t('statusMissing') : t('statusAnomalous')}: {row.reason}</span>
                              </span>
                            )}
                            {/* I6a: show the real reviewer note for open AND
                                acknowledged/resolved rows; sentinels are suppressed
                                by displayNote so a confirmed clean row shows nothing. */}
                            {note && (
                              <span className="inline-flex items-start gap-1 rounded-md px-2 py-0.5 border max-w-full whitespace-normal break-words text-red-600 bg-red-50 border-red-200 dark:text-red-300 dark:bg-red-900/30 dark:border-red-800">
                                <Flag className="w-3 h-3 shrink-0 mt-0.5" /> <span className="min-w-0 break-words">{note}</span>
                              </span>
                            )}
                            {verdict === 'resolved' && (
                              <span className="italic text-gray-500 dark:text-gray-400">{t('correctedUpstreamNote')}</span>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400 dark:text-gray-500">{t('annotationNone')}</span>
                        )}
                      </td>
                      <td className="px-3 py-2 border-t border-gray-100 dark:border-gray-700 text-center align-top whitespace-nowrap">{rowActions(row, verdict)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="mt-4 flex justify-end">
              <button
                onClick={handleBulkConfirm}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-green-200 text-green-700 hover:bg-green-50"
              >
                <CheckCheck className="w-3.5 h-3.5" /> {t('confirmAllVisible')}
              </button>
            </div>

            {/* Status legend with definition tooltips (NF point 3). */}
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 flex flex-wrap gap-4 text-xs">
              <span className="inline-flex items-center gap-1">{statusPill('open')}<InfoTooltip text={t('tipStatusOpen')} /></span>
              <span className="inline-flex items-center gap-1">{statusPill('confirmed')}<InfoTooltip text={t('tipStatusConfirmed')} /></span>
              <span className="inline-flex items-center gap-1">{statusPill('anomalous')}<InfoTooltip text={t('tipStatusAnomalous')} /></span>
              {/* J6b: no "Behoben"/resolved legend entry — the action was removed,
                  so resolved is no longer a status a reviewer can set. Existing
                  resolved rows still render their pill inline (kept in statusPill). */}
            </div>
          </>
        ) : (
          <OctViewer images={octImages} />
        )}
      </div>

      {/* Card B — collapsed case status + read-only audit log (no second editor). */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <details>
          <summary className="flex items-center justify-between cursor-pointer list-none">
            <span className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              {t('caseStatusAndLog')}
              <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs font-medium">
                {caseFlags.length} {t('reviewLogEntries')}
              </span>
            </span>
          </summary>
          <div className="mt-4">
            <div className="mb-4">
              <button
                onClick={() => onMarkReviewed(selectedCase.id)}
                className={`px-3 py-1.5 text-xs rounded-lg border flex items-center gap-1.5 ${
                  isReviewed
                    ? 'border-amber-200 text-amber-700 hover:bg-amber-50'
                    : 'border-green-200 text-green-700 hover:bg-green-50'
                }`}
              >
                {isReviewed ? (
                  <><Circle className="w-3.5 h-3.5" /> {t('unmarkReviewed')}</>
                ) : (
                  <><CheckCircle2 className="w-3.5 h-3.5" /> {t('markAsReviewed')}</>
                )}
              </button>
            </div>
            {caseFlags.length > 0 && (
              <div className="space-y-1.5 text-xs">
                {caseFlags.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <span className="dark:text-gray-200">
                      <span className="font-medium">{f.parameter}</span> — {logVerb(f)}
                      {/* I6a: include the real reviewer note in the read-only audit
                          log too, suppressing the confirmed/corrected sentinels. */}
                      {displayNote(f) && (
                        <span className="text-gray-600 dark:text-gray-300"> · {displayNote(f)}</span>
                      )}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {t('reportedBy')} {f.flaggedBy} · {new Date(f.flaggedAt).toLocaleDateString(dateFmt)}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-3 text-xs italic text-gray-500 dark:text-gray-400">{t('reviewLogReadonlyNote')}</p>
          </div>
        </details>
      </div>
    </div>
  );
}
