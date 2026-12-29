import ContentPage from "../ContentPage";
import ExperienceForm from "./ExperienceForm";

export default function ExperiencePage(props) {
  return (
    <ContentPage
      section="experience"
      title="Experience"
      label="experience"
      basePath="/admin/experiance"
      FormComponent={ExperienceForm}
      {...props}
    />
  );
}
