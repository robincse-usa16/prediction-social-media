import { useState } from "react";

/**
 * useUpload - Custom hook to handle file upload state
 */
export const useUpload = () => {
  const [file, setFile] = useState(null);

  const handleFileChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  return { file, handleFileChange };
};
