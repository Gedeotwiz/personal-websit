import { useEffect, useState } from "react";
import { GButton, GInput, GText } from "../../share";
import { deleteFile, downloadFile, listFiles, saveFile } from "../store";
import { formatDate } from "../constants";

export default function FileLibrary({
  kind,
  title,
  description,
  multiple = false,
}) {
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState("");
  const isImage = kind === "image";

  async function refreshFiles() {
    const savedFiles = await listFiles();
    setFiles(
      savedFiles
        .filter((file) => file.kind === kind)
        .map((file) => ({ ...file, preview: URL.createObjectURL(file.blob) })),
    );
  }

  useEffect(() => {
    let active = true;
    listFiles()
      .then((savedFiles) => {
        if (active)
          setFiles(
            savedFiles
              .filter((file) => file.kind === kind)
              .map((file) => ({
                ...file,
                preview: URL.createObjectURL(file.blob),
              })),
          );
      })
      .catch(() => setMessage("Could not open browser file storage."));
    return () => {
      active = false;
    };
  }, [kind]);

  useEffect(
    () => () => files.forEach((file) => URL.revokeObjectURL(file.preview)),
    [files],
  );

  async function upload(event) {
    const selected = [...event.target.files];
    event.target.value = "";
    try {
      let uploadedCount = 0;
      for (const file of selected) {
        if (isImage && !file.type.startsWith("image/")) continue;
        if (!isImage && file.type !== "application/pdf") continue;
        await saveFile(file, kind);
        uploadedCount += 1;
      }
      await refreshFiles();
      setMessage(
        uploadedCount
          ? `${uploadedCount} file${uploadedCount === 1 ? "" : "s"} uploaded.`
          : "Choose a supported file.",
      );
    } catch {
      setMessage("Upload failed. Check browser storage space and try again.");
    }
  }

  async function remove(file) {
    await deleteFile(file.id);
    await refreshFiles();
  }

  return (
    <>
      <div className="admin-section-heading">
        <div>
          <span className="admin-kicker">PERSONAL ARCHIVE</span>
          <h1>{title}</h1>
          <GText>{description}</GText>
        </div>
        <label className="admin-button-primary admin-upload-label">
          ＋ Upload {isImage ? "images" : "PDF certificate"}
          <GInput
            type="file"
            accept={isImage ? "image/*" : "application/pdf,.pdf"}
            multiple={multiple}
            onChange={upload}
          />
        </label>
      </div>
      {message && (
        <GText className="admin-feedback" role="status">
          {message}
        </GText>
      )}
      {files.length ? (
        <div className={isImage ? "admin-media-grid" : "admin-document-list"}>
          {files.map((file) => (
            <article
              className={isImage ? "admin-media-card" : "admin-document-card"}
              key={file.id}
            >
              {isImage ? (
                <img src={file.preview} alt={file.name} />
              ) : (
                <div className="admin-pdf-icon">PDF</div>
              )}
              <div className="admin-file-info">
                <strong title={file.name}>{file.name}</strong>
                <span>
                  {(file.size / 1024 / 1024).toFixed(2)} MB ·{" "}
                  {formatDate(file.addedAt)}
                </span>
              </div>
              <div className="admin-record-actions">
                <GButton
                  onClick={() =>
                    window.open(file.preview, "_blank", "noopener,noreferrer")
                  }
                >
                  View
                </GButton>
                <GButton onClick={() => downloadFile(file)}>Download</GButton>
                <GButton className="danger" onClick={() => remove(file)}>
                  Delete
                </GButton>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="admin-empty">
          <span>{isImage ? "▧" : "▱"}</span>
          <h3>No {isImage ? "images" : "certificates"} uploaded</h3>
          <GText>
            Files you add will be kept in this browser on this device.
          </GText>
        </div>
      )}
    </>
  );
}
