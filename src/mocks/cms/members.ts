// Members and Structures page content (Payload global "members-page" and
// collection "member-organisations"). District unions come from the CRM.

export const structureLevels = [
  { level: "National", title: "National office, Kampala", body: "The National Executive Council and secretariat speak for members to Parliament, ministries and partners.", count: "1" },
  { level: "Region", title: "Regional offices", body: "Northern, Eastern, Central and Western offices support district unions and coordinate projects.", count: "4" },
  { level: "District", title: "District unions", body: "Elected committees sit on district councils, monitor services and run local projects.", count: "112" },
  { level: "Local", title: "Sub-county, parish, village", body: "Members meet, form savings groups and raise problems with local leaders.", count: "Thousands" },
];

export type MemberOrganisation = { abbr: string; name: string; serves: string; href?: string };

/** The nine listed in the design mockups. NUDIPU to supply the full list of 19. */
export const memberOrganisations: MemberOrganisation[] = [
  { abbr: "UNAD", name: "Uganda National Association of the Deaf", serves: "Deaf people and Ugandan Sign Language" },
  { abbr: "UNAB", name: "Uganda National Association of the Blind", serves: "Blind and partially sighted people" },
  { abbr: "UNAPD", name: "Uganda National Action on Physical Disability", serves: "People with physical disabilities" },
  { abbr: "NUWODU", name: "National Union of Women with Disabilities of Uganda", serves: "Women and girls with disabilities" },
  { abbr: "MHU", name: "Mental Health Uganda", serves: "People with psychosocial disabilities" },
  { abbr: "UPPID", name: "Uganda Parents of Persons with Intellectual Disabilities", serves: "People with intellectual disabilities and families" },
  { abbr: "ESAU", name: "Epilepsy Support Association Uganda", serves: "People with epilepsy" },
  { abbr: "LPU", name: "Little People of Uganda", serves: "People of short stature" },
  { abbr: "DBU", name: "Deafblind Uganda", serves: "Deafblind people and their guides" },
];

export const regions = ["Northern", "Eastern", "Central", "Western"];
