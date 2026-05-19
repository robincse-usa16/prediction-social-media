import React from "react";

function PlatformSelector({ value, onChange }) {
  return (
    <select value={value} onChange={onChange} className="input">
      <option value="">Select Platform</option>
      <option value="tiktok">TikTok</option>
      <option value="instagram">Instagram</option>
      <option value="youtube">YouTube</option>
      <option value="facebook">Facebook</option>
    </select>
  );
}

export default PlatformSelector;
