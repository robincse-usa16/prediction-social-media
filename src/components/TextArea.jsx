import React from "react";

function TextArea({ placeholder, value, onChange, className = "" }) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`textarea ${className}`}
    />
  );
}

export default TextArea;
