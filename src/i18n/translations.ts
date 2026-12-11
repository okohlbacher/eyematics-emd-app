export type Locale = 'de' | 'en';

const translations = {
  // Common
  back: { de: 'Zurück', en: 'Back' },
  save: { de: 'Speichern', en: 'Save' },
  cancel: { de: 'Abbrechen', en: 'Cancel' },
  delete: { de: 'Löschen', en: 'Delete' },
  edit: { de: 'Bearbeiten', en: 'Edit' },
  close: { de: 'Schließen', en: 'Close' },
  reset: { de: 'Zurücksetzen', en: 'Reset' },
  done: { de: 'Fertig', en: 'Done' },
  remove: { de: 'Entfernen', en: 'Remove' },
  retry: { de: 'Erneut versuchen', en: 'Retry' },
  createUser: { de: 'Benutzer anlegen', en: 'Create User' },
  userCreated: { de: 'Benutzer erstellt', en: 'User created' },
  userCreatedSuccess: { de: 'Benutzer erfolgreich erstellt', en: 'User created successfully' },
  generatedPasswordLabel: { de: 'Generiertes Passwort:', en: 'Generated password:' },
  copy: { de: 'Kopieren', en: 'Copy' },
  dismiss: { de: 'Schließen', en: 'Dismiss' },
  savePasswordHint: { de: 'Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s automatisch ausgeblendet.', en: 'Save this password — it cannot be retrieved later. Auto-dismisses in 30s.' },
  copyPasswordNow: { de: 'Passwort jetzt kopieren — es wird nicht erneut angezeigt.', en: 'Copy this password now — it will not be shown again.' },
  copyPassword: { de: 'Passwort kopieren', en: 'Copy password' },
  copied: { de: 'Kopiert!', en: 'Copied!' },
  fieldRequired: { de: 'Pflichtfeld', en: 'Required field' },
  centerRequired: { de: 'Mindestens ein Standort muss zugewiesen werden', en: 'At least one site must be assigned' },
  removeConfirm: { de: '„{username}" entfernen?', en: 'Remove {username}?' },
  cannotDeleteSelf: { de: 'Eigenes Konto kann nicht entfernt werden', en: 'Cannot remove your own account' },
  resetPassword: { de: 'Passwort zurücksetzen', en: 'Reset password' },
  passwordFor: { de: 'Passwort für', en: 'Password for' },
  dataLoadError: { de: 'Daten konnten nicht geladen werden', en: 'Could not load your data' },
  dataLoadErrorBody: { de: 'Der Server ist nicht erreichbar. Ihre FHIR-Daten sind nicht betroffen.', en: 'The server could not be reached. Your FHIR data is unaffected.' },
  mutationErrorGeneric: { de: 'Änderungen konnten nicht gespeichert werden. Bitte erneut versuchen.', en: 'Could not save changes. Please try again.' },
  female: { de: 'Weiblich', en: 'Female' },
  femaleShort: { de: 'W', en: 'F' },
  male: { de: 'Männlich', en: 'Male' },
  maleShort: { de: 'M', en: 'M' },
  age: { de: 'Alter', en: 'Age' },
  years: { de: 'Jahre', en: 'years' },
  diagnosis: { de: 'Diagnose', en: 'Diagnosis' },
  center: { de: 'Zentrum', en: 'Center' },
  cases: { de: 'Fälle', en: 'Cases' },
  gender: { de: 'Geschlecht', en: 'Gender' },
  contacts: { de: 'Kontakte', en: 'Contacts' },
  since: { de: 'seit', en: 'since' },
  criticalValues: { de: 'Kritische Werte', en: 'Critical Values' },
  noData: { de: 'Keine Daten verfügbar', en: 'No data available' },

  // Navigation
  navHome: { de: 'Startseite', en: 'Home' },
  navCohort: { de: 'Kohortenbildung', en: 'Cohort Builder' },
  navAnalysis: { de: 'Analyse', en: 'Analysis' },
  navQuality: { de: 'Datenqualität', en: 'Data Quality' },
  navLogout: { de: 'Abmelden', en: 'Log out' },
  // Z0-P18: case search in the sidebar navigation.
  caseSearchLabel: { de: 'Fall öffnen (Pseudonym)', en: 'Open case (pseudonym)' },
  caseSearchNoResult: { de: 'Kein Fall gefunden', en: 'No case found' },
  clinicalDemonstrator: { de: 'Klinischer Demonstrator', en: 'Clinical Demonstrator' },

  // Login
  loginTitle: { de: 'EyeMatics', en: 'EyeMatics' },
  loginSubtitle: { de: 'Klinischer Demonstrator', en: 'Clinical Demonstrator' },
  loginUsername: { de: 'Benutzerkennung', en: 'Username' },
  loginPassword: { de: 'Passwort', en: 'Password' },
  loginUsernamePlaceholder: { de: 'Benutzername', en: 'Username' },
  loginPasswordPlaceholder: { de: 'Passwort', en: 'Password' },
  loginShowPassword: { de: 'Passwort anzeigen', en: 'Show password' },
  loginHidePassword: { de: 'Passwort verbergen', en: 'Hide password' },
  loginContinue: { de: 'Weiter', en: 'Continue' },
  loginSubmit: { de: 'Anmelden', en: 'Log in' },
  login2faTitle: {
    de: 'Zwei-Faktor-Authentisierung: Bitte geben Sie den OTP-Code ein.',
    en: 'Two-factor authentication: Please enter the OTP code.',
  },
  loginOtpLabel: { de: 'OTP-Code', en: 'OTP Code' },
  loginOtpPlaceholder: { de: '123456 oder Recovery-Code', en: '123456 or recovery code' },
  loginOtpHint: { de: '6-stelliger Code aus Ihrer Authenticator-App, oder einer Ihrer Recovery-Codes.', en: '6-digit code from your authenticator app, or one of your recovery codes.' },
  loginErrorEmpty: {
    de: 'Bitte Benutzerkennung und Passwort eingeben.',
    en: 'Please enter username and password.',
  },
  loginErrorOtp: { de: 'Bitte OTP eingeben.', en: 'Please enter OTP.' },
  loginErrorTooMany: {
    de: 'Zu viele Fehlversuche. Bitte warten Sie.',
    en: 'Too many failed attempts. Please wait.',
  },
  loginErrorFailed: { de: 'Anmeldung fehlgeschlagen.', en: 'Login failed.' },
  loginErrorUserNotFound: {
    de: 'Benutzer nicht gefunden. Bitte prüfen Sie die Benutzerkennung.',
    en: 'User not found. Please check your username.',
  },
  loginErrorWrongPassword: {
    de: 'Falsches Passwort. Bitte versuchen Sie es erneut.',
    en: 'Wrong password. Please try again.',
  },
  loginErrorInvalidOtp: {
    de: 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.',
    en: 'Invalid OTP code. Please try again.',
  },
  loginKeycloakButton: {
    de: 'Mit Keycloak anmelden',
    en: 'Login with Keycloak',
  },
  loginKeycloakInfoTitle: {
    de: 'Keycloak SSO konfiguriert',
    en: 'Keycloak SSO configured',
  },
  loginKeycloakInfoBody: {
    de: 'Der Keycloak-Weiterleitungsfluss ist in dieser Version noch nicht verfügbar. Bitte wenden Sie sich an Ihren Administrator.',
    en: 'Keycloak SSO is configured but the redirect flow is not yet implemented. Contact your administrator.',
  },
  loginKeycloakSubtitle: {
    de: 'Single Sign-On',
    en: 'Single Sign-On',
  },

  // Landing page
  welcome: { de: 'Willkommen', en: 'Welcome' },
  landingSubtitle: {
    de: 'Klinischer Demonstrator — Datenübersicht',
    en: 'Clinical Demonstrator — Data Overview',
  },
  connectedCenters: { de: 'Angeschlossene Zentren', en: 'Connected Centers' },
  pseudonymizedCases: { de: 'Pseudonymisierte Fälle', en: 'Pseudonymized Cases' },
  totalMeasurements: { de: 'Messwerte gesamt', en: 'Total Measurements' },
  octImages: { de: 'OCT-Aufnahmen', en: 'OCT Images' },
  centersAndLocations: {
    de: 'Angeschlossene Zentren und Standorte',
    en: 'Connected Centers and Locations',
  },
  centersSubtitle: {
    de: 'Übersicht der verfügbaren Datengrundlage je Zentrum',
    en: 'Overview of available data basis per center',
  },
  location: { de: 'Standort', en: 'Location' },
  lastUpdate: { de: 'Letzte Aktualisierung', en: 'Last Update' },
  dataLoading: { de: 'Daten werden geladen...', en: 'Loading data...' },

  // Cohort builder
  cohortTitle: { de: 'Kohortenbildung', en: 'Cohort Builder' },
  cohortSubtitle: {
    de: 'Filterkriterien definieren und Kohorten bilden',
    en: 'Define filter criteria and build cohorts',
  },
  savedSearches: { de: 'Gespeicherte Suchen', en: 'Saved Searches' },
  savedSearchesHint: {
    de: 'Gespeicherte Kohorten anzeigen und laden',
    en: 'Show and load saved cohorts',
  },
  savedSearchLoad: { de: 'Kohorte „{0}“ laden', en: 'Load cohort “{0}”' },
  savedSearchLoaded: { de: 'Geladene Kohorte: {0}', en: 'Loaded cohort: {0}' },
  savedSearchDefs: {
    de: 'Gespeicherte Suchdefinitionen',
    en: 'Saved Search Definitions',
  },
  filterCriteria: { de: 'Filterkriterien', en: 'Filter Criteria' },
  diagnosisAMD: {
    de: 'AMD (Altersbedingte Makuladegeneration)',
    en: 'AMD (Age-related Macular Degeneration)',
  },
  diagnosisDR: { de: 'Diabetische Retinopathie', en: 'Diabetic Retinopathy' },
  centers: { de: 'Zentren', en: 'Centers' },
  ageYears: { de: 'Alter (Jahre)', en: 'Age (Years)' },
  visusDecimal: { de: 'Visus (0.0 \u2013 1.0)', en: 'Visual acuity (0.0 \u2013 1.0)' },
  retinalThickness: { de: 'Netzhautdicke (µm)', en: 'Retinal Thickness (µm)' },
  searchNamePlaceholder: { de: 'z.B. AMD Kohorte 2026', en: 'e.g. AMD Cohort 2026' },
  saveCohortLabel: { de: 'Aktuelle Filter speichern', en: 'Save current filters' },
  cohortSaveSearch: { de: 'Kohorte speichern', en: 'Save cohort' },
  cohortSplitIntoSubcohort: { de: 'Als Unterkohorte aufteilen', en: 'Split into subcohort' },
  // C3 — bulk "Kohorte aufteilen" split wizard
  cohortSplitBulk: { de: 'Kohorte aufteilen', en: 'Split cohort' },
  cohortSplitTitle: { de: 'Kohorte aufteilen', en: 'Split cohort' },
  cohortSplitDesc: {
    de: 'Erzeugt in einem Schritt mehrere Unterkohorten ({parent}:…) zum Vergleich.',
    en: 'Generates several sub-cohorts ({parent}:…) in one step for comparison.',
  },
  cohortSplitParent: { de: 'Übergeordnete Kohorte', en: 'Parent cohort' },
  cohortSplitAttribute: { de: 'Aufteilen nach', en: 'Split by' },
  cohortSplitAttrGender: { de: 'Geschlecht', en: 'Gender' },
  cohortSplitAttrDiagnosis: { de: 'Diagnose', en: 'Diagnosis' },
  cohortSplitAttrCenter: { de: 'Zentrum', en: 'Center' },
  cohortSplitAttrAge: { de: 'Alter', en: 'Age' },
  cohortSplitAttrVisus: { de: 'Visus', en: 'Visual acuity' },
  cohortSplitAttrCrt: { de: 'Netzhautdicke (CRT)', en: 'Retinal thickness (CRT)' },
  cohortSplitMode: { de: 'Bereichsmodus', en: 'Range mode' },
  cohortSplitModeCutpoints: { de: 'Eigene Grenzwerte', en: 'Custom cut points' },
  cohortSplitModeQuantile: { de: 'Quantile (gleich große Gruppen)', en: 'Quantiles (equal-size groups)' },
  cohortSplitCutpointsLabel: { de: 'Grenzwerte (kommagetrennt)', en: 'Cut points (comma-separated)' },
  cohortSplitCutpointsHint: { de: 'z. B. 50, 70 → < 50, 50–70, ≥ 70', en: 'e.g. 50, 70 → < 50, 50–70, ≥ 70' },
  cohortSplitGroupsLabel: { de: 'Anzahl Gruppen', en: 'Number of groups' },
  cohortSplitPreview: { de: 'Vorschau', en: 'Preview' },
  cohortSplitPreviewEmpty: { de: 'Keine Gruppen — bitte Eingaben prüfen.', en: 'No groups — please check your inputs.' },
  cohortSplitPreviewSkipped: { de: '{n} leere Gruppe(n) werden übersprungen.', en: '{n} empty group(s) will be skipped.' },
  cohortSplitPatientsSuffix: { de: 'Fälle', en: 'cases' },
  cohortSplitConfirm: { de: 'Unterkohorten erstellen', en: 'Create sub-cohorts' },
  cohortSplitCancel: { de: 'Abbrechen', en: 'Cancel' },
  cohortSplitError: { de: 'Aufteilen nicht möglich', en: 'Cannot split' },
  cohortSplitNeedTwo: { de: 'Mindestens zwei nicht-leere Gruppen erforderlich.', en: 'At least two non-empty groups are required.' },
  cohortSplitCompareNote: { de: 'Nur die ersten 4 Unterkohorten werden im Vergleich geöffnet.', en: 'Only the first 4 sub-cohorts open in compare.' },
  cohortSplitNoParent: { de: 'Bitte zuerst eine Kohorte speichern.', en: 'Save a cohort first.' },
  cohortNameTooManyColons: { de: 'Name darf nur einen Doppelpunkt enthalten', en: 'Name must contain at most one colon' },
  cohortNameEmptyParent: { de: 'Übergeordneter Name darf nicht leer sein', en: 'Parent name must not be empty' },
  cohortNameEmptySub: { de: 'Unterkohortenname darf nicht leer sein', en: 'Subcohort name must not be empty' },
  cohortNameDuplicate: { de: 'Dieser Name ist bereits vergeben', en: 'This name is already in use' },
  cohortNameOrphanWarning: { de: 'Übergeordnete Kohorte nicht gefunden – Speichern trotzdem möglich', en: 'Parent cohort not found – you can still save' },
  cohortTreeExpandGroup: { de: 'Untergruppe einblenden', en: 'Expand group' },
  cohortTreeCollapseGroup: { de: 'Untergruppe ausblenden', en: 'Collapse group' },
  cohortTreeSubcohortOf: { de: 'Unterkohorte von {parent}', en: 'Subcohort of {parent}' },
  cohortCases: { de: 'Kohorte', en: 'Cohort' },
  totalCases: { de: 'Gesamtfällen', en: 'total cases' },
  of: { de: 'von', en: 'of' },
  analyzeCohort: { de: 'Kohorte analysieren', en: 'Analyze Cohort' },
  pseudonym: { de: 'Pseudonym', en: 'Pseudonym' },
  visus: { de: 'Visus', en: 'Visual acuity' },
  execute: { de: 'Ausführen', en: 'Execute' },
  detailedView: { de: 'Detailansicht', en: 'Detailed view' },
  summaryView: { de: 'Zusammenfassung', en: 'Summary' },
  cohortSummaryAgeRange: { de: 'Altersbereich', en: 'Age range' },
  cohortSummaryVisusRange: { de: 'Visusbereich', en: 'Visual acuity range' },
  cohortSummaryCenters: { de: 'Zentren', en: 'Centers' },
  cohortSummaryNoData: { de: 'Keine Fälle ausgewählt', en: 'No cases selected' },
  // Z0-P01 Q1: localised filter summary (summarizeCohortFilter) — '{n}' is the count.
  cohortFilterSummarySubtype: { de: 'Subtyp', en: 'Subtype' },
  cohortFilterSummaryCentersCount: { de: '{n} Zentren', en: '{n} centers' },
  cohortFilterSummarySide: { de: 'Seite', en: 'Side' },
  cohortFilterSummaryComorbidity: { de: 'Komorbidität', en: 'Comorbidity' },
  cohortFilterSummaryMedications: { de: '{n} Medikamente', en: '{n} medications' },
  cohortFilterSummaryFlagged: { de: '{n} Fälle markiert', en: '{n} cases flagged' },
  yearsShort: { de: 'J.', en: 'yr' },

  // Analysis page
  analysisTitle: { de: 'Kohortenanalyse', en: 'Cohort Analysis' },
  analysisTabAggregate: { de: 'Aggregiert', en: 'Aggregate' },
  analysisTabTrajectories: { de: 'Verläufe', en: 'Trajectories' },
  casesInCohort: { de: 'Fälle in der aktuellen Kohorte', en: 'cases in current cohort' },
  analysisPatientCount: { de: '{count} Patient:innen', en: '{count} patients' },
  // AT-M-016: critical by CRT, Visus or IOD — the label names no single metric.
  casesWithCritical: { de: 'Fälle mit kritischen Werten', en: 'cases with critical values' },
  // Z0-P09: list behind the critical-value count; AT-M-016: per-metric breakdown in the form of the case-view badge.
  criticalCasesTitle: { de: 'Fälle mit kritischen Werten', en: 'Cases with critical values' },
  criticalCasesCrtCount: { de: '{0}× CRT > {threshold} µm', en: '{0}× CRT > {threshold} µm' },
  criticalCasesVisusCount: { de: '{0}× Visus < {threshold}', en: '{0}× visual acuity < {threshold}' },
  criticalCasesIopCount: { de: '{0}× IOD > {threshold} mmHg', en: '{0}× IOP > {threshold} mmHg' },
  centerDistribution: { de: 'Verteilung über Zentren', en: 'Distribution across Centers' },
  diagnosisDistribution: { de: 'Diagnoseverteilung', en: 'Diagnosis Distribution' },
  diagnosisHoverHint: { de: 'Fahren Sie mit der Maus über einen Balken, um die vollständige Diagnose und die Fallzahl anzuzeigen.', en: 'Hover over a bar to see the full diagnosis name and the number of cases.' },
  diagnosisLegendAriaLabel: { de: 'Diagnoselegende mit Abkürzungen und vollständigen Namen', en: 'Diagnosis legend with abbreviations and full names' },
  visusTrend: {
    de: 'Visus im zeitlichen Verlauf (Mittelwert)',
    en: 'Visual acuity over Time (Mean)',
  },
  crtDistribution: {
    de: 'Netzhautdicke (CRT) Verteilung',
    en: 'Retinal Thickness (CRT) Distribution',
  },
  ageVsVisus: {
    de: 'Alter vs. Visus (letzter Messwert)',
    en: 'Age vs. Visual acuity (latest measurement)',
  },
  meanVisus: { de: 'Mittlerer Visus', en: 'Mean Visual acuity' },
  measurements: { de: 'Messungen', en: 'Measurements' },
  quarter: { de: 'Quartal', en: 'Quarter' },

  // Case detail page
  caseNotFound: { de: 'Fall nicht gefunden.', en: 'Case not found.' },
  visusAndCrt: {
    de: 'Visusverlauf und Netzhautdicke (CRT)',
    en: 'Visual acuity and Retinal Thickness (CRT)',
  },
  critical: { de: 'Kritisch', en: 'Critical' },
  intravitreal: {
    de: 'Intravitreale Injektionen',
    en: 'Intravitreal Injections',
  },
  noInjections: {
    de: 'Keine Injektionen dokumentiert.',
    en: 'No injections documented.',
  },
  intravitralInjection: { de: 'Intravitreale Injektion', en: 'Intravitreal Injection' },
  treatmentTimeline: { de: 'Behandlungsverlauf', en: 'Treatment Timeline' },
  medication: { de: 'Medikation', en: 'Medication' },
  noMedication: { de: 'Keine Medikation dokumentiert.', en: 'No medication documented.' },
  medicationActive: { de: 'Aktiv', en: 'Active' },
  medicationEnded: { de: 'Beendet', en: 'Ended' },
  medicationSince: { de: 'seit', en: 'since' },
  medicationUntil: { de: 'bis', en: 'until' },
  medicationSwitch: { de: 'Präparatwechsel', en: 'Medication Switch' },

  // Clinical detail display (K05)
  affectedEye: { de: 'Betroffenes Auge', en: 'Affected Eye' },
  rightEye: { de: 'Rechtes Auge (OD)', en: 'Right Eye (OD)' },
  leftEye: { de: 'Linkes Auge (OS)', en: 'Left Eye (OS)' },
  iop: { de: 'Augeninnendruck (IOD)', en: 'Intraocular Pressure (IOP)' },
  iopUnit: { de: 'mmHg', en: 'mmHg' },
  measurementMethod: { de: 'Messmethode', en: 'Measurement Method' },
  refraction: { de: 'Refraktion', en: 'Refraction' },
  sphere: { de: 'Sphäre', en: 'Sphere' },
  cylinder: { de: 'Zylinder', en: 'Cylinder' },
  axis: { de: 'Achse', en: 'Axis' },
  hba1c: { de: 'HbA1c', en: 'HbA1c' },
  diabetesType: { de: 'Diabetestyp', en: 'Diabetes Type' },
  diabetesSince: { de: 'Diabetes seit', en: 'Diabetes since' },
  anamnesis: { de: 'Anamnese', en: 'Anamnesis' },
  ophthalmicAnamnesis: { de: 'Ophthalmologisch', en: 'Ophthalmic' },
  nonOphthalmicAnamnesis: { de: 'Nicht-ophthalmologisch', en: 'Non-ophthalmic' },
  anteriorSegment: { de: 'Vorderer Augenabschnitt', en: 'Anterior Segment' },
  posteriorSegment: { de: 'Hinterer Augenabschnitt', en: 'Posterior Segment' },
  findings: { de: 'Befunde', en: 'Findings' },
  treatmentIndication: { de: 'Behandlungsindikation', en: 'Treatment Indication' },
  adverseEvents: { de: 'Unerwünschte Ereignisse', en: 'Adverse Events' },
  noAdverseEvents: { de: 'Keine unerwünschten Ereignisse', en: 'No adverse events' },
  baselineChange: {
    de: 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)',
    en: 'Change in visual acuity and CRT from baseline (first measurement of each)',
  },
  noFindings: { de: 'Keine Befunde', en: 'No findings' },
  noAnamnesis: { de: 'Keine Anamnese dokumentiert', en: 'No anamnesis documented' },
  clinicalParameters: { de: 'Klinische Parameter', en: 'Clinical Parameters' },

  // OCT Viewer
  octTitle: { de: 'OCT-Aufnahmen', en: 'OCT Images' },
  octNoImages: {
    de: 'Keine OCT-Aufnahmen verfügbar.',
    en: 'No OCT images available.',
  },
  octCompare: { de: 'Vergleich', en: 'Compare' },
  octZoomIn: { de: 'Vergrößern', en: 'Zoom In' },
  octZoomOut: { de: 'Verkleinern', en: 'Zoom Out' },
  octFullscreen: { de: 'Vollbild', en: 'Fullscreen' },
  octImageUnavailable: { de: 'Bild nicht verfügbar', en: 'Image not available' },
  octAttribution: {
    de: 'OCT-Bilder: OCTID — Optical Coherence Tomography Image Retinal Database, University of Waterloo (doi:10.5683/SP/YEM3RA, doi:10.5683/SP/FLGZZE). CC BY 4.0.',
    en: 'OCT images: OCTID — Optical Coherence Tomography Image Retinal Database, University of Waterloo (doi:10.5683/SP/YEM3RA, doi:10.5683/SP/FLGZZE). CC BY 4.0.',
  },

  // Quality page
  qualityTitle: { de: 'Datenqualitätsprüfung', en: 'Data Quality Review' },
  qualitySubtitle: {
    de: 'Fälle prüfen, Fehler kennzeichnen und Prüfstatus verfolgen',
    en: 'Review cases, flag errors, and track review status',
  },
  unchecked: { de: 'Ungeprüft', en: 'Unchecked' },
  inProgress: { de: 'In Bearbeitung', en: 'In Progress' },
  reviewed: { de: 'Geprüft', en: 'Reviewed' },
  selectCaseToReview: {
    de: 'Fall auswählen, um Datenqualität zu prüfen',
    en: 'Select a case to review data quality',
  },
  fullCaseView: { de: 'Vollständige Fallansicht', en: 'Full Case View' },
  fullCaseViewHint: {
    de: 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen',
    en: 'Open the case view with trajectories and comparison with a cohort',
  },
  fullCaseViewCompareHint: {
    de: 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.',
    en: 'In the full case view you can compare this case with a cohort.',
  },
  anomalousValues: { de: 'Auffällige Werte', en: 'Anomalous Values' },
  reportError: { de: 'Fehler melden', en: 'Report Error' },
  valuesToReview: { de: 'Zu prüfende Messwerte', en: 'Values to Review' },
  parameter: { de: 'Parameter', en: 'Parameter' },
  date: { de: 'Datum', en: 'Date' },
  value: { de: 'Wert', en: 'Value' },
  action: { de: 'Aktion', en: 'Action' },
  annotation: { de: 'Annotation', en: 'Annotation' },
  // --- v1.17 WS-4 (L9): quality-review case table — restore the Status column
  // header and add a SEPARATE "Annotation" column on the right carrying the per-row
  // flag/anomaly content. annotationNone is the em-dash placeholder for rows with no
  // annotation. (the `annotation` and `status` keys above are reused for the headers.)
  annotationNone: { de: '—', en: '—' },
  reviewResults: { de: 'Prüfergebnisse', en: 'Review Results' },
  reportedBy: { de: 'gemeldet von', en: 'reported by' },
  flagErrorTitle: { de: 'Fehler kennzeichnen', en: 'Flag Error' },
  errorType: { de: 'Fehlerart', en: 'Error Type' },
  selectErrorType: { de: 'Bitte auswählen...', en: 'Please select...' },
  errorImplausible: { de: 'Unplausibler Wert', en: 'Implausible Value' },
  errorMissing: { de: 'Fehlender Wert', en: 'Missing Value' },
  errorDuplicate: { de: 'Duplikat', en: 'Duplicate' },
  errorFormat: { de: 'Formatfehler', en: 'Format Error' },
  errorOther: { de: 'Sonstiger Fehler', en: 'Other Error' },
  statusOpen: { de: 'Offen', en: 'Open' },
  statusAcknowledged: { de: 'Bestätigt', en: 'Acknowledged' },
  statusResolved: { de: 'Behoben', en: 'Resolved' },
  // C1 — quality case-review rework: verdict vocabulary + tooltips
  statusConfirmed: { de: 'bestätigt', en: 'Confirmed' },
  statusAnomalous: { de: 'auffällig', en: 'Anomalous' },
  statusMissing: { de: 'fehlt', en: 'Missing' },
  tipStatusOpen: { de: 'Noch nicht geprüft.', en: 'Not yet reviewed.' },
  tipStatusConfirmed: {
    de: 'Wert wurde als korrekt bestätigt.',
    en: 'Value confirmed as correct.',
  },
  tipStatusAnomalous: {
    de: 'Vom System als auffällig erkannt (Schwellenwert über-/unterschritten oder Wert fehlt) – noch nicht beurteilt.',
    en: 'Detected as anomalous by the system (threshold exceeded/undershot or value missing) – not yet dispositioned.',
  },
  tipStatusResolved: {
    de: 'Im Quellsystem korrigiert – der Wert wurde direkt im Quell-EHR berichtigt. Der Demonstrator selbst ändert keine Daten.',
    en: 'Corrected upstream – the value was fixed directly in the source EHR. The demonstrator itself does not change any data.',
  },
  confirmValue: { de: 'Bestätigen', en: 'Confirm' },
  // Z0-P24: effect and per-user scope of the confirmation (C16 a, Q12 a).
  confirmValueHint: {
    de: 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.',
    en: 'Marks this measurement as checked and correct. The mark applies to your user account only. The data in the source system are not changed.',
  },
  // J6b: the "Behoben" action was removed; its button labels (correctedUpstream /
  // correctedUpstreamShort) are gone. correctedUpstreamNote + logCorrectedUpstream
  // are KEPT — pre-existing resolved rows/log entries still render them.
  correctedUpstreamNote: {
    de: 'im Quellsystem korrigiert — Wert im Quell-EHR berichtigt',
    en: 'corrected upstream — value fixed in the source EHR',
  },
  resetStatus: { de: 'Zurücksetzen', en: 'Reset' },
  confirmAllVisible: {
    de: 'Alle sichtbaren (unbeurteilten, unauffälligen) als bestätigt',
    en: 'Confirm all visible (un-judged, non-anomalous)',
  },
  filterAll: { de: 'Alle', en: 'All' },
  filterOnlyAnomalies: { de: 'Nur auffällige', en: 'Anomalies only' },
  filterOnlyOpen: { de: 'Offen', en: 'Open' },
  reviewProgress: { de: 'Fortschritt', en: 'Progress' },
  reviewProgressJudged: { de: 'beurteilt', en: 'judged' },
  caseStatusAndLog: { de: 'Fallstatus & Prüfprotokoll', en: 'Case status & review log' },
  reviewLogEntries: { de: 'Einträge', en: 'entries' },
  reviewLogReadonlyNote: {
    de: 'Nur-Lese-Protokoll. Beurteilung erfolgt ausschließlich oben in der Messwert-Liste.',
    en: 'Read-only log. Dispositioning happens only in the measurements list above.',
  },
  logConfirmed: { de: 'als korrekt bestätigt', en: 'confirmed as correct' },
  logCorrectedUpstream: { de: 'im Quellsystem korrigiert', en: 'corrected upstream' },
  logFlagged: { de: 'als Fehler markiert', en: 'flagged as error' },
  status: { de: 'Status', en: 'Status' },
  crtAnomaly: { de: 'CRT > 400 µm', en: 'CRT > 400 µm' },
  visusAnomaly: { de: 'Visus < 0.1', en: 'Visual acuity < 0.1' },
  visusJump: { de: 'Sprung > 0.3', en: 'Jump > 0.3' },

  // Admin page
  navAdmin: { de: 'Verwaltung', en: 'Administration' },
  adminTitle: { de: 'Nutzerverwaltung', en: 'User Management' },
  adminSubtitle: {
    de: 'Nutzerkonten anlegen und entfernen',
    en: 'Create and remove user accounts',
  },
  adminUsers: { de: 'Registrierte Nutzer', en: 'Registered Users' },
  adminAddUser: { de: 'Nutzer anlegen', en: 'Add User' },
  adminRole: { de: 'Rolle', en: 'Role' },
  adminCreated: { de: 'Angelegt', en: 'Created' },
  adminNoDelete: {
    de: 'Eigenes Konto kann nicht gelöscht werden.',
    en: 'Cannot delete your own account.',
  },
  adminResearcher: { de: 'Forscher', en: 'Researcher' },
  adminAdminRole: { de: 'Administrator', en: 'Administrator' },
  adminOnlyHint: {
    de: 'Diese Seite ist nur für Administratoren zugänglich.',
    en: 'This page is only accessible to administrators.',
  },
  adminLastLogin: { de: 'Letzte Anmeldung', en: 'Last Login' },
  adminUsersCount: { de: 'Nutzer', en: 'users' },
  adminSearchPlaceholder: { de: 'Nutzer suchen…', en: 'Search users…' },
  adminFilterAllRoles: { de: 'Alle Rollen', en: 'All roles' },
  adminFilterAllCenters: { de: 'Alle Zentren', en: 'All centers' },
  adminAssignCenters: { de: 'Zentren zuweisen', en: 'Assign Centers' },
  adminAssignedCenters: { de: 'Zugewiesene Zentren', en: 'Assigned Centers' },

  // Roles (K10 N10.01)
  roleAdmin: { de: 'IT-Administrator', en: 'IT Administrator' },
  roleResearcher: { de: 'Forscher/in', en: 'Researcher' },
  roleEpidemiologist: { de: 'Epidemiolog/in', en: 'Epidemiologist' },
  roleClinician: { de: 'Kliniker/in', en: 'Clinician' },
  roleDataManager: { de: 'DIZ Data Manager', en: 'DIZ Data Manager' },
  roleClinicLead: { de: 'Klinikleitung', en: 'Clinic Lead' },

  adminFirstName: { de: 'Vorname', en: 'First Name' },
  adminLastName: { de: 'Nachname', en: 'Last Name' },
  adminFullName: { de: 'Name', en: 'Name' },
  /** UMGMT-03: activation checkbox label in the edit dialog */
  adminUserActive: { de: 'Aktiv', en: 'Active' },
  /** UMGMT-03: muted badge shown next to username of inactive users */
  adminUserInactiveBadge: { de: 'inaktiv', en: 'inactive' },

  // Dataset download (K08 N08.01)
  downloadDataset: { de: 'Datensatz herunterladen', en: 'Download Dataset' },
  downloadCsv: { de: 'Als CSV', en: 'As CSV' },
  downloadJson: { de: 'Als JSON', en: 'As JSON' },
  downloadHint: { de: 'Aktuelle Kohorte exportieren', en: 'Export current cohort' },

  // Settings page (K06 N06.01/N06.04)
  navSettings: { de: 'Einstellungen', en: 'Settings' },
  settingsTitle: { de: 'Einstellungen', en: 'Settings' },
  settingsSubtitle: { de: 'Systemparameter konfigurieren', en: 'Configure system parameters' },
  settingsTherapy: { de: 'Therapieunterbrechung', en: 'Therapy Discontinuation' },
  settingsInterrupterDays: { de: 'Therapieunterbrecher-Schwellenwert (Tage)', en: 'Therapy interrupter threshold (days)' },
  settingsBreakerDays: { de: 'Therapieabbrecher-Schwellenwert (Tage)', en: 'Therapy breaker threshold (days)' },
  settingsInterrupterHint: { de: 'Patienten mit einer Behandlungspause > t Tage werden als Unterbrecher gekennzeichnet.', en: 'Patients with a treatment gap > t days are marked as interrupters.' },
  settingsBreakerHint: { de: 'Patienten mit einer Behandlungspause > t\' Tage werden als Abbrecher gekennzeichnet.', en: 'Patients with a treatment gap > t\' days are marked as breakers.' },
  settingsSaved: { de: 'Einstellungen gespeichert', en: 'Settings saved' },
  settingsSaveError: { de: 'Einstellungen konnten nicht gespeichert werden', en: 'Failed to save settings' },
  settingsReset: { de: 'Auf Standardwerte zurücksetzen', en: 'Reset to defaults' },
  settingsValidationError: { de: 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.', en: 'Interrupter threshold must be less than breaker threshold.' },
  settingsDataSource: { de: 'Datenquelle', en: 'Data Source' },
  settingsDataSourceLocal: { de: 'Lokale Dateien', en: 'Local Files' },
  settingsDataSourceBlaze: { de: 'FHIR-Server (Blaze)', en: 'FHIR Server (Blaze)' },
  settingsDataSourceUrl: { de: 'FHIR-Server URL', en: 'FHIR Server URL' },
  settingsTestConnection: { de: 'Verbindung testen', en: 'Test Connection' },
  settingsConnectionOk: { de: 'Verbindung erfolgreich', en: 'Connection successful' },
  settingsConnectionFailed: { de: 'Verbindung fehlgeschlagen', en: 'Connection failed' },

  // Audit page
  navAudit: { de: 'Protokoll', en: 'Audit Log' },
  auditTitle: { de: 'Zugriffsprotokoll', en: 'Access Audit Log' },
  auditSubtitle: {
    de: 'Alle Zugriffe und Aktionen werden protokolliert',
    en: 'All access and actions are logged',
  },
  auditUser: { de: 'Nutzer', en: 'User' },
  auditAction: { de: 'Aktion', en: 'Action' },
  auditDetail: { de: 'Detail', en: 'Detail' },
  auditTime: { de: 'Zeitpunkt', en: 'Time' },
  auditClear: { de: 'Protokoll löschen', en: 'Clear Log' },
  auditEmpty: { de: 'Keine Protokolleinträge vorhanden.', en: 'No audit entries.' },
  auditEntries: { de: 'Einträge', en: 'entries' },
  auditMethod: { de: 'Methode', en: 'Method' },
  auditPath: { de: 'Pfad', en: 'Path' },
  auditStatus: { de: 'Status', en: 'Status' },
  auditExportJson: { de: 'JSON exportieren', en: 'Export JSON' },

  // Exclusion
  excludeFromAnalysis: { de: 'Von Analysen ausschließen', en: 'Exclude from analyses' },
  // Z0-P24: effect and per-user scope of the exclusion (C16 a, Q12 a).
  excludeFromAnalysisHint: {
    de: 'Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen über „In Analysen einschließen“.',
    en: 'This case will no longer be included in your cohort analyses. The exclusion applies to your user account only and can be undone at any time via “Include in analyses”.',
  },
  includeInAnalysis: { de: 'In Analysen einschließen', en: 'Include in analyses' },
  excludedCase: { de: 'Ausgeschlossen', en: 'Excluded' },
  excludedCasesCount: { de: 'Ausgeschlossene Fälle', en: 'Excluded Cases' },

  // Therapy discontinuation
  therapyDiscontinuation: { de: 'Therapieabbruch/-unterbrechung', en: 'Therapy Discontinuation' },
  therapyBreaker: { de: 'Therapieabbrecher', en: 'Therapy Discontinuer' },
  therapyInterrupter: { de: 'Therapieunterbrecher', en: 'Therapy Interrupter' },
  therapyActive: { de: 'Aktiv', en: 'Active' },
  therapyGapDays: { de: 'Tage ohne Behandlung', en: 'Days without treatment' },
  therapyFilterLabel: { de: 'Therapiestatus', en: 'Therapy Status' },

  // Missing data
  missingData: { de: 'Fehlende Daten', en: 'Missing Data' },
  missingVisus: { de: 'Kein Visus dokumentiert', en: 'No visual acuity documented' },
  missingCrt: { de: 'Keine CRT dokumentiert', en: 'No CRT documented' },
  missingInjections: { de: 'Keine Injektionen dokumentiert', en: 'No injections documented' },

  // Quality parameter selection (QUAL-021, 40-02) — cohort save flow checklist
  qualityParamsLabel: { de: 'Qualitätsprüfungen für diese Kohorte', en: 'Quality checks for this cohort' },
  qualityParamsHint: { de: 'Nur ausgewählte Prüfungen werden für diese Kohorte ausgewertet.', en: 'Only selected checks will be evaluated for this cohort.' },
  // C2: explanatory hint shown where the checklist now lives (Datenqualität tab). NF: "what they do" was unclear.
  qualityParamsDescription: {
    de: 'Diese Prüfungen markieren mögliche Datenqualitätsprobleme (z. B. fehlende Messwerte oder kritische Werte) in den Fällen der ausgewählten Kohorte. Nur angehakte Prüfungen werden ausgewertet; die Auswahl wird mit der Kohorte gespeichert.',
    en: 'These checks flag possible data-quality issues (e.g. missing measurements or critical values) in the selected cohort’s cases. Only ticked checks are evaluated; the selection is stored with the cohort.',
  },
  qualityParamsSelectCohortHint: {
    de: 'Wählen Sie oben eine Kohorte, um deren Qualitätsprüfungen zu konfigurieren.',
    en: 'Select a cohort above to configure its quality checks.',
  },
  // Per-check labels — reuse existing keys: missingVisus, missingCrt, missingInjections, crtAnomaly, visusAnomaly, visusJump
  // New key only for crtCritical / visusCritical (canonical key names differ from existing crtAnomaly / visusAnomaly)
  crtCritical: { de: 'CRT > 400 µm (kritisch)', en: 'CRT > 400 µm (critical)' },
  visusCritical: { de: 'Visus < 0.1 (kritisch)', en: 'Visual acuity < 0.1 (critical)' },

  // Quality cohort scope selector (QUAL-020, 40-03)
  qualityCohortScopeLabel: { de: 'Kohorte', en: 'Cohort' },
  qualityCohortScopeAll: { de: 'Alle Fälle', en: 'All cases' },

  // Quality time-range filter + population label (QUAL-022, QUAL-023, 41-02)
  qualityPopulationLabel: { de: 'Grundgesamtheit', en: 'Population' },
  qualityOfTotal: { de: 'von', en: 'of' },

  // Quality search & filter
  qualitySearchPlaceholder: { de: 'Pseudonym suchen...', en: 'Search pseudonym...' },
  qualityFilterStatus: { de: 'Prüfstatus', en: 'Review Status' },
  qualityFilterCenter: { de: 'Zentrum', en: 'Center' },
  qualityFilterTherapy: { de: 'Therapiestatus', en: 'Therapy Status' },
  qualityFilterAll: { de: 'Alle', en: 'All' },
  qualityFilterCrt: { de: 'CRT-Wert', en: 'CRT Value' },
  qualityFilterCrtImplausible: { de: 'Unplausibel (> 400 µm)', en: 'Implausible (> 400 µm)' },
  qualityShowExcluded: { de: 'Ausgeschlossene anzeigen', en: 'Show excluded' },
  qualityFilterCentersAll: { de: 'Alle Zentren', en: 'All centers' },
  qualityFilterCentersClear: { de: 'Zurücksetzen', en: 'Clear' },
  qualityFilteredCount: { de: 'gefiltert', en: 'filtered' },

  // Sort
  sortByDate: { de: 'Nach Datum', en: 'By Date' },
  sortByName: { de: 'Nach Name', en: 'By Name' },

  // Inactivity warning
  inactivityWarning: {
    de: 'Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben.',
    en: 'You will be logged out shortly due to inactivity. Move the mouse to stay logged in.',
  },
  // AUTHCFG-02 — live countdown in the inactivity banner (seconds mm:ss)
  inactivityCountdown: {
    de: 'Automatische Abmeldung in {0}',
    en: 'Auto-logout in {0}',
  },
  // AUTHCFG-01 — remaining login attempts after a bad-password failure
  loginAttemptsRemaining: {
    de: 'Noch {0} Versuch(e) übrig.',
    en: '{0} attempt(s) remaining.',
  },
  // AUTHCFG-01 — live lockout countdown on login page
  loginLockoutCountdown: {
    de: 'Konto gesperrt. Bitte warten Sie {0}.',
    en: 'Account locked. Please wait {0}.',
  },

  // Audit action labels (translated for display)
  audit_action_login: { de: 'Anmeldung', en: 'Login' },
  audit_action_logout: { de: 'Abmeldung', en: 'Logout' },
  audit_action_refresh: { de: 'Token erneuert', en: 'Token refreshed' },
  audit_action_auto_logout: { de: 'Auto-Abmeldung', en: 'Auto Logout' },
  audit_action_view_landing: { de: 'Startseite', en: 'Landing Page' },
  audit_action_view_cohort: { de: 'Kohortenbildung', en: 'Cohort Builder' },
  audit_action_view_analysis: { de: 'Analyse', en: 'Analysis' },
  audit_action_view_case: { de: 'Fallansicht', en: 'Case View' },
  audit_action_view_quality: { de: 'Qualitätsprüfung', en: 'Quality Review' },
  audit_action_view_admin: { de: 'Administration', en: 'Administration' },
  audit_action_view_audit: { de: 'Audit-Log', en: 'Audit Log' },
  audit_action_save_search: { de: 'Suche gespeichert', en: 'Search Saved' },
  audit_action_delete_search: { de: 'Suche gelöscht', en: 'Search Deleted' },
  audit_action_flag_error: { de: 'Fehler gemeldet', en: 'Error Flagged' },
  audit_action_update_flag: { de: 'Flag aktualisiert', en: 'Flag Updated' },
  audit_action_exclude_case: { de: 'Fall ausgeschlossen', en: 'Case Excluded' },
  audit_action_include_case: { de: 'Fall eingeschlossen', en: 'Case Included' },
  audit_action_create_user: { de: 'Nutzer angelegt', en: 'User Created' },
  audit_action_delete_user: { de: 'Nutzer entfernt', en: 'User Deleted' },
  audit_action_update_settings: { de: 'Einstellungen geändert', en: 'Settings Updated' },
  audit_action_view_settings: { de: 'Einstellungen', en: 'Settings' },
  audit_action_view_doc_quality: { de: 'Dokumentationsqualität', en: 'Documentation Quality' },
  audit_action_export_data: { de: 'Datenexport', en: 'Data Export' },
  audit_action_data_access: { de: 'Datenzugriff', en: 'Data Access' },
  audit_action_unknown: { de: 'Sonstige Aktion', en: 'Other Action' },

  // Audit detail messages (with {0}, {1} placeholders)
  audit_detail_login: { de: 'Anmeldung als {0}', en: 'Logged in as {0}' },
  audit_detail_logout: { de: 'Aktive Abmeldung', en: 'Active logout' },
  audit_detail_auto_logout: { de: 'Automatische Abmeldung nach Inaktivität', en: 'Automatic logout due to inactivity' },
  audit_detail_view_landing: { de: 'Startseite geöffnet', en: 'Opened landing page' },
  audit_detail_view_cohort: { de: 'Kohortenbildung geöffnet', en: 'Opened cohort builder' },
  audit_detail_view_analysis: { de: 'Analyse geöffnet', en: 'Opened analysis page' },
  audit_detail_view_case: { de: 'Fall {0} geöffnet', en: 'Opened case {0}' },
  audit_detail_view_quality: { de: 'Qualitätsprüfung geöffnet', en: 'Opened quality review' },
  audit_detail_view_admin: { de: 'Administration geöffnet', en: 'Opened administration' },
  audit_detail_view_audit: { de: 'Audit-Log geöffnet', en: 'Opened audit log' },
  audit_detail_flag_error: { de: 'Fehler gemeldet: {0}', en: 'Error flagged: {0}' },
  audit_detail_update_flag: { de: 'Flag-Status geändert: {0}', en: 'Flag status changed: {0}' },
  audit_detail_exclude_case: { de: 'Fall {0} von Analysen ausgeschlossen', en: 'Case {0} excluded from analyses' },
  audit_detail_include_case: { de: 'Fall {0} in Analysen eingeschlossen', en: 'Case {0} included in analyses' },
  audit_detail_create_user: { de: 'Nutzer angelegt: {0}', en: 'User created: {0}' },
  audit_detail_delete_user: { de: 'Nutzer entfernt: {0}', en: 'User deleted: {0}' },

  // Audit page filter & export
  auditFilterTime: { de: 'Zeitraum', en: 'Time Range' },
  auditFilterType: { de: 'Ereignistyp', en: 'Event Type' },
  auditFilterAll: { de: 'Alle', en: 'All' },
  auditExportCsv: { de: 'CSV exportieren', en: 'Export CSV' },
  auditToday: { de: 'Heute', en: 'Today' },
  auditLast7Days: { de: 'Letzte 7 Tage', en: 'Last 7 days' },
  auditLast30Days: { de: 'Letzte 30 Tage', en: 'Last 30 days' },
  auditAllTime: { de: 'Gesamter Zeitraum', en: 'All time' },
  auditCategoryAuth: { de: 'Authentifizierung', en: 'Authentication' },
  auditCategoryView: { de: 'Seitenaufrufe', en: 'Page Views' },
  auditCategoryQuality: { de: 'Qualitätsprüfung', en: 'Quality Review' },
  auditCategoryAdmin: { de: 'Administration', en: 'Administration' },
  auditFilteredOf: { de: 'von', en: 'of' },
  auditRefresh: { de: 'Aktualisieren', en: 'Refresh' },

  // Quality review actions
  markAsReviewed: { de: 'Als geprüft markieren', en: 'Mark as reviewed' },
  unmarkReviewed: { de: 'Prüfung aufheben', en: 'Unmark reviewed' },
  exportCsv: { de: 'CSV exportieren', en: 'Export CSV' },
  audit_detail_mark_reviewed: { de: 'Fall {0} als geprüft markiert', en: 'Case {0} marked as reviewed' },
  audit_detail_unmark_reviewed: { de: 'Prüfung für Fall {0} aufgehoben', en: 'Review status removed for case {0}' },

  // Documentation Quality page (K07 / RE-EM-K07)
  navDocQuality: { de: 'Dokumentationsqualität', en: 'Documentation Quality' },
  docQualityTitle: { de: 'Dokumentationsqualität', en: 'Documentation Quality' },
  docQualitySubtitle: { de: 'Benchmarking der Dokumentationsqualität über alle Zentren', en: 'Documentation quality benchmarking across all centers' },
  docQualityCompleteness: { de: 'Vollzähligkeit', en: 'Completeness' },
  docQualityDataCompleteness: { de: 'Vollständigkeit', en: 'Data Completeness' },
  docQualityPlausibility: { de: 'Plausibilität', en: 'Plausibility' },
  docQualityOverall: { de: 'Gesamtbewertung', en: 'Overall Score' },
  docQualityAllCenters: { de: 'Alle Zentren', en: 'All Centers' },
  docQualityTimeRange: { de: 'Zeitraum', en: 'Time Range' },
  docQualityLast3Months: { de: 'Letzte 3 Monate', en: 'Last 3 Months' },
  docQualityLast6Months: { de: 'Letzte 6 Monate', en: 'Last 6 Months' },
  docQualityLastYear: { de: 'Letztes Jahr', en: 'Last Year' },
  docQualityAllTime: { de: 'Gesamter Zeitraum', en: 'All Time' },
  docQualityCustomRange: { de: 'Benutzerdefiniert', en: 'Custom' },
  docQualityFrom: { de: 'Von', en: 'From' },
  docQualityTo: { de: 'Bis', en: 'To' },
  docQualityExport: { de: 'Bericht exportieren', en: 'Export Report' },
  docQualityCenterDetail: { de: 'Zentrumsdetails', en: 'Center Details' },
  docQualityPatients: { de: 'Patienten', en: 'Patients' },
  docQualityThreshold: { de: 'Zielwert', en: 'Target' },
  docQualityObservations: { de: 'Beobachtungen', en: 'Observations' },

  // Settings: 2FA
  settings2faTitle: { de: 'Zwei-Faktor-Authentisierung', en: 'Two-Factor Authentication' },
  settings2faLabel: { de: 'OTP-Prüfung bei Anmeldung', en: 'OTP verification on login' },
  settings2faHint: { de: 'Erfordert die Eingabe eines Einmalpassworts (OTP) nach Benutzername und Passwort.', en: 'Requires entering a one-time password (OTP) after username and password.' },
  settings2faWarning: { de: '⚠ Zwei-Faktor-Authentisierung ist deaktiviert. Anmeldung erfolgt nur mit Benutzername und Passwort.', en: '⚠ Two-factor authentication is disabled. Login requires only username and password.' },
  totpTitle: { de: 'Meine Authenticator-App (TOTP)', en: 'My Authenticator App (TOTP)' },
  totpStatusActive: { de: 'TOTP ist aktiv. Login erfordert einen 6-stelligen Code oder einen Recovery-Code.', en: 'TOTP is active. Login requires a 6-digit code or a recovery code.' },
  totpStatusInactive: { de: 'TOTP ist nicht eingerichtet. Klicken Sie auf "Einrichten", um eine Authenticator-App zu verknüpfen.', en: 'TOTP is not set up. Click "Enroll" to link an authenticator app.' },
  totpEnroll: { de: 'TOTP einrichten', en: 'Enroll TOTP' },
  totpScanHint: { de: 'Scannen Sie den QR-Code mit Ihrer Authenticator-App (Google Authenticator, 1Password, Authy …), geben Sie dann den ersten 6-stelligen Code ein, um die Einrichtung zu bestätigen.', en: 'Scan the QR code with your authenticator app (Google Authenticator, 1Password, Authy, etc.), then enter the first 6-digit code to confirm enrollment.' },
  totpRecoveryTitle: { de: 'Recovery-Codes (einmalig anzeigen)', en: 'Recovery codes (shown once)' },
  totpRecoveryWarning: { de: 'Speichern Sie diese Codes sicher. Jeder Code kann genau einmal anstelle eines TOTP verwendet werden.', en: 'Save these codes somewhere safe. Each can be used exactly once in place of a TOTP code.' },
  totpConfirm: { de: 'Bestätigen', en: 'Confirm' },
  totpDisable: { de: 'Deaktivieren', en: 'Disable' },
  totpDisablePlaceholder: { de: 'Aktueller Code', en: 'Current code' },
  totpErrorGeneric: { de: 'Vorgang fehlgeschlagen.', en: 'Operation failed.' },
  totpErrorInvalidOtp: { de: 'Ungültiger Code.', en: 'Invalid code.' },
  totpErrorNeedOtp: { de: 'Bitte aktuellen Code eingeben.', en: 'Please enter your current code.' },
  adminResetTotp: { de: 'TOTP zurücksetzen', en: 'Reset TOTP' },
  adminResetTotpConfirm: { de: 'TOTP für "{0}" wirklich zurücksetzen? Der Benutzer muss sich anschließend neu einrichten.', en: 'Really reset TOTP for "{0}"? The user will need to re-enroll.' },
  adminResetPassword: { de: 'Passwort zurücksetzen', en: 'Reset password' },
  adminResetPasswordConfirm: { de: 'Passwort für "{0}" wirklich zurücksetzen? Es wird ein neues Passwort generiert; bestehende Sitzungen werden ungültig.', en: 'Really reset password for "{0}"? A new password will be generated and existing sessions invalidated.' },

  // Account / self-service settings page
  accountTitle: { de: 'Konto', en: 'Account' },
  accountChangePassword: { de: 'Passwort ändern', en: 'Change password' },
  accountCurrentPassword: { de: 'Aktuelles Passwort', en: 'Current password' },
  accountNewPassword: { de: 'Neues Passwort', en: 'New password' },
  accountConfirmPassword: { de: 'Passwort bestätigen', en: 'Confirm password' },
  accountPwMinLength: { de: 'Mindestens 8 Zeichen.', en: 'At least 8 characters.' },
  accountPwBothRequired: { de: 'Bitte aktuelles und neues Passwort eingeben.', en: 'Please enter both current and new password.' },
  accountPwTooShort: { de: 'Neues Passwort muss mindestens 8 Zeichen lang sein.', en: 'New password must be at least 8 characters.' },
  accountPwMismatch: { de: 'Die Passwörter stimmen nicht überein.', en: 'Passwords do not match.' },
  accountPwSuccess: { de: 'Passwort geändert. Andere offene Sitzungen wurden ungültig.', en: 'Password changed. Other open sessions have been invalidated.' },
  accountPwFailed: { de: 'Passwortänderung fehlgeschlagen.', en: 'Password change failed.' },
  accountSaving: { de: 'Wird gespeichert…', en: 'Saving…' },
  accountTotpTitle: { de: 'Zwei-Faktor-Authentifizierung (TOTP)', en: 'Two-factor authentication (TOTP)' },
  accountTotpEnabled: { de: 'TOTP ist aktiv.', en: 'TOTP is active.' },
  accountTotpNotEnabled: { de: 'TOTP ist nicht aktiv. Aktivierung erhöht die Sicherheit Ihres Kontos.', en: 'TOTP is not active. Enabling it adds an extra layer of account security.' },
  accountTotpEnable: { de: 'TOTP aktivieren', en: 'Enable TOTP' },
  accountTotpDisable: { de: 'TOTP deaktivieren', en: 'Disable TOTP' },
  accountTotpScanQr: { de: 'QR-Code in Ihrer Authenticator-App scannen, dann den 6-stelligen Code eingeben.', en: 'Scan the QR code in your authenticator app, then enter the 6-digit code.' },
  accountTotpManualEntry: { de: 'Manueller Schlüssel', en: 'Manual key' },
  accountTotpRecoveryCodes: { de: 'Wiederherstellungscodes', en: 'Recovery codes' },
  accountTotpRecoveryHint: { de: 'Speichern Sie diese Codes an einem sicheren Ort. Jeder Code kann einmal verwendet werden, falls Ihr Authenticator verloren geht.', en: 'Save these codes somewhere safe. Each code can be used once if you lose your authenticator.' },
  accountTotpConfirmPrompt: { de: '6-stelliger Code aus Authenticator', en: '6-digit code from authenticator' },
  accountTotpConfirm: { de: 'Bestätigen', en: 'Confirm' },
  accountTotpDisablePrompt: { de: 'Aktueller TOTP-Code oder Wiederherstellungscode', en: 'Current TOTP code or recovery code' },
  accountTotpRecoveryRemaining: { de: 'Verbleibende Wiederherstellungscodes: {0}', en: 'Recovery codes remaining: {0}' },
  accountTotpInvalidCode: { de: 'Ungültiger Code.', en: 'Invalid code.' },
  accountTotpFailed: { de: 'Vorgang fehlgeschlagen.', en: 'Operation failed.' },

  // Settings: YAML export
  settingsExportYaml: { de: 'YAML exportieren', en: 'Export YAML' },
  settingsFileHint: { de: 'Einstellungen werden in settings.yaml geladen und gespeichert.', en: 'Settings are loaded from and saved to settings.yaml.' },

  // Audit: settings changes
  audit_detail_change_2fa_enabled: { de: '2FA aktiviert', en: '2FA enabled' },
  audit_detail_change_2fa_disabled: { de: '2FA deaktiviert', en: '2FA disabled' },
  audit_detail_change_datasource: { de: 'Datenquelle geändert auf: {0}', en: 'Data source changed to: {0}' },

  // Issue reporting
  feedbackButton: { de: 'Problem melden', en: 'Report Issue' },
  feedbackTitle: { de: 'Problem melden', en: 'Report Issue' },
  feedbackDescription: { de: 'Beschreiben Sie das Problem:', en: 'Describe the issue:' },
  feedbackPlaceholder: { de: 'Was ist Ihnen aufgefallen? Was sollte verbessert werden?', en: 'What did you notice? What should be improved?' },
  feedbackPage: { de: 'Seite', en: 'Page' },
  feedbackVersion: { de: 'Version', en: 'Version' },
  feedbackSubmit: { de: 'Absenden', en: 'Submit' },
  feedbackSuccess: { de: 'Problem wurde gemeldet. Vielen Dank!', en: 'Issue has been reported. Thank you!' },
  feedbackExport: { de: 'Issues exportieren', en: 'Export Issues' },
  feedbackCount: { de: '{0} gemeldete(s) Problem(e)', en: '{0} reported issue(s)' },

  // Case Detail — additional analytics (N05.19, N05.31, N05.32, N05.33, N05.35)
  criticalExceedances: { de: 'Kritische Überschreitungen', en: 'Critical Exceedances' },
  criticalCrtCount: { de: '{0}× CRT > 400 µm', en: '{0}× CRT > 400 µm' },
  criticalVisusCount: { de: '{0}× Visus < 0.1', en: '{0}× visual acuity < 0.1' },
  criticalIopCount: { de: '{0}× IOD > 21 mmHg', en: '{0}× IOP > 21 mmHg' },
  crtLegendLabel: { de: 'CRT (µm)', en: 'CRT (µm)' },
  // AT-M-005: legend/tooltip name of the case-view baseline-change chart (visual acuity series).
  visusChangeLegendLabel: { de: 'Visus %', en: 'Visual acuity %' },
  visusYAxisLabel: { de: 'Visus (Dezimal, bestkorrigiert)', en: 'Visual acuity (decimal, best-corrected)' },
  visusShortLabel: { de: 'Visus', en: 'Visual acuity' },
  // Z0-P23 (Q31): legend of the case-view Visus/CRT chart (logMAR).
  visusLogmarLegendLabel: { de: 'Visus (logMAR, bestkorrigiert)', en: 'Visual acuity (logMAR, best-corrected)' },
  scatterVisusAxisLabel: { de: 'Visus (dezimal)', en: 'Visual acuity (decimal)' },
  scatterCrtAxisLabel: { de: 'CRT (µm)', en: 'CRT (µm)' },
  distributionTitle: { de: 'Werteverteilung', en: 'Value Distribution' },
  distributionVisus: { de: 'Visus-Verteilung', en: 'Visual acuity distribution' },
  distributionCrt: { de: 'CRT-Verteilung (µm)', en: 'CRT Distribution (µm)' },
  frequency: { de: 'Häufigkeit', en: 'Frequency' },
  correlationTitle: { de: 'Parameterkorrelation', en: 'Parameter Correlation' },
  correlationVisusCrt: { de: 'Visus vs. CRT', en: 'Visual acuity vs. CRT' },

  // DocQuality metric descriptions (m-02)
  docQualityCompletenessAvg: { de: 'Vollzähligkeit', en: 'Completeness' },
  docQualityDataCompletenessAvg: { de: 'Vollständigkeit (Ø)', en: 'Data Completeness (avg)' },
  docQualityPlausibilityAvg: { de: 'Plausibilität (Ø)', en: 'Plausibility (avg)' },
  docQualityOverallAvg: { de: 'Gesamtbewertung (Ø)', en: 'Overall Score (avg)' },
  docQualityCompletenessDesc: { de: 'Im System / registriert gesamt', en: 'In system / total registered' },
  // I5 (v1.14): Vollzähligkeit — patients active in the selected window over the
  // full registered population incl. stubs (same definition as the landing page).
  docQualityCompletenessTooltip: {
    de: 'Vollzähligkeit: Anteil der im gewählten Zeitraum aktiven Patient:innen (mit ≥1 Messwert) an allen registrierten Patient:innen (inkl. noch ohne Messwerte). Nur der Zähler folgt dem Zeitfilter; die Übersicht fasst die im Zeitraum vertretenen Standorte zusammen. Ohne Zeitfilter gleiche Definition wie auf der Startseite.',
    en: 'Completeness (Vollzähligkeit): share of patients active in the selected period (≥1 measurement) among all registered patients (incl. those without measurements yet). Only the numerator follows the time filter; the overview pools the sites present in the period. With no time filter: same definition as on the start page.',
  },
  docQualityDataCompletenessDesc: { de: '% Beobachtungen mit Wert', en: '% observations with value' },
  // I5: Vollständigkeit — share of observations carrying a numeric value. Distinct
  // from Vollzähligkeit (patient coverage over the full registered population).
  docQualityDataCompletenessTooltip: {
    de: 'Vollständigkeit: Anteil der Beobachtungen im gewählten Zeitraum, die einen Messwert enthalten (nicht leer). Bezieht sich auf einzelne Messungen — nicht zu verwechseln mit der Vollzähligkeit, die die Patientenabdeckung über die gesamte registrierte Population misst.',
    en: 'Data completeness: share of observations in the selected period that carry a numeric value (not empty). Measured per observation — not to be confused with Completeness (Vollzähligkeit), which measures patient coverage over the full registered population.',
  },
  docQualityPlausibilityDesc: { de: '% Werte im Plausibilitätsbereich', en: '% values in plausible range' },
  // I5: definition tooltips added to all four cards.
  docQualityPlausibilityTooltip: {
    de: 'Plausibilität: Anteil der Messwerte (Visus, CRT, Augeninnendruck) im gewählten Zeitraum, die innerhalb der definierten Plausibilitätsbereiche liegen.',
    en: 'Plausibility: share of measured values (visual acuity, CRT, intraocular pressure) in the selected period that fall within the defined plausibility ranges.',
  },
  docQualityOverallDesc: { de: 'Gewichteter Gesamtscore', en: 'Weighted overall score' },
  docQualityOverallTooltip: {
    de: 'Gesamtbewertung: gewichteter Gesamtscore aus Vollzähligkeit (40 %), Vollständigkeit (30 %) und Plausibilität (30 %).',
    en: 'Overall score: weighted total of Completeness (40%), Data completeness (30%) and Plausibility (30%).',
  },
  docQualityPlausibilityRanges: { de: 'Plausibilitätsbereiche', en: 'Plausibility Ranges' },
  docQualityParameter: { de: 'Parameter', en: 'Parameter' },
  docQualityRange: { de: 'Bereich', en: 'Range' },
  docQualityDetails: { de: 'Details', en: 'Details' },

  // Diagnosis labels (m-03)
  diagAmd: { de: 'AMD', en: 'AMD' },
  diagDiabeticRetinopathy: { de: 'Diabetische Retinopathie', en: 'Diabetic Retinopathy' },
  diagDiabetes2: { de: 'Diabetes mellitus Typ 2, ohne Komplikationen', en: 'Type 2 diabetes mellitus, without complications' },
  diagDiabetes1: { de: 'Diabetes mellitus Typ 1, ohne Komplikationen', en: 'Type 1 diabetes mellitus, without complications' },
  diagGlaucoma: { de: 'Primäres Offenwinkelglaukom', en: 'Primary open-angle glaucoma' },
  diagCataract: { de: 'Senile Kernkatarakt', en: 'Senile nuclear cataract' },
  diagRetinalDetachment: { de: 'Netzhautablösung mit Riss', en: 'Retinal detachment with break' },
  diagHypertension: { de: 'Essentielle Hypertonie', en: 'Essential hypertension' },
  diagHypercholesterolemia: { de: 'Hypercholesterinämie', en: 'Hypercholesterolemia' },
  diagCoronary: { de: 'Koronare Herzkrankheit', en: 'Coronary artery disease' },
  diagAmdFull: { de: 'Altersbedingte Makuladegeneration (267718000)', en: 'Age-related macular degeneration (267718000)' },
  diagDrFull: { de: 'Diabetische Retinopathie (312898008)', en: 'Diabetic retinopathy (312898008)' },

  // Center-based data restriction (Phase 5)
  fhir403Heading: { de: 'Zugriff verweigert', en: 'Access Denied' },
  fhir403Body: { de: 'Ihr Konto hat keine Berechtigung fuer die angeforderten Zentren. Bitte wenden Sie sich an Ihren Administrator.', en: 'Your account is not authorized for the requested centers. Please contact your administrator.' },
  fhirLoadError: { de: 'Daten konnten nicht geladen werden. Bitte erneut versuchen.', en: 'Failed to load data. Please try again.' },
  retryButton: { de: 'Erneut versuchen', en: 'Retry' },
  noCentersAssigned: { de: 'Keine Zentren zugewiesen', en: 'No centers assigned' },
  mutationForbiddenCase: { de: 'Fall liegt ausserhalb Ihrer erlaubten Zentren.', en: 'Case is outside your permitted centers.' },
  mutationForbiddenSearch: { de: 'Suche enthaelt Faelle ausserhalb Ihrer erlaubten Zentren.', en: 'Search references cases outside your permitted centers.' },

  // Cohort Outcome Trajectories (Phase 08 — OUTCOME-01..12)
  outcomesTitle: { de: 'Outcomes', en: 'Outcomes' },
  outcomesServerComputingLabel: { de: 'Berechnung auf Server\u2026', en: 'Computing on server\u2026' },
  // I2 (v1.14-p4): client-path "computing/rendering" status so the tab never looks
  // frozen with no feedback while the heavy trajectory/scatter work mounts.
  outcomesClientComputingLabel: { de: 'Verl\u00e4ufe werden berechnet\u2026', en: 'Computing trajectories\u2026' },
  outcomesTitleWithCohort: { de: 'Outcomes: {cohortName}', en: 'Outcomes: {cohortName}' },
  // Z0-P04 (C5 a): the cohort name is in the heading; the subtitle names patients and cases.
  outcomesSubtitleCounts: { de: '{patients} Patient:innen · {cases} Fälle', en: '{patients} patients · {cases} cases' },
  outcomesOpenSettings: { de: 'Einstellungen öffnen', en: 'Open settings' },
  outcomesCloseSettings: { de: 'Einstellungen schließen', en: 'Close settings' },
  // K1d (v1.16-A): the bare gear button was "not self-explanatory" (tester). Give it
  // a visible label + descriptive tooltip naming what it controls (display layers & axes).
  outcomesSettingsButton: { de: 'Diagramm-Anzeige', en: 'Chart display' },
  outcomesSettingsButtonTooltip: {
    de: 'Anzeigeebenen & Achsen einstellen (Median, Einzelverläufe, Streupunkte, IQR-Band, Zeitachse)',
    en: 'Configure display layers & axes (median, per-patient curves, scatter, IQR band, time axis)',
  },
  outcomesBackToCohort: { de: 'Zurück zur Kohorte', en: 'Back to cohort' },

  // Entry points (CohortBuilderPage — D-02)
  outcomesOpenForCohort: { de: 'Outcomes anzeigen', en: 'View Outcomes' },
  outcomesOpenForFilter: { de: 'Outcomes für aktuellen Filter', en: 'Outcomes for current filter' },

  // Summary cards (D-25)
  outcomesCardPatients: { de: 'Patient:innen', en: 'Patients' },
  outcomesCardMeasurements: { de: 'Messungen gesamt', en: 'Total measurements' },
  outcomesCardOdMeasurements: { de: 'Messungen OD', en: 'OD measurements' },
  outcomesCardOsMeasurements: { de: 'Messungen OS', en: 'OS measurements' },
  outcomesCardExcluded: { de: '{count} ausgeschlossen', en: '{count} excluded' },
  outcomesCardExcludedTooltip: { de: 'Patient:innen ohne Visusmessung in diesem Auge.', en: 'Patients with no visual acuity measurement in this eye.' },

  // Chart panels
  outcomesPanelOd: { de: 'Rechtes Auge (OD)', en: 'Right eye (OD)' },
  outcomesPanelOs: { de: 'Linkes Auge (OS)', en: 'Left eye (OS)' },
  outcomesPanelCombined: { de: 'OD + OS kombiniert', en: 'OD + OS combined' },
  outcomesPanelSubtitle: { de: '{patients} Patient:innen · {measurements} Messungen', en: '{patients} patients · {measurements} measurements' },

  // Settings drawer (D-23)
  outcomesSettingsTitle: { de: 'Einstellungen', en: 'Settings' },
  outcomesSectionXAxis: { de: 'X-Achse', en: 'X axis' },
  outcomesXAxisTime: { de: 'Tage seit Baseline', en: 'Days since baseline' },
  outcomesXAxisTreatments: { de: 'Anzahl Behandlungen', en: 'Number of treatments' },
  outcomesSectionYMetric: { de: 'Y-Metrik', en: 'Y metric' },
  outcomesYAbsolute: { de: 'Absolut (logMAR)', en: 'Absolute (logMAR)' },
  outcomesYDelta: { de: 'Δ (Differenz zur Baseline)', en: 'Δ (delta from baseline)' },
  outcomesYDeltaPercent: { de: 'Δ % (prozentuale Änderung)', en: 'Δ % (percent change)' },
  outcomesSectionLayers: { de: 'Anzeigeebenen', en: 'Display layers' },
  outcomesLayerMedian: { de: 'Median', en: 'Median' },
  outcomesLayerPerPatient: { de: 'Individuelle Kurven', en: 'Per-patient curves' },
  outcomesLayerPerPatientLargeCohort: { de: 'Einzelverläufe bei großen Kohorten standardmäßig ausgeblendet', en: 'Per-patient curves hidden by default for large cohorts' },
  outcomesLayerScatter: { de: 'Streupunkte', en: 'Scatter' },
  outcomesLayerSpreadBand: { de: 'Streuband (IQR)', en: 'Spread band (IQR)' },
  // Z0-P12: highlight the cases with critical values (same predicate as the header count, Z0-P09).
  outcomesHighlightCritical: { de: 'Fälle mit kritischen Werten hervorheben', en: 'Highlight cases with critical values' },
  outcomesLegendCritical: { de: 'Fälle mit kritischen Werten', en: 'Cases with critical values' },
  outcomesSettingsScatterAdvisory: { de: 'Streupunkte bei Kohorten > 30 Patient:innen standardmäßig aus (Performance)', en: 'Scatter disabled by default for cohorts > 30 patients (performance)' },
  outcomesSectionGrid: { de: 'Interpolationsraster', en: 'Interpolation grid' },
  outcomesGridSliderLabel: { de: '{n} Stützstellen', en: '{n} grid points' },
  outcomesGridFixedTreatments: { de: 'Bei „Anzahl Behandlungen“ ist das Raster auf ganze Behandlungszahlen festgelegt.', en: 'With “Number of treatments” the grid is fixed to whole treatment counts.' },
  outcomesResetSettings: { de: 'Auf Standard zurücksetzen', en: 'Reset to defaults' },

  // Data preview (D-27..D-30)
  outcomesPreviewToggleOpen: { de: 'Rohdaten anzeigen', en: 'Show raw data' },
  outcomesPreviewToggleClose: { de: 'Rohdaten ausblenden', en: 'Hide raw data' },
  outcomesPreviewCaption: { de: '{rows} Messzeilen · identisch zum CSV-Export', en: '{rows} measurement rows · identical to CSV export' },
  outcomesPreviewExportCsv: { de: 'CSV exportieren', en: 'Export CSV' },
  outcomesPreviewExportedStatus: { de: 'CSV exportiert', en: 'CSV exported' },
  outcomesPreviewColPseudonym: { de: 'Pseudonym', en: 'Pseudonym' },
  outcomesPreviewColEye: { de: 'Auge', en: 'Eye' },
  outcomesPreviewColDate: { de: 'Datum', en: 'Date' },
  outcomesPreviewColDaysSinceBaseline: { de: 'Tage seit Baseline', en: 'Days since baseline' },
  outcomesPreviewColTreatmentIndex: { de: 'Behandlungsindex', en: 'Treatment index' },
  outcomesPreviewColVisusLogmar: { de: 'Visus (logMAR)', en: 'Visual acuity (logMAR)' },
  outcomesPreviewColSnellenNum: { de: 'Snellen Zähler', en: 'Snellen numerator' },
  outcomesPreviewColSnellenDen: { de: 'Snellen Nenner', en: 'Snellen denominator' },
  outcomesPreviewEyeOd: { de: 'OD', en: 'OD' },
  outcomesPreviewEyeOs: { de: 'OS', en: 'OS' },

  // Tooltips
  outcomesTooltipPatient: { de: 'Patient', en: 'Patient' },
  outcomesTooltipEye: { de: 'Auge', en: 'Eye' },
  outcomesTooltipDay: { de: 'Tag', en: 'Day' },
  outcomesTooltipTreatmentIndex: { de: 'Behandlung #', en: 'Treatment #' },
  outcomesTooltipMedianLabel: { de: 'Median', en: 'Median' },
  outcomesTooltipLogmar: { de: 'logMAR', en: 'logMAR' },
  outcomesTooltipSnellen: { de: 'Snellen', en: 'Snellen' },
  outcomesTooltipDelta: { de: 'Δ', en: 'Δ' },
  outcomesTooltipDeltaPercent: { de: 'Δ %', en: 'Δ %' },
  outcomesTooltipMedian: { de: 'Median ({n} Patient:innen)', en: 'Median ({n} patients)' },
  outcomesTooltipIqr: { de: 'IQR {p25} – {p75}', en: 'IQR {p25} – {p75}' },
  outcomesTooltipClipped: { de: 'außerhalb ±200 % (abgeschnitten)', en: 'outside ±200 % (clipped)' },
  outcomesTooltipSparse: { de: 'Sparse-Serie ({n} Messpunkte)', en: 'Sparse series ({n} measurements)' },

  // Empty / loading / error
  outcomesLoading: { de: 'Verlaufsdaten werden berechnet …', en: 'Computing trajectories …' },
  outcomesEmptyCohortTitle: { de: 'Keine Patient:innen in dieser Kohorte', en: 'No patients in this cohort' },
  outcomesEmptyCohortBody: { de: 'Passen Sie den Filter in der Kohortenbildung an oder wählen Sie eine andere gespeicherte Suche.', en: 'Adjust filters in the Cohort Builder or pick a different saved search.' },
  outcomesEmptyCohortAction: { de: 'Zur Kohortenbildung', en: 'Go to Cohort Builder' },
  outcomesNoVisusTitle: { de: 'Keine Visus-Messungen in dieser Kohorte', en: 'No visual acuity measurements in this cohort' },
  outcomesNoVisusBody: { de: 'Die ausgewählten Patient:innen haben keine Observation mit LOINC 79880-1.', en: 'The selected patients have no observation with LOINC 79880-1.' },
  outcomesEmptyAllEyesFilteredTitle: { de: 'Keine Augen entsprechen den aktuellen Filtern.', en: 'No eyes match the current filters.' },
  outcomesEmptyAllEyesFilteredBody: { de: 'Passen Sie die OD/OS- oder Layer-Filter an, um Daten zu sehen.', en: 'Adjust the OD/OS or layer toggles to see data.' },
  outcomesPanelEmpty: { de: 'Keine Messwerte für dieses Auge', en: 'No measurements for this eye' },
  outcomesError: { de: 'Berechnung fehlgeschlagen. Bitte erneut versuchen.', en: 'Computation failed. Please try again.' },
  outcomesCompareDrawerTitle: { de: 'Kohorten vergleichen', en: 'Compare Cohorts' },
  outcomesCompareCloseDrawer: { de: 'Vergleichsansicht schließen', en: 'Close compare drawer' },
  outcomesCompareDrawerHint: { de: 'Bis zu 4 Kohorten auswählen', en: 'Select up to 4 cohorts' },
  outcomesComparePrimaryLabel: { de: 'Basis-Kohorte (fest)', en: 'Primary cohort (locked)' },
  outcomesCompareOpenDrawer: { de: 'Kohorten vergleichen', en: 'Compare cohorts' },
  // Z0-P05: unit of the drawer row label "<Name> (N=<n> <unit>)".
  outcomesComparePatientsUnit: { de: 'Patient:innen', en: 'patients' },
  outcomesCrossMode: { de: '{count} Kohorten verglichen', en: '{count} cohorts compared' },
  outcomesCompareReset: { de: 'Einzelne Kohorte anzeigen', en: 'Reset to single cohort' },
  // Z0-P23 (Q21 a): drag-to-zoom / Brush reset on the Verläufe panels.
  outcomesZoomReset: { de: 'Zoom zurücksetzen', en: 'Reset zoom' },
  // --- v1.18 WS-A (outcomes Plotly round-6) keys ---
  // M3: per-patient + scatter layers are now opt-in (each cohort in its own colour)
  // in compare mode, replacing the old "suppressed in comparison mode" note.
  outcomesCompareLayersOptIn: { de: 'Streupunkte und Einzelkurven werden im Vergleichsmodus je Kohorte in ihrer Farbe angezeigt.', en: 'Scatter points and per-patient lines render per cohort in its colour in comparison mode.' },
  // --- end v1.18 WS-A keys ---
  // --- v1.19 WS-A (outcomes Plotly round-7) keys ---
  // N9: y-axis titles for the Plotly Verläufe panels — reflect the active metric +
  // mode so the plotted quantity is self-evident without opening the settings drawer.
  outcomesYAxisVisusAbsolute: { de: 'Visus (logMAR)', en: 'Visual acuity (logMAR)' },
  outcomesYAxisVisusDelta: { de: 'Visus-Veränderung zum Ausgangswert (logMAR)', en: 'Visual acuity change from baseline (logMAR)' },
  outcomesYAxisVisusDeltaPercent: { de: 'Visus-Veränderung zum Ausgangswert (%)', en: 'Visual acuity change from baseline (%)' },
  outcomesYAxisCrtAbsolute: { de: 'Netzhautdicke (µm)', en: 'Retinal thickness (µm)' },
  outcomesYAxisCrtDelta: { de: 'CRT-Veränderung zum Ausgangswert (µm)', en: 'CRT change from baseline (µm)' },
  outcomesYAxisCrtDeltaPercent: { de: 'CRT-Veränderung zum Ausgangswert (%)', en: 'CRT change from baseline (%)' },
  // Z0-P03 (Q3): explanation behind the info icon next to the y-axis title.
  outcomesYAxisInfo: {
    de: 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. Δ zeigt die Differenz, Δ % die prozentuale Änderung zum Ausgangswert.',
    en: 'Baseline = first measurement of the metric per eye. Δ shows the difference, Δ % the percent change from baseline.',
  },
  outcomesYAxisInfoLabel: { de: 'Erläuterung der Y-Achse', en: 'Explanation of the y-axis' },
  // --- end v1.19 WS-A keys ---
  // FALL-010: drill-down hint shown in aria-label when scatter points are clickable
  outcomesDrillDownHint: { de: 'Datenpunkt anklicken, um den Fall zu öffnen', en: 'Click a data point to open the case' },
  // Z0-P20: closing line of the per-patient tooltip (click action; compare mode has no drill-down, Q12 b)
  outcomesTooltipClickHint: { de: 'Klicken öffnet die Einzelfallansicht', en: 'Click to open the case view' },
  outcomesTooltipCompareClickHint: { de: 'Einzelfallansicht nur ohne Kohortenvergleich', en: 'Case view only without cohort comparison' },
  // Z0-P13 (Q38): visible hint above the Verläufe charts; follows the per-patient/scatter layer state
  outcomesDrillDownHintVisible: {
    de: 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.',
    en: 'Click a curve or a measurement point to open the case view.',
  },
  outcomesDrillDownHintLayersOff: {
    de: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.',
    en: 'Show per-patient curves under “Chart display” to open single cases.',
  },
  // Z0-P11 (Q10): help button and dialog for the Verläufe tab — four sections, wording by the developer.
  outcomesHelpButton: { de: 'Hilfe', en: 'Help' },
  outcomesHelpTitle: { de: 'Hilfe zu Verläufen', en: 'Help on trajectories' },
  outcomesHelpCaseHeading: { de: 'Einzelfallansicht öffnen', en: 'Open the case view' },
  outcomesHelpCaseBody: {
    de: 'Klicken Sie im Diagramm auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu diesem Pseudonym zu öffnen. Dafür müssen unter „Diagramm-Anzeige“ individuelle Kurven oder Streupunkte eingeblendet sein. Alternativ öffnet ein Klick auf ein Pseudonym unter „Rohdaten anzeigen“ die Einzelfallansicht. Im Kohortenvergleich öffnet ein Klick im Diagramm keinen Fall; die Rohdaten zeigen dann nur die Basis-Kohorte.',
    en: 'Click a curve or a measurement point in the chart to open the case view for that pseudonym. Per-patient curves or scatter points must be shown under “Chart display”. Alternatively, click a pseudonym under “Show raw data”. While cohorts are compared, clicking the chart does not open a case; the raw data then show only the primary cohort.',
  },
  outcomesHelpCompareHeading: { de: 'Kohorten vergleichen', en: 'Compare cohorts' },
  outcomesHelpCompareBody: {
    de: 'Über „Kohorten vergleichen“ wählen Sie bis zu 4 Kohorten aus. Ihre Verläufe erscheinen in eigenen Farben in denselben Diagrammen. „Einzelne Kohorte anzeigen“ beendet den Vergleich.',
    en: 'Use “Compare cohorts” to select up to 4 cohorts. Their trajectories appear in their own colours in the same charts. “Reset to single cohort” ends the comparison.',
  },
  outcomesHelpDisplayHeading: { de: 'Diagramm-Anzeige', en: 'Chart display' },
  outcomesHelpDisplayBody: {
    de: 'Unter „Diagramm-Anzeige“ legen Sie fest, was die Diagramme zeigen: Median, individuelle Kurven, Streupunkte und Streuband (IQR), die Zeitachse (Tage seit Baseline oder Anzahl Behandlungen) und die Y-Metrik (Absolut, Δ oder Δ %). Ihre Änderungen bleiben für die gesamte Sitzung erhalten.',
    en: 'Under “Chart display” you choose what the charts show: median, per-patient curves, scatter points and spread band (IQR), the time axis (days since baseline or number of treatments) and the y metric (absolute, Δ or Δ %). Your changes are kept for the whole session.',
  },
  outcomesHelpRawHeading: { de: 'Rohdaten anzeigen', en: 'Show raw data' },
  outcomesHelpRawBody: {
    de: '„Rohdaten anzeigen“ unter den Diagrammen blendet die Messwerte als Tabelle ein; sie entspricht dem CSV-Export. Ein Klick auf ein Pseudonym öffnet die Einzelfallansicht.',
    en: '“Show raw data” below the charts shows the measurements as a table; it matches the CSV export. Clicking a pseudonym opens the case view.',
  },

  // ---- Phase 13: Metric Selector (METRIC-04 / D-01) ----
  metricsVisus: { de: 'Visus', en: 'Visual acuity' },
  metricsCrt: { de: 'CRT', en: 'CRT' },
  metricsInterval: { de: 'Behandlungsintervall', en: 'Treatment Interval' },
  metricsResponder: { de: 'Responder', en: 'Responder' },
  metricsSelectorLabel: { de: 'Metrik auswählen', en: 'Select metric' },

  // ---- Phase 13: CRT Panel (METRIC-01 / D-03) ----
  metricsCrtPanelOd: { de: 'Rechtes Auge (OD) — CRT', en: 'Right eye (OD) — CRT' },
  metricsCrtPanelOs: { de: 'Linkes Auge (OS) — CRT', en: 'Left eye (OS) — CRT' },
  metricsCrtPanelCombined: { de: 'OD + OS kombiniert — CRT', en: 'OD + OS combined — CRT' },
  metricsCrtYAxisAbsolute: { de: 'Absolute CRT (µm)', en: 'Absolute CRT (µm)' },
  metricsCrtYAxisDelta: { de: 'Δ CRT (µm)', en: 'Δ CRT (µm)' },
  metricsCrtYAxisDeltaPercent: { de: 'Δ CRT (%)', en: 'Δ CRT (%)' },
  metricsCrtYMetricAbsolute: { de: 'Absolut (µm)', en: 'Absolute (µm)' },
  metricsCrtYMetricDelta: { de: 'Δ (µm zur Baseline)', en: 'Δ (µm from baseline)' },
  metricsCrtYMetricDeltaPercent: { de: 'Δ % (prozentuale Änderung)', en: 'Δ % (percent change)' },
  metricsCrtTooltipValue: { de: 'CRT (µm)', en: 'CRT (µm)' },
  metricsCrtPanelEmpty: { de: 'Keine CRT-Messungen für dieses Auge', en: 'No CRT measurements for this eye' },
  metricsCrtNoCrtTitle: { de: 'Keine CRT-Messungen in dieser Kohorte', en: 'No CRT measurements in this cohort' },
  metricsCrtNoCrtBody: { de: 'Die ausgewählten Patient:innen haben keine CRT-Observation mit LOINC LP267955-5.', en: 'The selected patients have no CRT observation with LOINC LP267955-5.' },

  // ---- Phase 13: Treatment-Interval Histogram (METRIC-02 / D-04) ----
  metricsIntervalTitle: { de: 'Behandlungsintervalle (Injektionsgaps)', en: 'Treatment Intervals (Injection Gaps)' },
  metricsIntervalXAxis: { de: 'Tage zwischen Behandlungen', en: 'Days between treatments' },
  metricsIntervalYAxis: { de: 'Anzahl Intervalle', en: 'Interval count' },
  metricsIntervalMedianLine: { de: 'Median {days}d', en: 'Median {days}d' },
  metricsIntervalGapDays: { de: 'Tage', en: 'days' },
  metricsIntervalEyeSelector: { de: 'Auge', en: 'Eye' },
  metricsIntervalEyeOd: { de: 'OD', en: 'OD' },
  metricsIntervalEyeOs: { de: 'OS', en: 'OS' },
  metricsIntervalEyeCombined: { de: 'OD + OS', en: 'OD + OS' },
  metricsIntervalBin_0_30: { de: '0–30d', en: '0–30d' },
  metricsIntervalBin_30_60: { de: '30–60d', en: '30–60d' },
  metricsIntervalBin_60_90: { de: '60–90d', en: '60–90d' },
  metricsIntervalBin_90_120: { de: '90–120d', en: '90–120d' },
  metricsIntervalBin_120_180: { de: '120–180d', en: '120–180d' },
  metricsIntervalBin_180_plus: { de: '180+d', en: '180+d' },
  metricsIntervalNoDataTitle: { de: 'Keine Behandlungsintervalle berechenbar', en: 'No treatment intervals calculable' },
  metricsIntervalNoDataBody: { de: 'Mindestens 2 IVOM-Einträge pro Patient:in erforderlich.', en: 'At least 2 IVOM entries per patient required.' },
  metricsIntervalCohortLegendAriaLabel: { de: 'Kohorten-Legende', en: 'Cohort legend' },
  metricsIntervalMedianLineCohort: { de: 'Median {name}: {days} Tage', en: 'Median {name}: {days} days' },

  // ---- Phase 13: Responder Classification (METRIC-03 / D-05) ----
  metricsResponderTitle: { de: 'Responder-Klassifikation', en: 'Responder Classification' },
  metricsResponderBucketResponder: { de: 'Responder', en: 'Responder' },
  metricsResponderBucketPartial: { de: 'Partial', en: 'Partial' },
  metricsResponderBucketNonResponder: { de: 'Non-Responder', en: 'Non-Responder' },
  metricsResponderBarXAxis: { de: 'Auge', en: 'Eye' },
  metricsResponderBarYAxis: { de: 'Anzahl Patient:innen', en: 'Patient count' },
  metricsResponderTrajectoryTitle: { de: 'Medianverlauf nach Bucket', en: 'Median trajectory by bucket' },
  metricsResponderThreshold: { de: 'Responder-Schwelle: Δvisus ≥ {letters} Buchstaben @ 12 Monate', en: 'Responder threshold: Δ visual acuity ≥ {letters} letters @ 12 months' },
  metricsResponderThresholdSection: { de: 'Responder-Schwelle', en: 'Responder threshold' },
  metricsResponderThresholdHelper: { de: 'Nur für aktive Kohorte, setzt sich bei Reload zurück.', en: 'Session-only; resets on page reload.' },
  metricsResponderNoDataTitle: { de: 'Klassifikation nicht möglich', en: 'Classification not possible' },
  metricsResponderNoDataBody: { de: 'Zu wenig Messungen für eine Responder-Klassifikation.', en: 'Insufficient measurements for responder classification.' },
  metricsResponderTooltip: { de: 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline', en: 'Responder: visual acuity improvement ≥ 5 ETDRS letters or CRT reduction ≥ 10 % from baseline' },
  metricsResponderCohortLegendAriaLabel: { de: 'Kohorten-Legende', en: 'Cohort legend' },

  // ---- Phase 42 / ANL-011: Aggregated tab cross-cohort comparison labels ----
  analysisCompareDiagnosisTitle: { de: 'Diagnoseverteilung nach Kohorte', en: 'Diagnosis Distribution by Cohort' },
  analysisCompareAgeVisusTitle: { de: 'Alter vs. Visus nach Kohorte', en: 'Age vs. Visual acuity by Cohort' },
  analysisCompareLegendAriaLabel: { de: 'Kohortenlegende (Farbe → Name)', en: 'Cohort legend (color → name)' },

  // ---- Phase 42 / ANL-012: direct ?filters= load — derived cohort name ----
  analysisFilteredCohort: { de: 'Gefilterte Kohorte', en: 'Filtered cohort' },
  // Z0-P17: active-cohort line under the "Kohortenanalyse" title ("Alle Patienten" reuses overlayCohortAllPatients).
  analysisActiveCohort: { de: 'Aktive Kohorte:', en: 'Active cohort:' },
  analysisComparedWith: { de: 'verglichen mit:', en: 'compared with:' },
  // Z0-P22: cohort selector in the analysis header.
  analysisSelectCohort: { de: 'Kohorte wählen', en: 'Select cohort' },

  // ---- Phase 13: CSV Export (METRIC-05 / D-07) ----
  metricsPreviewExportCsvCrt: { de: 'CSV exportieren (CRT)', en: 'Export CSV (CRT)' },
  metricsPreviewExportCsvInterval: { de: 'CSV exportieren (Intervalle)', en: 'Export CSV (Intervals)' },
  metricsPreviewExportCsvResponder: { de: 'CSV exportieren (Responder)', en: 'Export CSV (Responder)' },
  metricsPreviewColCrtUm: { de: 'CRT (µm)', en: 'CRT (µm)' },
  metricsPreviewColCrtDeltaUm: { de: 'Δ CRT (µm)', en: 'Δ CRT (µm)' },
  metricsPreviewColGapIndex: { de: 'Lücken-Index', en: 'Gap index' },
  metricsPreviewColGapDays: { de: 'Tage (Lücke)', en: 'Gap days' },
  metricsPreviewColProcedureDate: { de: 'Behandlungsdatum', en: 'Procedure date' },
  metricsPreviewColBucket: { de: 'Responder-Bucket', en: 'Responder bucket' },
  metricsPreviewColDeltaVisusLetters: { de: 'Δ Visus (Buchstaben)', en: 'Δ visual acuity (letters)' },
  metricsPreviewColMeasurementDate: { de: 'Messdatum', en: 'Measurement date' },

  // ---- Phase 13: Error States ----
  metricsErrorComputationFailed: { de: 'Berechnung fehlgeschlagen. Bitte erneut versuchen.', en: 'Computation failed. Please try again.' },
  metricsSettingsNoControls: { de: 'Keine Einstellungen für dieses Intervall-Diagramm.', en: 'No settings for this interval chart.' },

  // Phase 17: audit log filter panel + theme toggle (VIS-01)
  themeLight: { de: 'Zum hellen Modus wechseln', en: 'Switch to light mode' },
  themeDark: { de: 'Zum dunklen Modus wechseln', en: 'Switch to dark mode' },
  themeSystem: { de: 'Systemdesign verwenden', en: 'Use system theme' },
  // ---- v1.19 WS-C (N7): theme selector as a collapsible menu ----
  // Plain mode-name labels for the directly-selectable menu items + a label for
  // the menu trigger. (The "switch to X" keys above are kept for back-compat but
  // read wrong as a list item.)
  themeMenuLabel: { de: 'Design', en: 'Theme' },
  themeLightOption: { de: 'Hell', en: 'Light' },
  themeDarkOption: { de: 'Dunkel', en: 'Dark' },
  themeSystemOption: { de: 'System', en: 'System' },
  auditFilterUser: { de: 'Benutzer', en: 'User' },
  auditFilterAllUsers: { de: 'Alle Benutzer', en: 'All users' },
  auditFilterCategory: { de: 'Kategorie', en: 'Category' },
  auditFilterAllCategories: { de: 'Alle Kategorien', en: 'All categories' },
  auditCategoryData: { de: 'Daten', en: 'Data' },
  auditCategoryOutcomes: { de: 'Outcomes', en: 'Outcomes' },
  auditFilterFrom: { de: 'Von', en: 'From' },
  auditFilterTo: { de: 'Bis', en: 'To' },
  auditFilterCohortHash: { de: 'Kohorten-Hash suchen\u2026', en: 'Search cohort hash\u2026' },
  auditFilterFailuresOnly: { de: 'Nur Fehler', en: 'Failures only' },
  auditEmptyFiltered: { de: 'Keine Audit-Eintr\u00e4ge entsprechen Ihren Filtern.', en: 'No audit entries match your filters.' },

  // Sidebar navigation groups (Claude Design refresh)
  navGroupResearch: { de: 'Forschung', en: 'Research' },
  navGroupAdmin: { de: 'Verwaltung', en: 'Admin' },

  // Landing page (Claude Design refresh)
  online: { de: 'online', en: 'online' },
  fhirBundles: { de: 'FHIR-Bundles', en: 'FHIR bundles' },
  loincObservations: { de: 'LOINC-Beobachtungen', en: 'LOINC observations' },
  acrossModalities: { de: 'modalit\u00e4ten\u00fcbergreifend', en: 'across modalities' },
  export: { de: 'Export', en: 'Export' },
  allLive: { de: 'Alle aktiv', en: 'All live' },
  jumpBackIn: { de: 'Weitermachen', en: 'Jump back in' },
  jumpBackInEmpty: {
    de: 'Noch keine kürzlichen Aktivitäten',
    en: 'No recent activity yet',
  },
  case: { de: 'Fall', en: 'Case' },
  attentionNeeded: { de: 'Aufmerksamkeit erforderlich', en: 'Attention needed' },
  attentionTherapyBreakers: { de: 'Therapie-Abbrecher', en: 'Therapy breakers' },
  attentionTherapyBreakersSub: {
    de: 'F\u00e4lle mit L\u00fccke > 365 Tagen pr\u00fcfen',
    en: 'Review cases with gap > 365 days',
  },
  attentionImplausibleCrt: { de: 'Unplausible CRT-Werte', en: 'Implausible CRT readings' },
  attentionImplausibleCrtSub: {
    de: 'F\u00fcr Qualit\u00e4tspr\u00fcfung markiert',
    en: 'Flagged for quality review',
  },
  review: { de: 'Pr\u00fcfen', en: 'Review' },
  reviewTherapyBreakers: {
    de: 'Therapie-Abbrecher pr\u00fcfen',
    en: 'Review therapy breakers',
  },
  reviewFlaggedCases: {
    de: 'Markierte F\u00e4lle pr\u00fcfen',
    en: 'Review flagged cases',
  },

  // Phase 34 \u2014 Datenvollz\u00e4hligkeit card (DASH-01)
  // I5 (v1.14): reverted from "Einwilligungsquote" back to "Datenvollz\u00e4hligkeit"
  // / "Vollz\u00e4hligkeit" \u2014 the metric (cases in system / total registered incl.
  // stubs) is now mirrored on the DocQuality page under the same name. i18n key
  // kept stable (D-05): label change only.
  datenvollstaendigkeitCaption: { de: 'DATENVOLLZ\u00c4HLIGKEIT', en: 'DATA COMPLETENESS' },
  datenvollstaendigkeitLabel: { de: 'Vollz\u00e4hligkeit', en: 'Completeness' },
  datenvollstaendigkeitPatients: { de: '{n} / {m} Patienten', en: '{n} / {m} patients' },
  datenvollstaendigkeitAriaLabel: { de: 'Datenvollz\u00e4hligkeit: {pct}%', en: 'Data completeness: {pct}%' },
  datenvollstaendigkeitTooltip: {
    de: 'Vollz\u00e4hligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). Dieselbe Definition wird auf der Seite \u201eDokumentationsqualit\u00e4t\u201c verwendet.',
    en: 'Completeness: share of patients with data in the system among all registered patients (incl. those without measurements yet). The same definition is used on the \u201cDocumentation Quality\u201d page.',
  },

  // Phase 33 \u2014 COH-01 validation
  cohortValidationAgeNonNumeric: { de: 'Ung\u00fcltige Eingabe: nur Zahlen \u2265 0 erlaubt', en: 'Invalid input: numbers \u2265 0 only' },
  cohortValidationAgeLowerExceedsUpper: { de: 'Untergrenze darf die Obergrenze nicht \u00fcberschreiten', en: 'Lower bound must not exceed upper bound' },
  cohortValidationVisusNonNumeric: { de: 'Bitte eine Zahl eingeben.', en: 'Please enter a number.' },
  cohortValidationVisusOutOfRange: { de: 'Visus muss im Bereich 0\u20131 liegen', en: 'Visual acuity must be in range 0\u20131' },
  cohortValidationVisusLowerExceedsUpper: { de: 'Untergrenze darf die Obergrenze nicht \u00fcberschreiten', en: 'Lower bound must not exceed upper bound' },
  cohortValidationCrtNonNumeric: { de: 'Ung\u00fcltige Eingabe: nur Zahlen \u2265 0 erlaubt', en: 'Invalid input: numbers \u2265 0 only' },
  cohortValidationCrtLowerExceedsUpper: { de: 'Untergrenze darf die Obergrenze nicht \u00fcberschreiten', en: 'Lower bound must not exceed upper bound' },

  // Phase 33 \u2014 COH-03 presets
  cohortPresets: { de: 'Schnellauswahl', en: 'Quick presets' },
  presetTherapyBreaker: { de: 'Therapie-Abbrecher', en: 'Therapy breakers' },
  presetImplausibleCrt: { de: 'Unplausible CRT-Werte', en: 'Implausible CRT' },
  presetFlaggedQuality: { de: 'Markierte Qualit\u00e4tsf\u00e4lle', en: 'Flagged quality cases' },
  presetImplausibleVisus: { de: 'Implausible Visus', en: 'Implausible visual acuity' },

  // Phase 33 \u2014 COH-04 advanced dialog
  advancedFilters: { de: 'Erweiterte Filter', en: 'Advanced filters' },
  advancedFiltersTitle: { de: 'Erweiterte Filterkriterien', en: 'Advanced filter criteria' },
  advancedFiltersApply: { de: 'Filter anwenden', en: 'Apply filters' },
  advancedFiltersClear: { de: 'Felder leeren', en: 'Clear fields' },
  advancedFiltersDiscard: { de: '\u00c4nderungen verwerfen', en: 'Discard changes' },
  advancedFiltersDiagnosisSubtype: { de: 'Diagnose-Untertyp', en: 'Diagnosis subtype' },
  advancedFiltersComorbidities: { de: 'Komorbidit\u00e4ten', en: 'Comorbidities' },
  advancedFiltersComorbiditiesAny: { de: 'Hat Komorbidit\u00e4ten', en: 'Has comorbidities' },
  advancedFiltersHba1c: { de: 'HbA1c (%)', en: 'HbA1c (%)' },
  advancedFiltersMedication: { de: 'Wirkstoff / Medikament', en: 'Drug / agent' },
  advancedFiltersLaterality: { de: 'Lateralit\u00e4t', en: 'Laterality' },
  advancedFiltersLateralityOD: { de: 'OD (rechtes Auge)', en: 'OD (right eye)' },
  advancedFiltersLateralityOS: { de: 'OS (linkes Auge)', en: 'OS (left eye)' },
  advancedFiltersLateralityOU: { de: 'OU (beide Augen)', en: 'OU (both eyes)' },

  // Phase 33 \u2014 DASH-02
  reviewImplausibleCrt: { de: 'Unplausible CRT-Werte pr\u00fcfen', en: 'Review implausible CRT readings' },

  // Session management (Phase 28 / SESSUI-01, SESSUI-02)
  adminSessions: { de: 'Sitzungen', en: 'Sessions' },
  adminSessionsTitle: { de: 'Aktive Sitzungen', en: 'Active Sessions' },
  adminSignOutEverywhere: { de: '\u00dcberall abmelden', en: 'Sign out everywhere' },
  adminSigningOut: { de: 'Abmeldung l\u00e4uft\u2026', en: 'Signing out\u2026' },
  adminRevokeSession: { de: 'Sitzung beenden', en: 'Revoke' },
  adminNoActiveSessions: { de: 'Keine aktiven Sitzungen.', en: 'No active sessions.' },
  adminSessionsLoadError: { de: 'Sitzungen konnten nicht geladen werden.', en: 'Could not load sessions.' },
  adminRevokeError: { de: 'Sitzung konnte nicht beendet werden.', en: 'Could not revoke session.' },
  sessionDevice: { de: 'Ger\u00e4t', en: 'Device' },
  sessionIssuedAt: { de: 'Ausgestellt', en: 'Issued' },
  sessionLastUsed: { de: 'Zuletzt verwendet', en: 'Last used' },
  sessionExpires: { de: 'L\u00e4uft ab', en: 'Expires' },

  // Settings: Clinical thresholds (CFG-01)
  settingsThresholdTitle: { de: 'Klinische Schwellenwerte', en: 'Clinical thresholds' },
  settingsThresholdCriticalCrtUm: { de: 'CRT kritischer Schwellenwert (\u00b5m)', en: 'CRT critical threshold (\u00b5m)' },
  settingsThresholdCriticalCrtUmHint: { de: 'CRT-Werte oberhalb dieses Schwellenwerts gelten als kritisch (Standard: 400 \u00b5m).', en: 'CRT values above this threshold are flagged as critical (default: 400 \u00b5m).' },
  settingsThresholdCriticalVisus: { de: 'Visus kritischer Schwellenwert', en: 'Visual acuity critical threshold' },
  settingsThresholdCriticalVisusHint: { de: 'Visus-Werte unterhalb dieses Schwellenwerts gelten als kritisch. Muss im Bereich (0, 2] liegen (Standard: 0,1).', en: 'Visual acuity values below this threshold are flagged as critical. Must be in range (0, 2] (default: 0.1).' },
  settingsThresholdCriticalIopMmHg: { de: 'IOD kritischer Schwellenwert (mmHg)', en: 'IOP critical threshold (mmHg)' },
  settingsThresholdCriticalIopMmHgHint: { de: 'IOD-Werte oberhalb dieses Schwellenwerts gelten als kritisch (Standard: 21 mmHg).', en: 'IOP values above this threshold are flagged as critical (default: 21 mmHg).' },
  settingsThresholdVisusJump: { de: 'Visus-Sprung Schwellenwert', en: 'Visual acuity jump threshold' },
  settingsThresholdVisusJumpHint: { de: 'Pl\u00f6tzliche Visus\u00e4nderungen oberhalb dieses Werts werden als Sprung markiert (Standard: 0,3).', en: 'Sudden visual acuity changes above this value are flagged as a jump (default: 0.3).' },
  settingsThresholdValidationError: { de: 'Ung\u00fcltige Schwellenwerte. Bitte Eingaben pr\u00fcfen.', en: 'Invalid threshold values. Please check your inputs.' },

  // Settings: Plausibility ranges (CFG-02)
  settingsPlausibilityTitle: { de: 'Plausibilit\u00e4tsbereiche', en: 'Plausibility ranges' },
  settingsPlausibilityVisusMin: { de: 'Visus Minimum', en: 'Visual acuity minimum' },
  settingsPlausibilityVisusMax: { de: 'Visus Maximum', en: 'Visual acuity maximum' },
  settingsPlausibilityVisusHint: { de: 'Plausibler Visusbereich (Standard: 0 \u2013 2,0). Minimum muss kleiner als Maximum sein.', en: 'Plausible visual acuity range (default: 0 \u2013 2.0). Minimum must be less than maximum.' },
  settingsPlausibilityCrtMin: { de: 'CRT Minimum (\u00b5m)', en: 'CRT minimum (\u00b5m)' },
  settingsPlausibilityCrtMax: { de: 'CRT Maximum (\u00b5m)', en: 'CRT maximum (\u00b5m)' },
  settingsPlausibilityCrtHint: { de: 'Plausibler CRT-Bereich in \u00b5m (Standard: 100 \u2013 800). Minimum muss kleiner als Maximum sein.', en: 'Plausible CRT range in \u00b5m (default: 100 \u2013 800). Minimum must be less than maximum.' },
  settingsPlausibilityIopMin: { de: 'IOD Minimum (mmHg)', en: 'IOP minimum (mmHg)' },
  settingsPlausibilityIopMax: { de: 'IOD Maximum (mmHg)', en: 'IOP maximum (mmHg)' },
  settingsPlausibilityIopHint: { de: 'Plausibler IOD-Bereich in mmHg (Standard: 5 \u2013 40). Minimum muss kleiner als Maximum sein.', en: 'Plausible IOP range in mmHg (default: 5 \u2013 40). Minimum must be less than maximum.' },
  settingsPlausibilityValidationError: { de: 'Ung\u00fcltige Plausibilit\u00e4tsbereiche. Bitte Eingaben pr\u00fcfen.', en: 'Invalid plausibility ranges. Please check your inputs.' },

  // Session TTL settings (Phase 28 / SESSUI-03)
  settingsSessionTitle: { de: 'Sitzungstoken-G\u00fcltigkeiten', en: 'Session Token Lifetimes' },
  ttlRefreshHours: { de: 'Refresh-Token-G\u00fcltigkeit (Stunden)', en: 'Refresh Token TTL (hours)' },
  ttlAbsoluteCapHours: { de: 'Maximale Sitzungsdauer (Stunden)', en: 'Absolute Session Cap (hours)' },
  ttlRefreshHint: { de: 'Mindestens 1 Stunde. Bestimmt, wie lange ein Refresh-Token g\u00fcltig bleibt.', en: 'Minimum 1 hour. Sets how long a refresh token stays valid before requiring re-login.' },
  ttlAbsoluteCapHint: { de: 'Muss \u2265 Refresh-TTL sein. Absolute Obergrenze der Sitzungsdauer.', en: 'Must be \u2265 Refresh TTL. Hard upper limit on total session duration.' },
  ttlValidationRefreshMin: { de: 'Refresh-TTL muss mindestens 1 Stunde betragen.', en: 'Refresh TTL must be at least 1 hour.' },
  ttlValidationCapMin: { de: 'Absolute Grenze muss \u2265 Refresh-TTL sein.', en: 'Absolute cap must be \u2265 Refresh TTL.' },
  ttlValidationCapMax: { de: 'Maximale Sitzungsdauer darf 720 Stunden (30 Tage) nicht \u00fcberschreiten.', en: 'Absolute cap must not exceed 720 hours (30 days).' },

  // ---- FALL-011: Cohort reference overlay (case-detail Visus/CRT chart) ----
  cohortReferenceToggle: { de: 'Kohorten-Referenz anzeigen', en: 'Show cohort reference' },
  cohortReferenceMedianVisus: { de: 'Kohorten-Median Visus', en: 'Cohort median visual acuity' },
  cohortReferenceMedianCrt: { de: 'Kohorten-Median CRT', en: 'Cohort median CRT' },
  // K3a: distinct legend swatches so each dual-axis IQR band is explained.
  cohortReferenceBandVisus: { de: 'Kohorten-IQR Visus (25.\u201375. Perz.)', en: 'Cohort IQR visual acuity (25th\u201375th pct)' },
  cohortReferenceBandCrt: { de: 'Kohorten-IQR CRT (25.\u201375. Perz.)', en: 'Cohort IQR CRT (25th\u201375th pct)' },

  // ---- J3d: cohort overlay on the change-from-baseline + distribution + scatter plots ----
  cohortReferenceMedianChange: { de: 'Kohorten-Median \u00c4nderung', en: 'Cohort median change' },
  // K3b: IOP (Augeninnendruck) cohort overlay legend entries.
  cohortReferenceMedianIop: { de: 'Kohorten-Median IOD', en: 'Cohort median IOP' },
  cohortReferenceBandIop: { de: 'Kohorten-IQR IOD (25.\u201375. Perz.)', en: 'Cohort IQR IOP (25th\u201375th pct)' },
  cohortReferenceDistribution: { de: 'Kohorten-Verteilung', en: 'Cohort distribution' },
  cohortReferenceScatter: { de: 'Kohorte', en: 'Cohort' },

  // ---- K-bl1: info tooltips (aggregation explainer + per-plot explanations) ----
  cohortAggregationInfo: {
    de: 'Die Kohorten-Referenz aggregiert die Vergleichsgruppe nach relativer Zeit seit der jeweils ersten Visite jedes Patienten (nicht nach Kalenderdatum). Pro relativem Monat werden Median und IQR (25.–75. Perzentil) über die Peers berechnet; der aktuelle Patient ist ausgeschlossen. Diese Referenzwerte werden auf die Kalenderdaten des aktuellen Patienten abgebildet (gleiche verstrichene Behandlungszeit).',
    en: 'The cohort reference aggregates the comparison group by relative time since each patient\'s own first visit (not by calendar date). Per relative month, the median and IQR (25th–75th percentile) are computed across the peers; the current patient is excluded. These reference values are mapped onto the current patient\'s calendar dates (same elapsed treatment time).',
  },
  visusCrtPlotInfo: {
    de: 'Verlauf der gemessenen Sehschärfe (Visus, linke Achse) und der zentralen Netzhautdicke (CRT, rechte Achse) über die Kalenderdaten der Visiten.',
    en: 'Trajectory of measured visual acuity (left axis) and central retinal thickness (CRT, right axis) over the visit calendar dates.',
  },
  baselineChangePlotInfo: {
    de: 'Relative prozentuale Änderung gegenüber dem Ausgangswert — Visus bezogen auf den ersten Visus-Wert, CRT bezogen auf den ersten CRT-Wert (je eigener Ausgangswert).',
    en: 'Relative percent change from baseline — visual acuity relative to the first visual acuity value, CRT relative to the first CRT value (each metric anchored to its own baseline).',
  },
  iopPlotInfo: {
    de: 'Verlauf des Augeninnendrucks (IOD) je Visite. Die rote Linie markiert den kritischen Schwellenwert.',
    en: 'Intraocular pressure (IOP) per visit. The red line marks the critical threshold.',
  },

  // ==== v1.17 WS-3 (case-detail / cohort-overlay round-5 fixes) ====
  // L5: relative X-axis label shown when the cohort overlay is on.
  relativeMonthsAxisLabel: { de: 'Monate seit Erstvisite', en: 'Months since first visit' },
  // L10: overlay-specific addendum appended to the plot info tooltips when the
  // cohort overlay is active — explains the IQR band + relative-time alignment.
  cohortOverlayInfoVisusCrt: {
    de: 'Kohorten-Overlay aktiv: Das schattierte Band ist der Interquartilsbereich (IQR, 25.–75. Perzentil) der Vergleichsgruppe, die gestrichelte Linie der Kohorten-Median. Die X-Achse wechselt auf „Monate seit Erstvisite“, sodass alle Peers an ihrer jeweils eigenen Erstvisite ausgerichtet und bei gleicher verstrichener Behandlungszeit verglichen werden.',
    en: 'Cohort overlay active: the shaded band is the comparison group\'s interquartile range (IQR, 25th–75th percentile) and the dashed line is the cohort median. The X-axis switches to "months since first visit", so all peers are aligned to their own first visit and compared at the same elapsed treatment time.',
  },
  cohortOverlayInfoIop: {
    de: 'Kohorten-Overlay aktiv: Das schattierte Band ist der IQR (25.–75. Perzentil) des Augeninnendrucks der Vergleichsgruppe, die gestrichelte Linie der Kohorten-Median — aggregiert nach relativer Zeit seit der jeweils ersten Visite jedes Peers.',
    en: 'Cohort overlay active: the shaded band is the comparison group\'s IOP interquartile range (IQR, 25th–75th percentile) and the dashed line is the cohort median — aggregated by relative time since each peer\'s own first visit.',
  },

  // ==== v1.18 WS-B (per-patient case-detail charts — UAT round 6) ====
  // M8: distribution-histogram tooltip — make the cohort overlay's units explicit.
  ofCohort: { de: 'der Kohorte', en: 'of the cohort' },
  // M5: distinct legend entries so the unified baseline-change legend shows a
  // Visus AND a CRT IQR-band entry plus per-metric median lines (was a single
  // generic band entry with the CRT band/median hidden via legendType="none").
  cohortReferenceBandVisusChange: { de: 'Kohorten-IQR Visus-Änderung (25.–75. Perz.)', en: 'Cohort IQR visual acuity change (25th–75th pct)' },
  cohortReferenceBandCrtChange: { de: 'Kohorten-IQR CRT-Änderung (25.–75. Perz.)', en: 'Cohort IQR CRT change (25th–75th pct)' },
  cohortReferenceMedianVisusChange: { de: 'Kohorten-Median Visus-Änderung', en: 'Cohort median visual acuity change' },
  cohortReferenceMedianCrtChange: { de: 'Kohorten-Median CRT-Änderung', en: 'Cohort median CRT change' },

  // ==== v1.19 WS-B (per-patient case-detail view — UAT round 7) ====
  // N10/N11: overlay-cohort label + selector near the cohort-reference toggle.
  overlayCohortSelectorLabel: { de: 'Vergleichskohorte wählen', en: 'Select comparison cohort' },
  // Z0-P23 (Q22): hint of the case-view comparison panel (exactly one comparison cohort).
  overlayCohortCompareHint: { de: 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)', en: 'Select exactly 1 cohort (cohorts that contain this case)' },
  overlayCohortActiveLabel: { de: 'Vergleichskohorte', en: 'Comparison cohort' },
  // Default overlay cohort = all other patients (the v1.18 behaviour).
  overlayCohortAllPatients: { de: 'Alle Patienten', en: 'All patients' },
  // N5: distribution plots reworked to grouped %-bars when the overlay is on.
  distributionPatientPct: { de: 'Patient (% der eigenen Messungen)', en: 'Patient (% of own measurements)' },
  distributionCohortMedianPct: { de: 'Kohorten-Median (% pro Bin)', en: 'Cohort median (% per bin)' },
  // N5: tooltip — absolute counts shown alongside the percentages.
  distributionPatientCount: { de: 'Patient', en: 'Patient' },
  distributionCohortMedianCount: { de: 'Kohorten-Median', en: 'Cohort median' },
  distributionMeasurementsUnit: { de: 'Messungen', en: 'measurements' },
  // N5: ℹ explanation of the reworked grouped-percentage histogram.
  distributionGroupedInfo: {
    de: 'Bei aktivem Kohorten-Overlay zeigt jedes Histogramm gruppierte Balken pro Messwert-Bin auf einer gemeinsamen Prozent-Achse: ein Balken ist der Anteil der eigenen Messungen des Patienten in diesem Bin, der andere der Median des Bin-Anteils über die Vergleichskohorte. Der Tooltip nennt zusätzlich die absoluten Anzahlen (Median-Anzahl der Kohorte und die tatsächliche Anzahl des Patienten).',
    en: 'When the cohort overlay is active, each histogram shows grouped bars per measurement-range bin on a single percentage axis: one bar is the patient\'s share of their own measurements in that bin, the other is the median bin-share across the comparison cohort. The tooltip additionally shows the absolute counts (the cohort\'s median count and the patient\'s actual count).',
  },
} as const;

export type TranslationKey = keyof typeof translations;

export function t(key: TranslationKey, locale: Locale): string {
  return translations[key][locale];
}

export { translations };
export default translations;
