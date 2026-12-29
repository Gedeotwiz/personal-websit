import ContentForm from "../forms/ContentForm";

const fields = [
  { name: "role", label: "Role", required: true },
  { name: "organization", label: "Organization", required: true },
  { name: "location", label: "Location", required: true },
  {
    name: "period",
    label: "Period",
    required: true,
    placeholder: "Jan 2024 – Present",
  },
  {
    name: "accent",
    label: "Accent color",
    required: true,
    type: "color",
    defaultValue: "#b9efcf",
  },
  {
    name: "details",
    label: "Details",
    required: true,
    type: "textarea",
    rows: 5,
  },
];

export default function ExperienceForm(props) {
  return <ContentForm title="experience" fields={fields} {...props} />;
}
