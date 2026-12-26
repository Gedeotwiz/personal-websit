import { useEffect, useState } from "react";

const articles = [
  {
    id: "clear-purposeful-interfaces",
    category: "Product & design",
    title: "A good interface starts with a clear task",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Laptop on a desk with a code editor open",
    date: "2026-06-12",
    excerpt:
      "Useful interfaces help people understand what they can do and what will happen next.",
    paragraphs: [
      "Before choosing colors or adding animation, it helps to understand the task a person came to complete. A clear goal gives every part of the interface a reason to be there.",
      "Good labels, useful feedback and a sensible order can make a product feel easier without adding more features. The details work best when they support the task instead of competing with it.",
    ],
  },
  {
    id: "thoughtful-payment-flows",
    category: "Engineering",
    title: "The small details behind a smoother payment flow",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Customer completing a card payment at a counter",
    date: "2026-05-20",
    excerpt:
      "Payment screens need to make the next step and the result easy to understand.",
    paragraphs: [
      "A payment flow has several moments where clear feedback matters: choosing a method, confirming the amount, waiting for a response and showing the final result.",
      "Keeping those states distinct helps people know whether to wait, try again or continue. Thoughtful error messages and a clear confirmation are part of the experience, not an afterthought.",
    ],
  },
  {
    id: "collaboration-that-moves-work-forward",
    category: "Teams & collaboration",
    title: "Small habits that help a team move forward",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Colleagues collaborating around a table",
    date: "2026-04-08",
    excerpt:
      "Shared context and clear communication make it easier to turn a task into finished work.",
    paragraphs: [
      "A team can move more smoothly when everyone understands the goal, the next step and who is responsible for it. Writing down decisions also helps people pick up the work later without losing context.",
      "Regular check-ins do not need to be long. A short update about what is done, what is blocked and what comes next can surface problems while there is still time to solve them together.",
    ],
  },
];

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
    new Date(value),
  );
}

function Blogs() {
  const [articleComments, setArticleComments] = useState(
    Object.fromEntries(articles.map((article) => [article.id, []])),
  );
  const [formValues, setFormValues] = useState({});
  const [formMessages, setFormMessages] = useState({});
  const [reactions, setReactions] = useState({});
  const [commentsOpen, setCommentsOpen] = useState({});
  const [articlesExpanded, setArticlesExpanded] = useState({});
  const [subscriberEmail, setSubscriberEmail] = useState(() => {
    try {
      return window.sessionStorage.getItem("blog-subscriber-email") || "";
    } catch {
      return "";
    }
  });
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const [subscriptionEmail, setSubscriptionEmail] = useState("");
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    if (!subscriptionOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") setSubscriptionOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [subscriptionOpen]);

  function updateForm(articleId, field, value) {
    setFormValues((current) => ({
      ...current,
      [articleId]: { ...current[articleId], [field]: value },
    }));
    setFormMessages((current) => ({ ...current, [articleId]: "" }));
  }

  function addComment(articleId) {
    const values = formValues[articleId] || {};
    const author = (values.author || "").trim();
    const content = (values.content || "").trim();
    if (!author || !content) {
      setFormMessages((current) => ({
        ...current,
        [articleId]: "Add your name and a comment first.",
      }));
      return false;
    }

    setArticleComments((current) => ({
      ...current,
      [articleId]: [
        ...(current[articleId] || []),
        {
          id: `${Date.now()}-${Math.random()}`,
          author,
          content,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
    setFormValues((current) => ({
      ...current,
      [articleId]: { author, content: "" },
    }));
    setFormMessages((current) => ({
      ...current,
      [articleId]: "Comment added for this session.",
    }));
    return true;
  }

  function toggleLike(articleId) {
    setReactions((current) => {
      const previous = current[articleId] || { liked: false, count: 0 };
      const liked = !previous.liked;
      return {
        ...current,
        [articleId]: {
          liked,
          count: Math.max(0, previous.count + (liked ? 1 : -1)),
        },
      };
    });
  }

  function toggleComments(articleId) {
    setCommentsOpen((current) => ({
      ...current,
      [articleId]: !current[articleId],
    }));
  }

  function toggleArticle(articleId) {
    setArticlesExpanded((current) => ({
      ...current,
      [articleId]: !current[articleId],
    }));
  }

  function handleCommentClick(articleId) {
    if (requireSubscription({ type: "open-comments", articleId })) return;
    toggleComments(articleId);
  }

  function requireSubscription(action) {
    if (subscriberEmail) return false;
    setPendingAction(action);
    setSubscriptionEmail("");
    setSubscriptionOpen(true);
    return true;
  }

  function submitComment(event, article) {
    event.preventDefault();
    const values = formValues[article.id] || {};
    if (!(values.author || "").trim() || !(values.content || "").trim()) {
      setFormMessages((current) => ({
        ...current,
        [article.id]: "Add your name and a comment first.",
      }));
      return;
    }
    if (requireSubscription({ type: "comment", articleId: article.id })) return;
    addComment(article.id);
  }

  function submitSubscription(event) {
    event.preventDefault();
    const email = subscriptionEmail.trim();
    if (!email) return;

    setSubscriberEmail(email);
    try {
      window.sessionStorage.setItem("blog-subscriber-email", email);
    } catch {
      // The session can still use likes and comments if storage is unavailable.
    }

    const action = pendingAction;
    setPendingAction(null);
    setSubscriptionOpen(false);
    if (action?.type === "like") toggleLike(action.articleId);
    if (action?.type === "comment") addComment(action.articleId);
    if (action?.type === "open-comments") toggleComments(action.articleId);
  }

  return (
    <>
      <div className="section-top">
        <p className="eyebrow">03 / NOTES & IDEAS</p>
        <span className="section-index">BLOG</span>
      </div>

      <div className="section-heading">
        <h2 id="blogs-title">
          Notes, stories
          <br />
          &amp; <em>ideas.</em>
        </h2>
        <p>
          Writing on software, design, teamwork and the things I notice along
          the way.
        </p>
      </div>

      <div className="blog-feed">
        {articles.map((article) => {
          const comments = articleComments[article.id] || [];
          const reaction = reactions[article.id] || { liked: false, count: 0 };
          return (
            <article className="blog-article" key={article.id}>
              <div className="blog-article-main">
                <img
                  className="blog-cover"
                  src={article.image}
                  alt={article.imageAlt}
                  loading="lazy"
                />
                <div className="blog-article-content">
                  <header className="blog-article-header">
                    <div>
                      <p className="blog-kicker">
                        {article.category} <span aria-hidden="true">✳</span>
                      </p>
                      <h3>{article.title}</h3>
                    </div>
                    <time className="blog-date" dateTime={article.date}>
                      {formatDate(article.date)}
                    </time>
                  </header>
                  <p className="blog-excerpt">{article.excerpt}</p>
                  {articlesExpanded[article.id] && (
                    <div
                      className="blog-body"
                      id={`article-body-${article.id}`}
                    >
                      {article.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                  <button
                    className="blog-read-toggle"
                    type="button"
                    aria-expanded={Boolean(articlesExpanded[article.id])}
                    aria-controls={`article-body-${article.id}`}
                    onClick={() => toggleArticle(article.id)}
                  >
                    {articlesExpanded[article.id] ? "Show less" : "Show more"}
                    <span aria-hidden="true">
                      {articlesExpanded[article.id] ? "↑" : "↓"}
                    </span>
                  </button>
                  <div className="blog-reaction-row">
                    <button
                      className={`blog-like${reaction.liked ? " is-liked" : ""}`}
                      type="button"
                      aria-pressed={reaction.liked}
                      onClick={() => {
                        if (
                          !requireSubscription({
                            type: "like",
                            articleId: article.id,
                          })
                        ) {
                          toggleLike(article.id);
                        }
                      }}
                    >
                      <span aria-hidden="true">♥</span>{" "}
                      {reaction.liked ? "Liked" : "Like"} · {reaction.count}
                    </button>
                    <button
                      className="blog-comment-toggle"
                      type="button"
                      aria-expanded={Boolean(commentsOpen[article.id])}
                      aria-controls={`comments-${article.id}`}
                      onClick={() => handleCommentClick(article.id)}
                    >
                      <span aria-hidden="true">◌</span> Comment ·{" "}
                      {comments.length}
                    </button>
                    {subscriberEmail && (
                      <span className="blog-subscriber-status">
                        Subscribed for this session
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <section
                className="blog-comments"
                id={`comments-${article.id}`}
                aria-label={`Comments on ${article.title}`}
                hidden={!commentsOpen[article.id]}
              >
                <div className="blog-comments-heading">
                  <h4>Comments</h4>
                  <span>{comments.length.toString().padStart(2, "0")}</span>
                </div>
                {comments.length > 0 ? (
                  <ul className="blog-comment-list">
                    {comments.map((comment) => (
                      <li className="blog-comment" key={comment.id}>
                        <div className="blog-comment-meta">
                          <strong>{comment.author}</strong>
                          <time dateTime={comment.createdAt}>
                            {formatDate(comment.createdAt)}
                          </time>
                        </div>
                        <p>{comment.content}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="blog-no-comments">
                    No comments yet. Start the conversation.
                  </p>
                )}

                <form
                  className="blog-comment-form"
                  onSubmit={(event) => submitComment(event, article)}
                >
                  <label>
                    Your name
                    <input
                      type="text"
                      name="author"
                      autoComplete="name"
                      maxLength={80}
                      value={formValues[article.id]?.author || ""}
                      onChange={(event) =>
                        updateForm(article.id, "author", event.target.value)
                      }
                      required
                    />
                  </label>
                  <label>
                    Your comment
                    <textarea
                      name="content"
                      rows={3}
                      maxLength={2000}
                      value={formValues[article.id]?.content || ""}
                      onChange={(event) =>
                        updateForm(article.id, "content", event.target.value)
                      }
                      required
                    />
                  </label>
                  <div className="blog-comment-actions">
                    <p className="blog-form-message" role="status">
                      {formMessages[article.id]}
                    </p>
                    <button className="blog-submit" type="submit">
                      Post comment <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </form>
              </section>
            </article>
          );
        })}
      </div>

      {subscriptionOpen && (
        <div
          className="blog-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSubscriptionOpen(false);
              setPendingAction(null);
            }
          }}
        >
          <section
            className="blog-subscribe-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="subscribe-title"
          >
            <button
              className="blog-modal-close"
              type="button"
              aria-label="Close subscription form"
              onClick={() => {
                setSubscriptionOpen(false);
                setPendingAction(null);
              }}
            >
              ×
            </button>
            <p className="blog-kicker">
              JOIN THE CONVERSATION <span aria-hidden="true">✳</span>
            </p>
            <h3 id="subscribe-title">Subscribe to comment and like.</h3>
            <p className="blog-subscribe-copy">
              Enter your email to unlock article comments and likes.
            </p>
            <form className="blog-subscribe-form" onSubmit={submitSubscription}>
              <label htmlFor="blog-subscribe-email">Email address</label>
              <input
                id="blog-subscribe-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                value={subscriptionEmail}
                onChange={(event) => setSubscriptionEmail(event.target.value)}
                placeholder="you@example.com"
                autoFocus
              />
              <p className="blog-subscribe-note">
                For now, this subscription is saved in this browser session
                only.
              </p>
              <button className="blog-submit" type="submit">
                Subscribe <span aria-hidden="true">↗</span>
              </button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}

export default Blogs;
