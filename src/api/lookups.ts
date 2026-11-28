import { apiGet, apiPost } from './client';
import type {
  NamedLookup,
  DistrictLookup,
  SectorLookup,
  CelluleLookup,
  VillageLookup,
} from '../types/lookup';

// ── Member-form dropdown data ─────────────────────────────────────────────────
// Routes are mounted under /v1/members/... in routes/api.php.

export const getOccupations = (): Promise<NamedLookup[]> => apiGet('/members/occupations');
export const getTalents = (): Promise<NamedLookup[]> => apiGet('/members/talents');
export const getSpiritualGifts = (): Promise<NamedLookup[]> => apiGet('/members/spiritual-gifts');
export const getEducations = (): Promise<NamedLookup[]> => apiGet('/members/educations');
export const getDepartments = (): Promise<NamedLookup[]> => apiGet('/members/departments');

// List of churches (for the "which church do they belong to" field shown when
// a member is marked as not an official member of this church, i.e. a
// visitor/attendee) — GET /churches, read-only like the other lookups above.
export const getChurches = (): Promise<NamedLookup[]> => apiGet('/churches');

export const getFacultiesForEducation = (educationId: number): Promise<NamedLookup[]> =>
  apiGet(`/members/educations/${educationId}/faculties`);

export const getChurchResponsibilitiesForDepartment = (departmentId: number): Promise<NamedLookup[]> =>
  apiGet(`/members/departments/${departmentId}/church-responsibilities`);

// ── "Not on the list?" creation ───────────────────────────────────────────────
// Confirmed live (re-checked against the current api-docs.json): talents,
// spiritual gifts, occupations, education levels, faculties (per education),
// and church responsibilities (per department) all now accept POST with a
// trimmed, case-insensitive-unique `name`, returning the created { id, name }.
// This previously 405'd on every one of these routes; the backend has since
// added real create endpoints for all six under the new church-governance
// update, so the "AddOtherField" UI can be wired back up to them.
export const createTalent = (name: string): Promise<NamedLookup> => apiPost('/members/talents', { name });
export const createSpiritualGift = (name: string): Promise<NamedLookup> =>
  apiPost('/members/spiritual-gifts', { name });
export const createOccupation = (name: string): Promise<NamedLookup> => apiPost('/members/occupations', { name });
export const createEducation = (name: string): Promise<NamedLookup> => apiPost('/members/educations', { name });

export const createFacultyForEducation = (educationId: number, name: string): Promise<NamedLookup> =>
  apiPost(`/members/educations/${educationId}/faculties`, { name });

export const createChurchResponsibilityForDepartment = (departmentId: number, name: string): Promise<NamedLookup> =>
  apiPost(`/members/departments/${departmentId}/church-responsibilities`, { name });

// Still GET-only, confirmed live: no POST /members/departments route exists,
// so new departments themselves can't be created from the frontend — only
// new responsibilities under an existing department.

// ── Geography (province -> district -> sector -> cellule -> village) ─────────
// Note the backend's route shape is flat, e.g. GET /v1/{province}/districts,
// not GET /v1/provinces/{province}/districts.

export const getProvinces = (): Promise<NamedLookup[]> => apiGet('/provinces');
export const getDistrictsForProvince = (provinceId: number): Promise<DistrictLookup[]> =>
  apiGet(`/${provinceId}/districts`);
export const getSectorsForDistrict = (districtId: number): Promise<SectorLookup[]> =>
  apiGet(`/${districtId}/sectors`);
export const getCellulesForSector = (sectorId: number): Promise<CelluleLookup[]> =>
  apiGet(`/${sectorId}/cellules`);
export const getVillagesForCellule = (celluleId: number): Promise<VillageLookup[]> =>
  apiGet(`/${celluleId}/villages`);
