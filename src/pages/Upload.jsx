import React, { useState } from "react";
import FileUploader from "../components/FileUploader";
import Input from "../components/Input";
import TextArea from "../components/TextArea";
import Button from "../components/Button";
import PlatformSelector from "../components/PlatformSelector";
import Loader from "../components/Loader";

function Upload() {
  const [video, setVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [title, setTitle] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [platform, setPlatform] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePredict = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="upload">
      <FileUploader
        accept="video/*"
        onChange={(e) => setVideo(e.target.files[0])}
      />
      <FileUploader
        accept="image/*"
        onChange={(e) => setThumbnail(e.target.files[0])}
      />
      <Input
        placeholder="Video Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <TextArea
        placeholder="Hashtags (comma-separated)"
        value={hashtags}
        onChange={(e) => setHashtags(e.target.value)}
      />
      <PlatformSelector
        value={platform}
        onChange={(e) => setPlatform(e.target.value)}
      />
      <Button onClick={handlePredict}>Predict Virality</Button>
      {loading && <Loader />}
    </div>
  );
}

export default Upload;
