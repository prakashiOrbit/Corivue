import type { UserProfile, CycleState, Reading } from '../types';

/**
 * Builds a FHIR R4-style Bundle preview from local data — mirrors the backend
 * ObservationMapper (LOINC codes + UCUM units) so the clinician-share screen shows
 * the actual interoperable shape the platform will export. Read-only preview; the
 * real export goes through the platform FHIR API once USE_MOCKS is off.
 */

const LOINC = 'http://loinc.org';
const UCUM = 'http://unitsofmeasure.org';

function observation(
  patientId: string,
  code: string,
  display: string,
  value: number,
  unit: string | null,
  timestamp: string,
) {
  const valueQuantity = unit
    ? { value, unit, system: UCUM, code: unit }
    : { value };
  return {
    resourceType: 'Observation',
    status: 'final',
    category: [{ coding: [{ system: 'http://terminology.hl7.org/CodeSystem/observation-category', code: 'vital-signs' }] }],
    code: { coding: [{ system: LOINC, code, display }] },
    subject: { reference: `Patient/${patientId}` },
    effectiveDateTime: timestamp,
    valueQuantity,
  };
}

export function buildFhirBundle(
  profile: UserProfile,
  cycle: CycleState | null | undefined,
  latestTemp: Reading | null | undefined,
  latestPh: Reading | null | undefined,
) {
  const entry: unknown[] = [];

  entry.push({
    resource: {
      resourceType: 'Patient',
      id: profile.id,
      name: [{ text: profile.name }],
      gender: profile.gender,
      birthDate: profile.birthDate,
    },
  });

  if (latestTemp) {
    // Body temperature — LOINC 8310-5, UCUM "Cel" (matches backend LoincCodeRegistry).
    entry.push({ resource: observation(profile.id, '8310-5', 'Body temperature', latestTemp.value, 'Cel', latestTemp.timestamp) });
  }
  if (latestPh) {
    // Vaginal fluid pH — LOINC 3040-3 (confirm exact code); pH is unitless.
    entry.push({ resource: observation(profile.id, '3040-3', 'pH of Vaginal fluid', latestPh.value, null, latestPh.timestamp) });
  }
  if (cycle) {
    entry.push({
      resource: {
        resourceType: 'Observation',
        status: 'final',
        code: { coding: [{ system: LOINC, code: '49033-4', display: 'Menstrual cycle phase' }] },
        subject: { reference: `Patient/${profile.id}` },
        valueString: `${cycle.phase} (day ${cycle.dayOfCycle} of ${cycle.cycleLength})`,
      },
    });
  }

  return { resourceType: 'Bundle', type: 'collection', entry };
}
