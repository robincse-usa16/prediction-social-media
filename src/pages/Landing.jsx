import React from "react";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="landing">
      <h1>Will Your Video Go Viral?</h1>
      <p>Upload your video and find out in seconds</p>
      <Link to="/upload" className="btn">
        Get Started
      </Link>
    </div>
  );
}

export default Landing;
