import React, { useEffect } from "react";
import { API_OPTIONS } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addTrailerVideo } from "../store/moviesSlice";

const VideoBackground = ({ movieId }) => {
  const dispatch = useDispatch();
  const videoID = useSelector((store) => store.movies?.trailerVideo);

  const getMovieVideo = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
      API_OPTIONS
    );
    const data = await response.json();
    const trailer = data.results.filter(
      (vid) => vid.name === "Official Trailer"
    );
    dispatch(addTrailerVideo(trailer));
  };

  useEffect(() => {
    getMovieVideo();
  }, [movieId]);

  return (
    <div className="w-full ">
      <iframe
        className="w-full aspect-video"
        src={`https://www.youtube.com/embed/${videoID?.[0]?.key}?autoplay=1&mute=1&loop=1&controls=0`}
        title="YouTube trailer"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
};

export default VideoBackground;
