// Media page content (Payload collection "videos" and global "media").
// Videos are the ones on NUDIPU's YouTube channel in December 2026, plus one
// news report by UBC. `signed` and `captioned` were set by looking at sample
// frames of each video: an interpreter on screen, or English text burned in.
// Posters are the YouTube thumbnails, kept in /public so that nothing loads
// from YouTube until a visitor presses play.

export const channelUrl = "https://www.youtube.com/channel/UC7djw_te3yZBbfQoNnoUjwg";

export type VideoKind = "documentary" | "health" | "event" | "tv";

export type VideoEntry = {
  youtubeId: string;
  title: string;
  summary?: string;
  kind: VideoKind;
  date: string;
  /** Length in seconds. */
  seconds: number;
  signed?: boolean;
  captioned?: boolean;
};

/** The video at the top of the page. */
export const featuredVideo = "9k-GdEBrz_Y";

export const videos: VideoEntry[] = [
  { youtubeId: "5Fw8RNMpSBA", title: "Anthem for persons with disabilities", kind: "event", date: "2026-12-09", seconds: 166 },
  { youtubeId: "gd99rcCaM0k", title: "Our inclusive education programme", summary: "With support from the Norwegian Association of Disabled.", kind: "documentary", date: "2026-06-11", seconds: 692, captioned: true },
  { youtubeId: "hlJ7PkiSGLc", title: "International Women's Day 2026: a message from our CEO", kind: "event", date: "2026-03-07", seconds: 167, captioned: true },
  { youtubeId: "sxAAnaWuB3A", title: "Disability inclusion in Uganda's prisons", kind: "documentary", date: "2026-02-20", seconds: 931, captioned: true },
  { youtubeId: "KfgN8btfbdA", title: "Advocacy Day Marathon 2025", summary: "At Kyadondo Rugby Grounds, Kampala.", kind: "event", date: "2025-11-10", seconds: 140, captioned: true },
  { youtubeId: "dsWd1bipPEY", title: "Access to justice", summary: "Women and girls with disabilities in Moroto who have survived domestic violence. Made with ASF.", kind: "documentary", date: "2025-08-18", seconds: 968, signed: true, captioned: true },
  { youtubeId: "YE1k6RxF-hk", title: "Displaced by mudslides in Kasese, 2024", summary: "How the disaster affected persons with disabilities.", kind: "documentary", date: "2025-04-02", seconds: 669 },
  { youtubeId: "9k-GdEBrz_Y", title: "iSAVE: saving and earning together, 2024", summary: "Inside our inclusive savings groups programme.", kind: "documentary", date: "2025-04-02", seconds: 1047, signed: true, captioned: true },
  { youtubeId: "mJNVyTdGKg8", title: "Inclusive health and rehabilitation, episode 1", summary: "The barriers people face in getting health care.", kind: "health", date: "2024-12-18", seconds: 212, signed: true },
  { youtubeId: "s25QX40jcT8", title: "Inclusive health and rehabilitation, episode 2", kind: "health", date: "2024-12-18", seconds: 192, signed: true },
  { youtubeId: "tdE0HAlHby8", title: "Inclusive health and rehabilitation, episode 3", kind: "health", date: "2024-12-18", seconds: 186, signed: true },
  { youtubeId: "nHLXbGRl5So", title: "Inclusive health and rehabilitation, episode 4", kind: "health", date: "2024-12-18", seconds: 189, signed: true },
  { youtubeId: "a9yKIefEDkI", title: "Inclusive health and rehabilitation, episode 5", kind: "health", date: "2024-12-18", seconds: 181, signed: true },
  { youtubeId: "G8j9hH2gCWc", title: "Advocacy Day 2024: food security for all", summary: "Our anniversary celebration at Bishop West Primary School, Mukono.", kind: "event", date: "2024-12-17", seconds: 1348 },
  { youtubeId: "WuwcHKVZMKE", title: "Standard Chartered gives 50 million shillings to NUDIPU", summary: "News report by UBC Television, for work in Kalangala district.", kind: "tv", date: "2024-11-30", seconds: 117 },
  { youtubeId: "HTq7wPGUMYE", title: "International Albinism Awareness Day 2024", kind: "event", date: "2024-06-13", seconds: 85 },
  { youtubeId: "qsiXr_I4Frc", title: "Inclusive livelihoods in Kasese and Buvuma", summary: "Made with CBM.", kind: "documentary", date: "2024-06-11", seconds: 926, signed: true, captioned: true },
  { youtubeId: "fxoHILANEo4", title: "Training councillors in Mpigi district", summary: "News report by Top TV.", kind: "tv", date: "2024-06-11", seconds: 348 },
  { youtubeId: "1JbvIPeOFeE", title: "Talk show: inclusive education for learners with disabilities", summary: "Education Forum on UBC TV.", kind: "tv", date: "2022-07-29", seconds: 3601, signed: true },
];

/** PDFs that are not press statements. Files are WordPress uploads paths. */
export const printFeatures = [
  { title: "NUDIPU Magazine 2025", body: "Stories from our programmes and members.", file: "2026/04/NUDIPU-MAGAZINE-2025-a4-5-compressed.pdf", size: "5.3 MB" },
  { title: "Newspaper supplement: NUDIPU at 35", body: "One page on 35 years of work for disability inclusion.", file: "2023/08/article-of-NUDIPU-At35.pdf", size: "1.5 MB" },
  { title: "Photo archive 2022", body: "74 pages of captioned photos from the year.", file: "2023/09/Communications-picture-Gallery.pdf", size: "9.8 MB" },
];
