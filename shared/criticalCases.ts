/**
 * Z0-P09 / Z0-P12 / AT-M-016: cases with critical values — the count and list in the cohort analysis header (P09) and
 * the highlighted series in Verläufe (P12) use this one predicate (D-01: cross-boundary helper in shared/).
 * A case is critical when at least one measurement has CRT above, Visus below or IOD above its threshold.
 */
import { LOINC_CRT, LOINC_IOP, LOINC_VISUS } from './fhirCodes';
import { getObservationsByCode } from './fhirQueries';
import type { PatientCase } from './types/fhir';

/** Critical thresholds as saved under "Klinische Schwellenwerte" (CRT µm, Visus decimal, IOD mmHg). */
export interface CriticalThresholds {
  crt: number;
  visus: number;
  iop: number;
}

export interface CriticalCase {
  id: string;
  pseudonym: string;
  /** Number of measurements beyond each threshold (the case-view badge breakdown). */
  crt: number;
  visus: number;
  iop: number;
}

function valuesOf(c: PatientCase, code: string): number[] {
  return getObservationsByCode(c.observations, code)
    .map((o) => o.valueQuantity?.value)
    .filter((v): v is number => typeof v === 'number');
}

/**
 * Cases with at least one critical CRT, Visus or IOD measurement, with the number of critical measurements per metric,
 * sorted by their total descending, then by pseudonym ascending (AT-M-016).
 */
export function criticalCasesOf(cases: PatientCase[], t: CriticalThresholds): CriticalCase[] {
  const total = (c: CriticalCase) => c.crt + c.visus + c.iop;
  return cases
    .flatMap((c) => {
      const crit = {
        id: c.id,
        pseudonym: c.pseudonym,
        crt: valuesOf(c, LOINC_CRT).filter((v) => v > t.crt).length,
        visus: valuesOf(c, LOINC_VISUS).filter((v) => v < t.visus).length,
        iop: valuesOf(c, LOINC_IOP).filter((v) => v > t.iop).length,
      };
      return total(crit) > 0 ? [crit] : [];
    })
    .sort((a, b) => total(b) - total(a) || a.pseudonym.localeCompare(b.pseudonym));
}
