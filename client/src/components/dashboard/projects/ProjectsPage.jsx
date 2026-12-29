import ContentPage from "../ContentPage";
import ProjectForm from "./ProjectForm";

export default function ProjectsPage(props) {
  return (
    <ContentPage
      section="projects"
      title="Projects"
      label="project"
      basePath="/admin/projects"
      FormComponent={ProjectForm}
      {...props}
    />
  );
}
