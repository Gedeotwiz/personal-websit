import FileLibrary from "../files/FileLibrary";

export default function MediaPage() {
  return (
    <FileLibrary
      kind="image"
      title="Media library"
      description="Keep your images organized and ready to use."
      multiple
    />
  );
}
