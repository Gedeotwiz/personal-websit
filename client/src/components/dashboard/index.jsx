import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GText } from "../share";
import BlogPage from "./blog/BlogPage";
import CertificatesPage from "./certificates/CertificatesPage";
import CommentsPage from "./comments/CommentsPage";
import ExperiencePage from "./experience/ExperiencePage";
import MediaPage from "./media/MediaPage";
import Overview from "./Overview";
import ProjectsPage from "./projects/ProjectsPage";
import SubscribersPage from "./subscribers/SubscribersPage";
import {
  formatDate,
  sectionPaths,
  sectionTitles,
  sectionFromPath,
} from "./constants";
import { readCollection, writeCollection } from "./store";
import "../../styles/dashboard.css";

const collectionNames = [
  "blogs",
  "experience",
  "projects",
  "comments",
  "subscribers",
];

function loadCollections() {
  return Object.fromEntries(
    collectionNames.map((name) => [name, readCollection(name)]),
  );
}

function getBreadcrumbs(section, isEditor, isEditing) {
  if (section === "overview") return ["Overview"];
  if (section === "blogs")
    return isEditor ? ["Blog", isEditing ? "Edit" : "Post"] : ["Blogs"];
  if (section === "experience")
    return isEditor
      ? ["Experience", isEditing ? "Edit" : "Post"]
      : ["Experience"];
  if (section === "projects")
    return isEditor ? ["Projects", isEditing ? "Edit" : "Post"] : ["Projects"];
  return [sectionTitles[section]];
}

export default function DashboardIndex() {
  const location = useLocation();
  const navigate = useNavigate();
  const [collections, setCollections] = useState(loadCollections);
  const activeSection = sectionFromPath(location.pathname);
  const basePath = sectionPaths[activeSection];
  const path = location.pathname.replace(/\/$/, "");
  const isEditor =
    ["blogs", "experience", "projects"].includes(activeSection) &&
    (path === `${basePath}/post` || path.startsWith(`${basePath}/post/`));
  const lastPathPart = path.split("/").pop();
  const isEditing = isEditor && lastPathPart !== "post";
  const breadcrumbs = getBreadcrumbs(activeSection, isEditor, isEditing);
  const pageTitle = breadcrumbs[breadcrumbs.length - 1];
  const recentPosts = useMemo(
    () =>
      [...collections.blogs]
        .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))
        .slice(0, 4)
        .map((post) => ({ ...post, date: formatDate(post.date) })),
    [collections.blogs],
  );

  function saveItem(section, item) {
    const currentItems = collections[section];
    const updated = currentItems.some((entry) => entry.id === item.id)
      ? currentItems.map((entry) => (entry.id === item.id ? item : entry))
      : [item, ...currentItems];
    setCollections((current) => ({ ...current, [section]: updated }));
    writeCollection(section, updated);
  }

  function deleteItem(section, id) {
    const updated = collections[section].filter((item) => item.id !== id);
    setCollections((current) => ({ ...current, [section]: updated }));
    writeCollection(section, updated);
  }

  const contentProps = {
    items: collections[activeSection] || [],
    onSave: saveItem,
    onDelete: deleteItem,
  };

  let page;
  switch (activeSection) {
    case "blogs":
      page = <BlogPage {...contentProps} />;
      break;
    case "experience":
      page = <ExperiencePage {...contentProps} />;
      break;
    case "projects":
      page = <ProjectsPage {...contentProps} />;
      break;
    case "comments":
      page = (
        <CommentsPage items={collections.comments} onDelete={deleteItem} />
      );
      break;
    case "subscribers":
      page = <SubscribersPage items={collections.subscribers} />;
      break;
    case "media":
      page = <MediaPage />;
      break;
    case "documents":
      page = <CertificatesPage />;
      break;
    default:
      page = (
        <Overview
          collections={collections}
          recentPosts={recentPosts}
          onNavigate={navigate}
        />
      );
  }

  return (
    <main className="admin-main">
      <header className="admin-topbar">
        <div className="admin-mobile-brand">
          GEDEON<span>.</span>
        </div>
        <div className="admin-breadcrumb">
          <span className="admin-breadcrumb-root">Workspace</span>
          {breadcrumbs.map((crumb, index) => (
            <span key={`${crumb}-${index}`} className="admin-breadcrumb-part">
              <i>/</i>
              {crumb}
            </span>
          ))}
        </div>
        <div className="admin-topbar-right">
          <GText as="span" className="admin-topbar-date">
            {new Intl.DateTimeFormat(undefined, { dateStyle: "full" }).format(
              new Date(),
            )}
          </GText>
          <span className="admin-user-avatar">TG</span>
        </div>
      </header>
      <div className="admin-content" aria-label={`${pageTitle} workspace`}>
        {page}
      </div>
    </main>
  );
}
