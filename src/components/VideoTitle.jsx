import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-full aspect-video pt-[20%] px-24 absolute text-white bg-gradient-to-r from-black ">
      <h1 className="text-6xl font-bold">{title}</h1>
      <p className="text-lg py-6 w-1/4">{overview}</p>
      <div className="space-x-4">
        <button className="bg-white text-black px-4 py-2 rounded cursor-pointer hover:opacity-80">
          ▶ Play
        </button>
        <button className="bg-gray-300 text-black px-4 py-2 rounded cursor-pointer hover:bg-gray-400">
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
