import React from "react";

function FileUploader({ onChange, accept, className = "" }) {
  return (
    <input
      type="file"
      accept={accept}
      onChange={onChange}
      className={className}
    />
  );
}

export default FileUploader;
