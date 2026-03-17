const BASE_URL = import.meta.env.VITE_LARAVEL_BASE_URL;

const PDFViewer = ({ src="", width = "100%", height = "600px" }) => {

let finalSrc = src;

  if (
    src &&
    !src.startsWith("http://") &&
    !src.startsWith("https://") &&
    !src.startsWith("data:") &&
    !src.startsWith("blob:") // for preview URLs
  ) {
    // Ensure no double slashes
    finalSrc = `${BASE_URL.replace(/\/$/, "")}/${src.replace(/^\/+/, "")}`;
  }

  return (
    <iframe
      src={finalSrc}
      width={width}
      height={height}
      style={{ border: "none" }}
      title="PDF Viewer"
    />
  );
};


export default PDFViewer;