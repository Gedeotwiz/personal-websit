import ContentForm from "../forms/ContentForm";

const fields = [
  { name: "name", label: "Project name", required: true },
  { name: "category", label: "Category", required: true },
  { name: "image", label: "Screenshot image URL", required: true, type: "url" },
  {
    name: "description",
    label: "Description",
    required: true,
    type: "textarea",
    rows: 4,
  },
  {
    name: "githubUrl",
    label: "GitHub URL",
    type: "url",
    placeholder: "https://github.com/...",
  },
  {
    name: "liveUrl",
    label: "Live URL",
    type: "url",
    placeholder: "https://...",
  },
  { name: "isLive", label: "Project is live", type: "checkbox" },
];

export default function ProjectForm(props) {
  return <ContentForm title="project" fields={fields} {...props} />;
}
