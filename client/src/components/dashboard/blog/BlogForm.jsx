import ContentForm from "../forms/ContentForm";

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "category", label: "Category", required: true },
  { name: "image", label: "Cover image URL", required: true, type: "url" },
  { name: "date", label: "Publish date", required: true, type: "date" },
  {
    name: "excerpt",
    label: "Excerpt",
    required: true,
    type: "textarea",
    rows: 2,
  },
  {
    name: "paragraph",
    label: "Article content",
    required: true,
    type: "textarea",
    rows: 6,
  },
];

export default function BlogForm(props) {
  return <ContentForm title="blog post" fields={fields} {...props} />;
}
