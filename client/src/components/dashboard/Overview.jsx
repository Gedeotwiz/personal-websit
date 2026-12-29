import { GButton, GContainer, GText } from "../share";
import { sectionPaths } from "./constants";

function StatCard({ label, value, icon, tone }) {
  return (
    <GContainer className={`admin-stat-card ${tone}`}>
      <span className="admin-stat-icon" aria-hidden="true">
        {icon}
      </span>
      <GText className="admin-stat-label">{label}</GText>
      <strong>{value}</strong>
      <GText className="admin-stat-foot">Saved in this workspace</GText>
    </GContainer>
  );
}

export default function Overview({ collections, recentPosts, onNavigate }) {
  return (
    <>
      <div className="admin-section-heading">
        <div>
          <span className="admin-kicker">YOUR CONTROL ROOM</span>
          <h1>
            Good day, Gedeon <span className="admin-wave">✳</span>
          </h1>
          <GText>Here’s what’s happening across your personal website.</GText>
        </div>
      </div>
      <div className="admin-stats-grid">
        <StatCard
          label="Blog posts"
          value={collections.blogs.length}
          icon="▤"
          tone="mint"
        />
        <StatCard
          label="Experience"
          value={collections.experience.length}
          icon="◷"
          tone="peach"
        />
        <StatCard
          label="Projects"
          value={collections.projects.length}
          icon="◇"
          tone="lilac"
        />
        <StatCard
          label="Subscribers"
          value={collections.subscribers.length}
          icon="◎"
          tone="blue"
        />
      </div>
      <div className="admin-overview-grid">
        <section className="admin-overview-panel">
          <div className="admin-panel-heading">
            <div>
              <span className="admin-kicker">PUBLISHING</span>
              <h2>Recent blog posts</h2>
            </div>
            <GButton onClick={() => onNavigate(sectionPaths.blogs)}>
              View all
            </GButton>
          </div>
          {recentPosts.length ? (
            recentPosts.map((post) => (
              <article className="admin-recent-item" key={post.id}>
                <div className="admin-recent-thumb">
                  {post.image && <img src={post.image} alt="" />}
                </div>
                <div>
                  <strong>{post.title}</strong>
                  <span>
                    {post.category} · {post.date}
                  </span>
                </div>
                <b className="admin-status-draft">Saved</b>
              </article>
            ))
          ) : (
            <GText className="admin-panel-empty">
              Your latest posts will show up here.
            </GText>
          )}
        </section>
        <section className="admin-overview-panel admin-quick-panel">
          <span className="admin-kicker">QUICK START</span>
          <h2>Build your story</h2>
          <GText>
            Add a new post, log an experience, or share a project with your
            visitors.
          </GText>
          <div className="admin-quick-actions">
            <GButton onClick={() => onNavigate(`${sectionPaths.blogs}/post`)}>
              ＋ Write a blog post
            </GButton>
            <GButton
              onClick={() => onNavigate(`${sectionPaths.projects}/post`)}
            >
              ＋ Add a project
            </GButton>
          </div>
        </section>
      </div>
    </>
  );
}
