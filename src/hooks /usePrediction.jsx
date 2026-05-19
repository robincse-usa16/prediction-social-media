import { useState } from "react";

/**
 * usePrediction - Custom hook to handle prediction API call and loading state
 */
export const usePrediction = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const predict = async (data) => {
    setLoading(true);
    try {
      // Replace this with actual API call
      // const response = await api.uploadVideo(data);
      // setResult(response.data);

      // Mock result for now
      setTimeout(() => {
        setResult({ score: 75, viral: true });
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.error("Prediction error:", error);
      setLoading(false);
    }
  };

  return { result, loading, predict };
};
