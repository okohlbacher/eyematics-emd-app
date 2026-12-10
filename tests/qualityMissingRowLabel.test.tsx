// @vitest-environment jsdom
/**
 * AT-M-014 (acceptance/AT/AT-M-014.feature, amended 2026-12-10): in the English interface the synthetic
 * "missing parameter" row of the Data quality review table is labelled without "Visus". The demo data hold no case
 * without visual acuity, so this row is verified here (RTL) instead of in the container.
 * RTL: no jest-dom — queryByText().not.toBeNull() / .toBeNull().
 */

import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { translations } from '../src/i18n/translations';
import type { PatientCase, QualityFlag } from '../src/types/fhir';

vi.mock('../src/context/LanguageContext', () => ({
  useLanguage: () => ({
    t: (k: string) => (translations as Record<string, { en: string }>)[k]?.en ?? k,
    locale: 'en',
  }),
}));

vi.mock('../src/config/clinicalThresholds', () => ({
  CRITICAL_CRT_THRESHOLD: () => 400,
  CRITICAL_VISUS_THRESHOLD: () => 0.1,
  VISUS_JUMP_THRESHOLD: () => 0.3,
}));

vi.mock('../src/services/terminology', () => ({
  getCachedDisplay: (_system: string, code: string) => code,
}));

import QualityCaseDetail from '../src/components/quality/QualityCaseDetail';

afterEach(() => {
  cleanup();
});

// A case without any observation: the visual-acuity check yields a synthetic missing row.
const caseWithoutVisus: PatientCase = {
  id: 'case-missing',
  pseudonym: 'TEST-MISSING',
  gender: 'female',
  birthDate: '1955-01-01',
  centerId: 'CENTER-A',
  centerName: 'Center Alpha',
  conditions: [],
  observations: [],
  procedures: [],
  imagingStudies: [],
  medications: [],
};

describe('[AT-M-014] Data quality missing-parameter row in English', () => {
  it('labels the missing visual-acuity row "Visual acuity", no text or attribute contains "Visus"', () => {
    const { container } = render(
      <QualityCaseDetail
        selectedCase={caseWithoutVisus}
        caseFlags={[] as QualityFlag[]}
        therapyStatus={undefined}
        isExcluded={false}
        isReviewed={false}
        dateFmt="en-GB"
        onMarkReviewed={vi.fn()}
        onExclude={vi.fn()}
        onNavigateToCase={vi.fn()}
        onOpenFlagDialog={vi.fn()}
        onConfirmRow={vi.fn()}
        onResetRow={vi.fn()}
      />,
    );
    // The missing row is present (its reason) and labelled in English.
    expect(container.textContent).toContain(translations.missingVisus.en);
    const cells = Array.from(container.querySelectorAll('td')).map((td) => (td.textContent ?? '').trim());
    expect(cells).toContain(translations.visus.en);

    const texts = [container.textContent ?? ''];
    for (const el of Array.from(container.querySelectorAll('[title], [aria-label]'))) {
      texts.push(el.getAttribute('title') ?? '', el.getAttribute('aria-label') ?? '');
    }
    expect(texts.filter((s) => /visus/i.test(s))).toEqual([]);
  });
});
