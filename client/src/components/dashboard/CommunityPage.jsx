import { GButton, GContainer, GText } from "../share";
import { formatDate, sectionTitles } from "./constants";

export default function CommunityPage({ section, items, onDelete }) {
  const isComments = section === "comments";
  return (
    <>
      <div className="admin-section-heading">
        <div>
          <span className="admin-kicker">COMMUNITY</span>
          <h1>{sectionTitles[section]}</h1>
          <GText>
            {isComments
              ? "Review and moderate comments left on your posts."
              : "People who signed up to hear from you."}
          </GText>
        </div>
      </div>
      {items.length ? (
        <div className="admin-community-list">
          {items.map((item) => (
            <article
              className="admin-community-card"
              key={item.id || item.email}
            >
              <div className="admin-user-avatar">
                {(item.name || item.email || "?").slice(0, 2).toUpperCase()}
              </div>
              <div className="admin-community-copy">
                <strong>{item.name || item.email || "Anonymous"}</strong>
                <GText>
                  {isComments
                    ? item.comment || item.text || "Comment text unavailable"
                    : item.email}
                </GText>
                <small>{formatDate(item.createdAt || item.date)}</small>
              </div>
              {isComments && (
                <GButton
                  className="danger"
                  onClick={() => onDelete(section, item.id)}
                >
                  Delete comment
                </GButton>
              )}
            </article>
          ))}
        </div>
      ) : (
        <GContainer className="admin-empty">
          <span>{isComments ? "◌" : "◎"}</span>
          <h3>No {sectionTitles[section].toLowerCase()} yet</h3>
          <GText>
            {isComments
              ? "New comments will appear here when visitors leave them."
              : "New subscribers will appear here when they join."}
          </GText>
        </GContainer>
      )}
    </>
  );
}
