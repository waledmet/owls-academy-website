/*
Each course has this shape:
{
  id: string,
  title: { ar: string, en: string },
  description: { ar: string, en: string },
  category: { ar: string, en: string },
  level: { ar: string, en: string },
  status: "draft" or "published",
  thumbnail: optional relative image path,
  youtubePlaylistUrl: optional public HTTPS URL,
  githubRepositoryUrl: optional public HTTPS URL,
  lessons: [{ title: { ar: string, en: string }, url: optional public HTTPS URL }],
  publicationDate: optional ISO date (YYYY-MM-DD)
}
*/
const courses = [];
