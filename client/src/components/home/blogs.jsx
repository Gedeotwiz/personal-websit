import {
  GButton,
  GContainer,
  GHeader,
  GImage,
  GInput,
  GSection,
  GText,
  GTextarea,
} from "@/components/share";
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
  const [commentFormsOpen, setCommentFormsOpen] = useState({});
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
    const content = (values.content || "").trim();
    if (!content) {
      setFormMessages((current) => ({
        ...current,
        [articleId]: "Write a comment first.",
      }));
      return false;
    }

    setArticleComments((current) => ({
      ...current,
      [articleId]: [
        ...(current[articleId] || []),
        {
          id: `${Date.now()}-${Math.random()}`,
          author: "Subscribed reader",
          content,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
    setFormValues((current) => ({
      ...current,
      [articleId]: { content: "" },
    }));
    setFormMessages((current) => ({
      ...current,
      [articleId]: "Comment added for this session.",
    }));
    setCommentFormsOpen((current) => ({ ...current, [articleId]: false }));
    setCommentsOpen((current) => ({ ...current, [articleId]: true }));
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

  function toggleCommentForm(articleId) {
    setCommentFormsOpen((current) => ({
      ...current,
      [articleId]: !current[articleId],
    }));
  }

  function cancelComment(articleId) {
    setCommentFormsOpen((current) => ({ ...current, [articleId]: false }));
    setFormMessages((current) => ({ ...current, [articleId]: "" }));
  }

  function toggleArticle(articleId) {
    setArticlesExpanded((current) => ({
      ...current,
      [articleId]: !current[articleId],
    }));
  }

  function handleCommentClick(articleId) {
    if (requireSubscription({ type: "open-form", articleId })) return;
    toggleCommentForm(articleId);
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
    if (!(values.content || "").trim()) {
      setFormMessages((current) => ({
        ...current,
        [article.id]: "Write a comment first.",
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
    if (action?.type === "open-form") toggleCommentForm(action.articleId);
  }

  return (
    <>
      <GContainer className="section-top">
        <GText className="eyebrow">03 / NOTES & IDEAS</GText>
        <GText as="span" className="section-index">
          BLOG
        </GText>
      </GContainer>

      <GContainer className="section-heading">
        <GHeader as="h2" id="blogs-title">
          Notes, stories
          <br />
          &amp; <em>ideas.</em>
        </GHeader>
        <GText>
          Writing on software, design, teamwork and the things I notice along
          the way.
        </GText>
      </GContainer>

      <GContainer className="blog-feed">
        {articles.map((article) => {
          const comments = articleComments[article.id] || [];
          const reaction = reactions[article.id] || { liked: false, count: 0 };
          return (
            <article className="blog-article" key={article.id}>
              <GContainer className="blog-article-main">
                <GImage
                  className="blog-cover"
                  src={article.image}
                  alt={article.imageAlt}
                  loading="lazy"
                />
                <GContainer className="blog-article-content">
                  <header className="blog-article-header">
                    <GContainer>
                      <GText className="blog-kicker">
                        {article.category}{" "}
                        <GText as="span" aria-hidden="true">
                          ✳
                        </GText>
                      </GText>
                      <GHeader as="h3">{article.title}</GHeader>
                    </GContainer>
                    <time className="blog-date" dateTime={article.date}>
                      {formatDate(article.date)}
                    </time>
                  </header>
                  <GText className="blog-excerpt">{article.excerpt}</GText>
                  {articlesExpanded[article.id] && (
                    <GContainer
                      className="blog-body"
                      id={`article-body-${article.id}`}
                    >
                      {article.paragraphs.map((paragraph) => (
                        <GText key={paragraph}>{paragraph}</GText>
                      ))}
                    </GContainer>
                  )}
                  <GButton
                    className="blog-read-toggle"
                    type="button"
                    aria-expanded={Boolean(articlesExpanded[article.id])}
                    aria-controls={`article-body-${article.id}`}
                    onClick={() => toggleArticle(article.id)}
                  >
                    {articlesExpanded[article.id] ? "Show less" : "Show more"}
                    <GText as="span" aria-hidden="true">
                      {articlesExpanded[article.id] ? "↑" : "↓"}
                    </GText>
                  </GButton>
                  <GContainer className="blog-reaction-row">
                    <GButton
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
                      <GText as="span" aria-hidden="true">
                        ♥
                      </GText>{" "}
                      {reaction.liked ? "Liked" : "Like"} · {reaction.count}
                    </GButton>
                    <GButton
                      className="blog-comment-toggle"
                      type="button"
                      aria-expanded={Boolean(commentFormsOpen[article.id])}
                      aria-controls={`comments-${article.id}`}
                      onClick={() => handleCommentClick(article.id)}
                    >
                      <GText as="span" aria-hidden="true">
                        ◌
                      </GText>{" "}
                      {commentFormsOpen[article.id] ? "Close form" : "Comment"}
                    </GButton>
                  </GContainer>
                </GContainer>
              </GContainer>

              <GSection
                className="blog-comments"
                id={`comments-${article.id}`}
                aria-label={`Comments on ${article.title}`}
              >
                <GContainer className="blog-comments-heading">
                  <GContainer className="blog-comments-title">
                    <GHeader as="h4">Comments</GHeader>
                    <GText as="span">{comments.length.toString().padStart(2, "0")}</GText>
                  </GContainer>
                  <GButton
                    className="blog-view-comments"
                    type="button"
                    aria-expanded={Boolean(commentsOpen[article.id])}
                    aria-controls={`comment-list-${article.id}`}
                    onClick={() => {
                      if (!requireSubscription({ type: "open-comments", articleId: article.id })) {
                        toggleComments(article.id);
                      }
                    }}
                  >
                    {commentsOpen[article.id] ? "Hide comments" : "View comments"}
                    <GText as="span" aria-hidden="true">({comments.length})</GText>
                  </GButton>
                </GContainer>
                {commentFormsOpen[article.id] && <form
                  className="blog-comment-form"
                  onSubmit={(event) => submitComment(event, article)}
                >
                  <GContainer className="blog-form-topline">
                    <GText>✎ &nbsp; Leave a comment</GText>
                    <GText>* Required field</GText>
                  </GContainer>
                  <label>
                    <GContainer className="blog-comment-label-row">
                      <GText>Your comment *</GText>
                      <GText className="blog-char-count">
                        {(formValues[article.id]?.content || "").length} / 500
                      </GText>
                    </GContainer>
                    <GTextarea
                      name="content"
                      rows={5}
                      maxLength={500}
                      placeholder="What's your take on this? What worked, what didn't, or what would you add?"
                      value={formValues[article.id]?.content || ""}
                      onChange={(event) => updateForm(article.id, "content", event.target.value)}
                      required
                    />
                  </label>
                  <GContainer className="blog-comment-actions">
                    <GText className="blog-form-message" role="status">{formMessages[article.id]}</GText>
                    <GContainer className="blog-form-buttons">
                      <GButton className="blog-cancel" type="button" onClick={() => cancelComment(article.id)}>Cancel</GButton>
                      <GButton className="blog-submit" type="submit">Post comment <GText as="span" aria-hidden="true">→</GText></GButton>
                    </GContainer>
                  </GContainer>
                </form>}

                {commentsOpen[article.id] && <div id={`comment-list-${article.id}`}>
                {comments.length > 0 ? (
                  <ul className="blog-comment-list">
                    {comments.map((comment) => (
                      <li className="blog-comment" key={comment.id}>
                        <GContainer className="blog-comment-meta">
                          <strong>{comment.author}</strong>
                          <time dateTime={comment.createdAt}>
                            {formatDate(comment.createdAt)}
                          </time>
                        </GContainer>
                        <GText>{comment.content}</GText>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <GText className="blog-no-comments">
                    No comments yet. Start the conversation.
                  </GText>
                )}
                </div>}
              </GSection>
            </article>
          );
        })}
      </GContainer>

      {subscriptionOpen && (
        <GContainer
          className="blog-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSubscriptionOpen(false);
              setPendingAction(null);
            }
          }}
        >
          <GSection
            className="blog-subscribe-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="subscribe-title"
          >
            <GButton
              className="blog-modal-close"
              type="button"
              aria-label="Close subscription form"
              onClick={() => {
                setSubscriptionOpen(false);
                setPendingAction(null);
              }}
            >
              ×
            </GButton>
            <GText className="blog-kicker">
              JOIN THE CONVERSATION{" "}
              <GText as="span" aria-hidden="true">
                ✳
              </GText>
            </GText>
            <GHeader as="h3" id="subscribe-title">
              Subscribe to comment and like.
            </GHeader>
            <GText className="blog-subscribe-copy">
              Enter your email to unlock article comments and likes.
            </GText>
            <form className="blog-subscribe-form" onSubmit={submitSubscription}>
              <label htmlFor="blog-subscribe-email">Email address</label>
              <GInput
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
              <GText className="blog-subscribe-note">
                For now, this subscription is saved in this browser session
                only.
              </GText>
              <GButton className="blog-submit" type="submit">
                Subscribe{" "}
                <GText as="span" aria-hidden="true">
                  ↗
                </GText>
              </GButton>
            </form>
          </GSection>
        </GContainer>
      )}
    </>
  );
}

export default Blogs;
