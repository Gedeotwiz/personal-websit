import ContentPage from "../ContentPage";
import BlogForm from "./BlogForm";

export default function BlogPage(props) {
  return (
    <ContentPage
      section="blogs"
      title="Blog posts"
      label="blog post"
      basePath="/admin/blog"
      FormComponent={BlogForm}
      {...props}
    />
  );
}
