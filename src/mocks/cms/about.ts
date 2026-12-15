// About page content (Payload global "about" and collections "people", "partners").
// Leadership and staff come from nudipu.org/team.

// Vision, mission, values, beliefs and priorities are NUDIPU's own wording,
// from nudipu.org/about.
export const vision = "A just and fair society where persons with disabilities live a prosperous and dignified life.";
export const mission = "To advocate for the rights of persons with disabilities in a unified voice for improved livelihoods.";
export const values = ["Accountability and transparency", "Respect and equality", "Team spirit", "Equity", "Unity in diversity"];

export const intro = [
  "The National Union of Disabled Persons of Uganda is an indigenous umbrella organisation of persons with disabilities, formed on 14 November 1987. It brings together every category of disability: physical, sensory, intellectual and mental.",
  "From the start NUDIPU has worked to break the tradition of treating persons with disabilities as objects of charity, rather than full participants in Uganda's development.",
];

/** The beliefs that guide NUDIPU's work. */
export const beliefs = ["Nothing for us without us", "Disability is not inability", "Unity and working together"];

/** Strategic plan 2025–2029, agreed with organisations of persons with disabilities. */
export const priorities = [
  { title: "Advocacy for inclusive policies", body: "Making sure disability-friendly laws and policies are enforced, in health, education, employment and accessibility." },
  { title: "Socio-economic empowerment", body: "Tackling poverty through vocational training, entrepreneurship, financial literacy and job placement, with microfinance partners and mentors." },
  { title: "Capacity building", body: "Stronger governance and resource management in district unions and member organisations, through leadership training, tools and support." },
  { title: "Information systems", body: "Better data on persons with disabilities, through an upgraded knowledge management system, for evidence-based advocacy." },
  { title: "Institutional development", body: "Resource mobilisation, staff development, infrastructure and decentralised operations, so the union lasts." },
];

export const timeline = [
  { year: "1987", title: "NUDIPU is founded", body: "Disability groups unite to speak to government with one voice." },
  { year: "1995", title: "Rights in the Constitution", body: "Uganda's Constitution recognises the rights of persons with disabilities." },
  { year: "2006", title: "First disability Act", body: "The Persons with Disabilities Act becomes law after years of campaigning." },
  { year: "2008", title: "UN Convention ratified", body: "Uganda ratifies the UN Convention on the Rights of Persons with Disabilities." },
  { year: "2020", title: "A stronger law", body: "The Persons with Disabilities Act 2020 replaces the 2006 Act." },
  { year: "Today", title: "112 district unions", body: "A union present in nearly every district of Uganda." },
];

export const governanceTiers = [
  { title: "National Delegates' Conference", body: "The supreme body. Elects the National Executive Council and sets policy." },
  { title: "National Executive Council", body: "Leads the union between conferences and oversees the secretariat." },
  { title: "Secretariat, Kampala", body: "Staff led by the Executive Director run programmes and day-to-day work." },
  { title: "District unions", body: "112 unions represent members to district councils and run local projects." },
  { title: "Sub-county, parish and village", body: "Where members meet, organise and raise issues first." },
];

export type Person = {
  name: string;
  role: string;
  /** "Board of directors", "Management", or the staff team. */
  team: string;
  /** WordPress uploads path (from nudipu.org/team) or a /images path. */
  photo?: string;
};

// From nudipu.org/team, in the order listed there.
export const people: Person[] = [
  { name: "Aero Ketty", role: "Chairperson", team: "Board of directors", photo: "2024/08/CHAIR-scaled.jpeg" },
  { name: "Moses Serwadda", role: "Vice Chairperson; representative for persons with hearing impairment", team: "Board of directors", photo: "2026/07/vice-chairperson--238x300.jpg" },
  { name: "Mustafa Sabila", role: "General Secretary; representative for Eastern Region", team: "Board of directors", photo: "2025/01/SABILA.jpg" },
  { name: "Ogik Peter", role: "Treasurer; representative for persons with albinism", team: "Board of directors", photo: "2025/01/PETER.jpg" },
  { name: "Canon David Matsiko", role: "Representative for persons with physical disabilities", team: "Board of directors", photo: "2025/03/canon.jpeg" },
  { name: "Mukasa Edward", role: "Representative for parents of children with disabilities", team: "Board of directors", photo: "2025/02/IMG_5786.jpg" },
  { name: "Eunice Asiimwe", role: "Representative for Western Region", team: "Board of directors", photo: "2025/05/edit.jpg" },
  { name: "Stella Kabugho", role: "Representative for youth with disabilities", team: "Board of directors", photo: "2025/05/edit-2.jpg" },
  { name: "Night Grace", role: "Representative for persons with visual impairment", team: "Board of directors", photo: "2025/01/GRACE.jpg" },
  { name: "Shamim Wakobera", role: "Representative for persons with dwarfism", team: "Board of directors", photo: "2025/05/shamim.jpg" },
  { name: "John Mwangaike", role: "Representative for persons living with epilepsy", team: "Board of directors", photo: "2025/01/EWAFU-1.jpg" }, // On nudipu.org this photo file is named EWAFU-1; check it is the right person.
  { name: "Faidah Judith", role: "Representative for persons who are deafblind", team: "Board of directors", photo: "2025/01/FAIDAH.jpg" },
  { name: "Ewatu Geofrey", role: "Representative for persons with mental health conditions", team: "Board of directors", photo: "2025/01/EWAFU-2.jpg" },
  { name: "Kobusingye Anne", role: "Representative for women with disabilities", team: "Board of directors", photo: "2025/01/ANNE.jpg" },
  { name: "Kyozira Esther", role: "Chief Executive Officer", team: "Management", photo: "2024/08/CEO-II.jpg" },
  { name: "Dennis Mpamizo", role: "Director Finance and Administration", team: "Management", photo: "2025/05/WhatsApp-Image-2025-05-08-at-1.55.53-PM.jpeg" },
  { name: "Stanley Ekanya", role: "Business Development Manager", team: "Management", photo: "2025/11/WhatsApp-Image-2025-11-24-at-3.24.58-PM-1.jpeg" },
  { name: "Nabaasa Sarah", role: "Human Resource and Administration Officer", team: "Human resources", photo: "2025/05/sarah-scaled.jpeg" },
  { name: "Iga Fred", role: "Information Technology Assistant", team: "Administration", photo: "2026/05/IGA-FRED.jpeg" },
  { name: "Rina Asasira", role: "Procurement Assistant", team: "Administration", photo: "2026/05/ASASIRA-RINA.jpeg" },
  { name: "Noah Muwanika", role: "Administrative Assistant", team: "Administration", photo: "2026/05/NOAH-MUWANIKA-1-1.jpg" },
  { name: "Patricia Nakagulire", role: "Administrative Assistant", team: "Administration", photo: "2026/05/NAKAGULIRE-PATRICIA-scaled.jpg" },
  { name: "Musa Muhamood", role: "Finance Manager", team: "Finance", photo: "2026/05/MUSA-MUHAMOOD-233x300.jpg" },
  { name: "Namuganza Syda Debuni", role: "Finance Officer", team: "Finance", photo: "2026/05/SYDA.jpeg" },
  { name: "Namugayi Justine", role: "Finance Officer", team: "Finance", photo: "2026/06/WhatsApp-Image-2026-06-02-at-11.18.09-AM-1-1-768x716.jpeg" },
  { name: "Tusubira Edson", role: "Finance Officer", team: "Finance", photo: "2023/10/WhatsApp-Image-2023-10-16-at-08.58.41_479d9c47-226x300.jpg" },
  { name: "Nanyonga Mary", role: "Finance Assistant", team: "Finance", photo: "2025/10/edit.jpg" },
  { name: "Odwar Denis", role: "Programme Manager", team: "Programmes", photo: "2023/08/odwar.jpg" },
  { name: "Ssennoga Martin Kigozi", role: "Programme Manager", team: "Programmes", photo: "2026/05/MARTIN-SSENOGGA.jpeg" },
  { name: "Oyuki Yofisa", role: "Programme Manager", team: "Programmes", photo: "2023/08/oyuki.jpg" },
  { name: "Luyima Ronald", role: "Programme Officer", team: "Programmes", photo: "2023/08/luyima.jpg" },
  { name: "Kobusinge Lydia", role: "Programme Officer", team: "Programmes", photo: "2024/08/LYDIA-2.jpg" },
  { name: "Popurus Aisu", role: "Programme Officer", team: "Programmes", photo: "2026/05/AISU-POPURUS.jpeg" },
  { name: "Seera Leah Dianah", role: "Programme Officer", team: "Programmes", photo: "2023/08/diana.jpg" },
  { name: "Ayina Tonny", role: "Programme Officer", team: "Programmes", photo: "2026/05/TONNY-AYINA-scaled.jpg" },
  { name: "Wolukawu Ambrose", role: "Programme Officer", team: "Programmes", photo: "2026/05/AMBROSE-WOLUKAWU-150x150.jpg" },
  { name: "Nangosi David", role: "Programme Officer", team: "Programmes", photo: "2026/06/WhatsApp-Image-2026-05-29-at-3.42.10-PM-225x300.jpeg" },
  { name: "Musinguzi Julius", role: "Programme Officer", team: "Programmes", photo: "2026/05/WhatsApp-Image-2026-05-21-at-11.13.15-AM.jpeg" },
  { name: "Nkulinga Solomon Collins", role: "Programme Officer", team: "Programmes", photo: "2023/08/SOLOMON.jpg" },
  { name: "Allan Kabaale", role: "Disability Inclusion Advisor", team: "Programmes", photo: "2026/06/WhatsApp-Image-2026-06-02-at-11.04.35-AM.jpeg" },
  { name: "Jackie Cherotich", role: "Programme Assistant", team: "Programmes", photo: "2025/03/WhatsApp-Image-2025-03-18-at-12.29.15-PM-233x300.jpeg" },
  { name: "Josephine Acham", role: "Programme Assistant", team: "Programmes", photo: "elementor/thumbs/JOSE-scaled-r5ihfdpullpdxc4s2k014rhjxuy8vle2k5censtc20.jpg" },
  { name: "Deo Nuwagira", role: "Programme Assistant", team: "Programmes", photo: "2026/05/DEOGRATIUS-NUWAGIRA.jpeg" },
  { name: "Geriga Emmanuel", role: "Programme Assistant", team: "Programmes", photo: "2026/06/GERIGA.png" },
  { name: "Jingo Zawadi", role: "Programme Assistant", team: "Programmes", photo: "2026/05/WhatsApp-Image-2026-05-19-at-6.46.47-PM.jpeg" },
  { name: "Turyahiirwa Goretti", role: "Programme Assistant", team: "Programmes", photo: "2023/08/GORETTI.jpg" },
  { name: "Fiona Akullo", role: "Programme Assistant", team: "Programmes", photo: "2026/01/WhatsApp-Image-2026-01-08-at-12.14.16-AM.jpeg" },
  { name: "Nuwebuhingiro Mark", role: "Programme Assistant", team: "Programmes", photo: "2026/05/MARK-NIWEBUHINGIRO.png" },
  { name: "James Debo Lule", role: "Programme Assistant", team: "Programmes", photo: "2024/12/debo-scaled.jpg" },
  { name: "Maureen Kalungi", role: "Programme Assistant", team: "Programmes", photo: "2026/01/WhatsApp-Image-2026-01-06-at-3.09.54-PM.jpeg" },
  { name: "Hamba James", role: "Programme Assistant", team: "Programmes", photo: "2026/01/HAMBA-2.jpg" },
  { name: "Peter Nyombi", role: "Programme Assistant", team: "Programmes", photo: "2025/10/WhatsApp-Image-2025-10-20-at-11.19.17-AM.jpeg" },
  { name: "Alice Nandutu", role: "Programme Assistant", team: "Programmes", photo: "2025/05/WhatsApp-Image-2025-05-04-at-3.54.44-PM-211x300.jpeg" },
  { name: "Luyinda Hindu", role: "Youth Advocate", team: "Programmes", photo: "2026/04/IMG-20241125-WA0107-2.jpg" },
  { name: "Mugisa Robert", role: "Programme Assistant", team: "Programmes", photo: "2023/08/ROBERT-1.jpg" },
  { name: "Jackson Buyinza", role: "Youth Advocate", team: "Programmes", photo: "2026/06/WhatsApp-Image-2026-05-22-at-1.24.45-PM.jpeg" },
  { name: "Vincent Vudriko", role: "Programme Assistant", team: "Programmes", photo: "2026/05/VUDRIKO-VINCENT.jpeg" },
  { name: "Mbabazi Joanita", role: "Communications Assistant", team: "Communications", photo: "2023/10/adkwe.png" },
  { name: "Okucu Morris Ayen", role: "Monitoring, Evaluation and Learning Manager", team: "Monitoring, evaluation and learning", photo: "2026/06/AYEN-MORRIS.jpeg" },
  { name: "Benjamin Ayebale", role: "Monitoring, Evaluation and Learning Officer", team: "Monitoring, evaluation and learning", photo: "2025/05/zx-233x300.jpg" },
  { name: "Ojirot Sarah", role: "Sign Language Interpreter", team: "Reasonable accommodation support", photo: "2023/10/sara.jpg" },
  { name: "Dinavence Asiimire", role: "Personal Assistant", team: "Reasonable accommodation support", photo: "2025/10/edit-227x300.jpeg" },
  { name: "Rose Katushabe", role: "Personal Assistant", team: "Reasonable accommodation support", photo: "2025/10/rose-katushabe-.png" },
  { name: "Kizza Faluku", role: "Personal Assistant", team: "Reasonable accommodation support", photo: "2026/04/DSC1702.jpg" },
  { name: "Apio Paska", role: "Sign Language Interpreter", team: "Reasonable accommodation support", photo: "2026/04/IMG-20250423-WA0030.jpg" },
  { name: "Ouni Tonny", role: "Personal Assistant", team: "Reasonable accommodation support", photo: "2026/05/TONNY-OUNI-scaled.jpg" },
  { name: "Nannozi Florence", role: "Personal Assistant", team: "Reasonable accommodation support", photo: "elementor/thumbs/WhatsApp-Image-2023-10-16-at-07.39.39_4a832ab2-ql1lri8a4kciqox98c1s2n9a4w27adys5fitbqpu14.jpg" },
  { name: "Khadijjah Kebba", role: "Personal Assistant", team: "Reasonable accommodation support", photo: "2026/05/KEBBA-KHADIJJAH.jpeg" },
  { name: "Victoria Nakawojwa", role: "Personal Assistant", team: "Reasonable accommodation support", photo: "2026/08/VICTORIA-NAKAWOJWA.png" },
];

/** Partner logos to come; `name` is shown until a logo is uploaded. */
export const partners: { name: string; logo?: string; href?: string }[] = [
  { name: "Uganda Society for Disabled Children (USDC)" },
  { name: "Humanity & Inclusion" },
  { name: "CBM" },
  { name: "Partner to confirm" },
  { name: "Partner to confirm" },
  { name: "Partner to confirm" },
];

export const accountability = [
  { tag: "Reports", title: "Annual reports", body: "What we did each year, where we worked and what changed.", link: "Read the 2025 report", href: "/resources" },
  { tag: "Finance", title: "Audited accounts", body: "Independent audits of our income and spending, published every year.", link: "See the accounts", href: "/resources" },
  { tag: "Speak up", title: "Whistle Blower", body: "Report fraud, abuse or misconduct in confidence. You don't have to give your name.", link: "Make a report", href: "/whistleblower" },
];
