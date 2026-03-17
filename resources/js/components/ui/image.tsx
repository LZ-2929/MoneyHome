import React from "react";

// Set your Laravel base URL here
const BASE_URL = import.meta.env.VITE_LARAVEL_BASE_URL;
const ImageComponent = ({ src="", alt = "", className = "", ...props }) => {

  return <img src={`${BASE_URL}${src}`} alt={alt} className={className} {...props} />;
};

export default ImageComponent;