import React, { useState, useRef, useEffect } from "react";
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
  FaExpand,
} from "react-icons/fa";
import { FaArrowDown, FaArrowUp, FaShare } from "react-icons/fa6";
import { BiSolidLike, BiSolidDislike } from "react-icons/bi";

export default function WatchmenClip() {
  const [showComments, setShowComments] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);

  const videoRef = useRef(null);
  const commentRef = useRef(null);

  const comments = [
    {
      id: 1,
      user: "JohnDoe",
      text: "This scene is legendary 🔥",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      user: "MovieFan99",
      text: "Watchmen never disappoints!",
      avatar: "https://randomuser.me/api/portraits/men/44.jpg",
    },
    {
      id: 3,
      user: "Alice",
      text: "One of my favorite dialogues 👏",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  // Close comments when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (commentRef.current && !commentRef.current.contains(event.target)) {
        setShowComments(false);
      }
    }
    if (showComments) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showComments]);

  // Update progress
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      const progressValue = (video.currentTime / video.duration) * 100;
      setProgress(progressValue);
    };

    video.addEventListener("timeupdate", updateProgress);

    return () => {
      video.removeEventListener("timeupdate", updateProgress);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (e) => {
    const newProgress = parseFloat(e.target.value);
    const video = videoRef.current;
    video.currentTime = (newProgress / 100) * video.duration;
    setProgress(newProgress);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    videoRef.current.volume = newVolume;
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      videoRef.current.volume = volume || 0.5;
      setIsMuted(false);
    } else {
      videoRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) {
      videoRef.current.webkitRequestFullscreen();
    } else if (videoRef.current.msRequestFullscreen) {
      videoRef.current.msRequestFullscreen();
    }
  };

  return (
    <div className="flex flex-col lg:flex-row justify-center h-[100%] items-center w-full sm:h-[91.1vh] bg-white text-white">
      {/* Video Section */}
      <div className="relative w-[90%]   h-[90vh] sm:w-[50%] md:w-[50%] lg:w-[430px] lg:h-[580px] sm:h-auto aspect-[9/16]   mt-6 bg-gray-900 rounded-xl overflow-hidden">
        {/* Video */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover cursor-pointer"
          src="https://www.w3schools.com/html/mov_bbb.mp4"
          autoPlay
          loop
          muted={isMuted}
          onClick={togglePlay}
        />

        {/* Controls - Top */}
        <div className="absolute top-3 left-0 right-0 flex items-center justify-between px-4">
          {/* Play */}
          <button
            onClick={togglePlay}
            className="text-white text-lg h-10 w-10 flex justify-center items-center rounded-full bg-black"
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          {/* Volume */}
          <div className="flex items-center">
            <div className="relative group flex bg-black rounded-full items-center">
              <button
                onClick={toggleMute}
                className="text-white h-10 w-10 flex justify-center items-center rounded-full"
              >
                {isMuted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="absolute left-12 top-1/2 h-[5px] -translate-y-1/2 w-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 accent-blue-500"
              />
            </div>
          </div>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="text-white h-10 w-10 flex justify-center items-center rounded-full bg-black"
          >
            <FaExpand />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-2 left-0 right-0 px-4">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="w-full h-[3px] accent-red-500 cursor-pointer"
          />
        </div>

        {/* Actions Right */}
        <div className="absolute right-3 top-1/3 flex flex-col items-center space-y-6">
          <div className="flex flex-col items-center">
            <button className="text-white h-10 w-10 flex justify-center items-center rounded-full bg-black">
              <BiSolidLike />
            </button>
            <span className="text-sm">2.2M</span>
          </div>
          <div className="flex flex-col items-center">
            <button className="text-white h-10 w-10 flex justify-center items-center rounded-full bg-black">
              <BiSolidDislike />
            </button>
            <span className="text-sm">30K</span>
          </div>
          <div className="flex flex-col items-center">
            <button
              className="text-white h-10 w-10 flex justify-center items-center rounded-full bg-black"
              onClick={() => setShowComments(!showComments)}
            >
              💬
            </button>
            <span className="text-sm">22K</span>
          </div>
          <div className="flex flex-col items-center">
            <button className="text-white h-10 w-10 flex justify-center items-center rounded-full bg-black">
              <FaShare />
            </button>
            <span className="text-sm">Share</span>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-12 left-4 flex items-start space-x-3">
          <img
            src="https://randomuser.me/api/portraits/women/68.jpg"
            alt="logo"
            className="w-10 h-10 rounded-full shadow-lg"
          />
          <div className="text-white max-w-[260px]">
            <h3 className="font-bold text-sm">Watchmen Clip</h3>
            <p className="text-xs text-gray-200 line-clamp-2">
              This is one of the most iconic scenes from Watchmen 🔥
            </p>
            <span className="text-[11px] text-gray-400">
              #Watchmen #LegendaryScene
            </span>
          </div>
        </div>

        {/* Comments */}
        {showComments && (
          <div
            ref={commentRef}
            className="absolute bottom-0 left-0 w-full h-1/2 bg-white text-black rounded-t-xl p-4 overflow-y-auto"
          >
            <h3 className="text-lg font-semibold mb-3">Comments</h3>
            <div className="space-y-3 mb-16">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="flex items-start space-x-3 border-b pb-2"
                >
                  <img
                    src={c.avatar}
                    alt={c.user}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-semibold">{c.user}</p>
                    <p className="text-sm">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 w-full bg-gray-100 p-3 flex space-x-2">
              <input
                type="text"
                placeholder="Add a comment..."
                className="flex-1 p-2 rounded-md border border-gray-300"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md">
                Post
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Side Navigation (Arrows) */}
      <div className="lg:flex hidden lg:flex-col  justify-center gap-6 lg:pl-12 mt-6 lg:mt-0">
        <button className="text-white h-10 w-10 flex justify-center items-center rounded-full bg-black">
          <FaArrowUp />
        </button>
        <button className="text-white h-10 w-10 flex justify-center items-center rounded-full bg-black">
          <FaArrowDown />
        </button>
      </div>
    </div>
  );
}
