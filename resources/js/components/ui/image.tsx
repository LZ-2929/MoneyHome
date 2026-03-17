import React from "react";

// Set your Laravel base URL here
const BASE_URL = import.meta.env.VITE_LARAVEL_BASE_URL;
const ImageComponent = ({ src="", alt = "", className = "", ...props }) => {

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

  return <img src={finalSrc} alt={alt} className={className} {...props} />;
};

export default ImageComponent;