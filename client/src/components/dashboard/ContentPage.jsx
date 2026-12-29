import { useLocation, useNavigate } from "react-router-dom";
import { GButton, GContainer, GImage, GText } from "../share";
import { formatDate } from "./constants";

export default function ContentPage({
  section,
  title,
  label,
  basePath,
  items,
  FormComponent,
  onSave,
  onDelete,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname.replace(/\/$/, "");
  const editorOpen =
    path === `${basePath}/post` || path.startsWith(`${basePath}/post/`);
  const lastSegment = path.split("/").pop();
  const editing =
    editorOpen && lastSegment !== "post"
      ? items.find((item) => item.id === lastSegment)
      : null;

  function save(form) {
    onSave(section, {
      ...form,
      id: editing?.id || crypto.randomUUID(),
      updatedAt: new Date().toISOString(),
    });
    navigate(basePath);
  }

  if (editorOpen) {
    return (
      <>
        <GButton className="admin-back-link" onClick={() => navigate(basePath)}>
          ← Back to {title.toLowerCase()}
        </GButton>
        <FormComponent
          key={editing?.id || `new-${section}`}
          initialValue={editing}
          onSubmit={save}
          onCancel={() => navigate(basePath)}
        />
      </>
    );
  }

  return (
    <>
      <div className="admin-section-heading">
        <div>
          <span className="admin-kicker">YOUR CONTENT</span>
          <h1>{title}</h1>
          <GText>Write, update, and organize what appears on your site.</GText>
        </div>
        <GButton
          className="admin-button-primary"
          onClick={() => navigate(`${basePath}/post`)}
        >
          ＋ New {label}
        </GButton>
      </div>
      <div className="admin-list-heading">
        <h2>All {title.toLowerCase()}</h2>
        <span>{items.length} total</span>
      </div>
      {items.length ? (
        <div className="admin-record-list">
          {items.map((item) => {
            const itemTitle = item.title || item.role || item.name;
            const description =
              item.excerpt ||
              item.organization ||
              item.category ||
              "No summary added";
            return (
              <article className="admin-record" key={item.id}>
                {item.image && (
                  <GImage
                    className="admin-record-image"
                    src={item.image}
                    alt=""
                  />
                )}
                <div className="admin-record-copy">
                  <div className="admin-record-meta">
                    <span>{item.category || item.location || title}</span>
                    {item.date && <time>{formatDate(item.date)}</time>}
                  </div>
                  <h3>{itemTitle}</h3>
                  <GText>{description}</GText>
                </div>
                <div className="admin-record-actions">
                  <GButton
                    onClick={() => navigate(`${basePath}/post/${item.id}`)}
                  >
                    Edit
                  </GButton>
                  <GButton
                    className="danger"
                    onClick={() => onDelete(section, item.id)}
                  >
                    Delete
                  </GButton>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <GContainer className="admin-empty">
          <span>✳</span>
          <h3>No {title.toLowerCase()} yet</h3>
          <GText>Create your first {label} to get started.</GText>
        </GContainer>
      )}
    </>
  );
}
