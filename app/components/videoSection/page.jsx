"use client";

import React from "react";

const VideoSection = () => {
  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://thebombaystore.com/cdn/shop/videos/c/vp/6e6e4163aa7a4aacb8319639ef0fc46b/6e6e4163aa7a4aacb8319639ef0fc46b.HD-720p-3.0Mbps-26048377.mp4?v=0"
        autoPlay
        loop
        muted                                                                                                                                                                                                                                                                                                       
        playsInline
      />
    </div>
  );
};

export default VideoSection;
