import FileLibrary from "../files/FileLibrary";

export default function CertificatesPage() {
  return (
    <FileLibrary
      kind="document"
      title="Certificates"
      description="Store certificate PDFs so you can view or download them later."
    />
  );
}
