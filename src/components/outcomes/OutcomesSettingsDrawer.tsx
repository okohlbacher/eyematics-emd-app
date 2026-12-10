import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

import type { AxisMode, YMetric } from '../../utils/cohortTrajectory';

type MetricType = 'visus' | 'crt' | 'interval' | 'responder';

type LayerState = {
  median: boolean;
  perPatient: boolean;
  scatter: boolean;
  spreadBand: boolean;
};

interface Props {
  open: boolean;
  onClose: () => void;
  activeMetric: MetricType;
  axisMode: AxisMode;
  setAxisMode: (v: AxisMode) => void;
  yMetric: YMetric;
  setYMetric: (v: YMetric) => void;
  gridPoints: number;
  setGridPoints: (v: number) => void;
  layers: LayerState;
  setLayers: (updater: (L: LayerState) => LayerState) => void;
  /** F3: reset display layers to the cohort-derived defaults (re-derives the
   *  large-cohort per-patient auto-off instead of forcing perPatient ON / marking
   *  a user override). Wired to the "reset defaults" button below. */
  onResetLayersDefaults: () => void;
  /** A6: true when the per-patient layer default was forced off for a large cohort. */
  perPatientDefaultedOff?: boolean;
  thresholdLetters: number;
  setThresholdLetters: (n: number) => void;
  patientCount: number;
  t: (key: string) => string;
  isCrossMode?: boolean;
  /** Z0-P12: "Fälle mit kritischen Werten hervorheben" (default off). */
  highlightCritical?: boolean;
  setHighlightCritical?: (v: boolean) => void;
}

function yMetricKey(m: MetricType, y: YMetric): string {
  if (m === 'crt') {
    return y === 'absolute' ? 'metricsCrtYMetricAbsolute'
         : y === 'delta' ? 'metricsCrtYMetricDelta'
         : 'metricsCrtYMetricDeltaPercent';
  }
  // visus — existing keys
  return y === 'absolute' ? 'outcomesYAbsolute'
       : y === 'delta' ? 'outcomesYDelta'
       : 'outcomesYDeltaPercent';
}

export default function OutcomesSettingsDrawer({
  open,
  onClose,
  activeMetric,
  axisMode,
  setAxisMode,
  yMetric,
  setYMetric,
  gridPoints,
  setGridPoints,
  layers,
  setLayers,
  onResetLayersDefaults,
  perPatientDefaultedOff = false,
  thresholdLetters,
  setThresholdLetters,
  patientCount,
  t,
  isCrossMode = false,
  highlightCritical = false,
  setHighlightCritical,
}: Props) {
  const firstRadioRef = useRef<HTMLInputElement>(null);

  // Escape key handler (D-23)
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  // Focus first radio on open
  useEffect(() => {
    if (open) firstRadioRef.current?.focus();
  }, [open]);

  const resetDefaults = () => {
    setAxisMode('days');
    setYMetric('absolute');
    setGridPoints(120);
    // F3: delegate the display-layer reset to the route-state owner so it
    // re-derives the large-cohort per-patient default (>100 distinct patients →
    // OFF) instead of forcing perPatient ON. This keeps the >100 auto-off from
    // being permanently defeated by the reset button.
    onResetLayersDefaults();
    setHighlightCritical?.(false);
  };

  return (
    <aside
      id="outcomes-settings-drawer"
      aria-label={t('outcomesSettingsTitle')}
      className={`fixed right-0 top-0 h-screen w-full sm:w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 shadow-lg z-40 transition-transform duration-200 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}
    >
      <div className="flex items-center justify-between p-6 pb-4">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
          {t('outcomesSettingsTitle')}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('outcomesCloseSettings')}
          className="p-1 rounded text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div
        className="p-6 pt-0 space-y-6 overflow-y-auto"
        style={{ maxHeight: 'calc(100vh - 120px)' }}
      >
        {/* visus + crt: full axis / y-metric / layers / grid controls */}
        {(activeMetric === 'visus' || activeMetric === 'crt') && (
          <>
            {/* Section 1: X axis */}
            <section>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-2">
                {t('outcomesSectionXAxis')}
              </h3>
              <label className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
                <input
                  ref={firstRadioRef}
                  type="radio"
                  name="x-axis"
                  aria-label={t('outcomesXAxisTime')}
                  className="accent-blue-600"
                  checked={axisMode === 'days'}
                  onChange={() => setAxisMode('days')}
                />
                {t('outcomesXAxisTime')}
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
                <input
                  type="radio"
                  name="x-axis"
                  aria-label={t('outcomesXAxisTreatments')}
                  className="accent-blue-600"
                  checked={axisMode === 'treatments'}
                  onChange={() => setAxisMode('treatments')}
                />
                {t('outcomesXAxisTreatments')}
              </label>
            </section>

            {/* Section 2: Y metric */}
            <section>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-2">
                {t('outcomesSectionYMetric')}
              </h3>
              {(['absolute', 'delta', 'delta_percent'] as const).map((m) => (
                <label key={m} className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
                  <input
                    type="radio"
                    name="y-metric"
                    className="accent-blue-600"
                    checked={yMetric === m}
                    onChange={() => setYMetric(m)}
                  />
                  {t(yMetricKey(activeMetric, m))}
                </label>
              ))}
            </section>

            {/* Section 3: Display layers */}
            <section>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-2">
                {t('outcomesSectionLayers')}
              </h3>
              {(
                [
                  ['median', 'outcomesLayerMedian'],
                  ['perPatient', 'outcomesLayerPerPatient'],
                  ['scatter', 'outcomesLayerScatter'],
                  ['spreadBand', 'outcomesLayerSpreadBand'],
                ] as const
              )
                // M3 (v1.18 WS-A): the per-patient + scatter layers now render in
                // compare mode too (each cohort in its own colour), so the toggles are
                // no longer filtered out in cross mode.
                .map(([key, labelKey]) => (
                  <label key={key} className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
                    <input
                      type="checkbox"
                      aria-label={t(labelKey)}
                      className="accent-blue-600"
                      checked={layers[key]}
                      onChange={() =>
                        setLayers((L) => ({ ...L, [key]: !L[key] }))
                      }
                    />
                    {t(labelKey)}
                  </label>
                ))}
              {/* Z0-P12: highlight the cases the header's critical-value count refers to, independent of the layers. */}
              <label className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
                <input
                  type="checkbox"
                  aria-label={t('outcomesHighlightCritical')}
                  className="accent-blue-600"
                  checked={highlightCritical}
                  onChange={() => setHighlightCritical?.(!highlightCritical)}
                />
                {t('outcomesHighlightCritical')}
              </label>
              {isCrossMode && (
                <p className="text-xs text-gray-500 dark:text-gray-400 italic mt-2" data-testid="compare-layers-note">
                  {t('outcomesCompareLayersOptIn')}
                </p>
              )}
              {!isCrossMode && perPatientDefaultedOff && !layers.perPatient && (
                <p className="text-xs text-gray-500 dark:text-gray-400 italic mt-2" data-testid="perpatient-large-cohort-note">
                  {t('outcomesLayerPerPatientLargeCohort')}
                </p>
              )}
              {patientCount > 30 && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {t('outcomesSettingsScatterAdvisory')}
                </p>
              )}
            </section>

            {/* Section 4: Interpolation grid */}
            <section>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-2">
                {t('outcomesSectionGrid')}
              </h3>
              <input
                type="range"
                min={20}
                max={300}
                step={10}
                value={gridPoints}
                onChange={(e) => setGridPoints(Number(e.target.value))}
                // Z0-P08 (Q8): in treatments mode the grid is fixed to whole treatment counts — slider disabled, hint.
                disabled={axisMode === 'treatments'}
                aria-describedby="outcomes-grid-hint"
                className="w-full accent-blue-600 disabled:opacity-50"
              />
              <p id="outcomes-grid-hint" className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {axisMode === 'treatments'
                  ? t('outcomesGridFixedTreatments')
                  : t('outcomesGridSliderLabel').replace('{n}', String(gridPoints))}
              </p>
            </section>
          </>
        )}

        {/* interval: no controls */}
        {activeMetric === 'interval' && (
          <p
            className="text-sm text-gray-500 dark:text-gray-400 italic p-4"
            data-testid="drawer-interval-no-settings"
          >
            {t('metricsSettingsNoControls')}
          </p>
        )}

        {/* responder: threshold input */}
        {activeMetric === 'responder' && (
          <section data-testid="drawer-responder-threshold" className="p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-700 dark:text-gray-200 mb-2">
              {t('metricsResponderThresholdSection')}
            </h3>
            <label className="flex flex-col gap-1 text-sm text-gray-700 dark:text-gray-200">
              <span>{t('metricsResponderThreshold').replace('{letters}', String(thresholdLetters))}</span>
              <input
                type="number"
                min={0}
                step={1}
                value={thresholdLetters}
                onChange={(e) => setThresholdLetters(Math.max(0, Number(e.target.value) || 0))}
                className="w-24 border border-gray-200 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 rounded px-2 py-1 text-sm"
                data-testid="responder-threshold-input"
              />
            </label>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t('metricsResponderThresholdHelper')}
            </p>
          </section>
        )}
      </div>

      <div className="border-t border-gray-100 dark:border-gray-700 p-6 pt-4">
        <button
          type="button"
          onClick={resetDefaults}
          className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 underline"
        >
          {t('outcomesResetSettings')}
        </button>
      </div>
    </aside>
  );
}
