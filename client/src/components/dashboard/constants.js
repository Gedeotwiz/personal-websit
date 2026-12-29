export const sectionTitles = {
  overview: "Overview",
  blogs: "Blog posts",
  experience: "Experience",
  projects: "Projects",
  comments: "Comments",
  subscribers: "Subscribers",
  media: "Media library",
  documents: "Certificates",
};

export const sectionPaths = {
  overview: "/admin",
  blogs: "/admin/blog",
  experience: "/admin/experiance",
  projects: "/admin/projects",
  comments: "/admin/comments",
  subscribers: "/admin/subscribers",
  media: "/admin/media",
  documents: "/admin/certificates",
};

export function formatDate(date) {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
    parsed,
  );
}

export function sectionFromPath(pathname) {
  if (pathname === "/admin" || pathname === "/admin/") return "overview";
  if (pathname.startsWith("/admin/blog")) return "blogs";
  if (
    pathname.startsWith("/admin/experiance") ||
    pathname.startsWith("/admin/experience")
  )
    return "experience";
  if (pathname.startsWith("/admin/projects")) return "projects";
  if (pathname.startsWith("/admin/comments")) return "comments";
  if (pathname.startsWith("/admin/subscribers")) return "subscribers";
  if (pathname.startsWith("/admin/media")) return "media";
  if (pathname.startsWith("/admin/certificates")) return "documents";
  return "overview";
}
