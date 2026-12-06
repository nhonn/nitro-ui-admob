/**
 * The age treatment applied to ad requests: `child` covers child-directed treatment (COPPA), `teen` covers users
 * under the age of consent. Consult your legal counsel; setting it certifies that it is accurate.
 */
export type AdmobAgeRestrictedTreatment = 'unspecified' | 'child' | 'teen'
