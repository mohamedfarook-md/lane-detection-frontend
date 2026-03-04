import React, { useRef, useEffect, useCallback } from 'react';


const VideoFeed = ({ onDetection }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Live stream from Flask
    // For webcam streaming we use the /video_feed endpoint
    if (videoRef.current) {
      videoRef.current.src = 'http://localhost:5000/video_feed';
    }
    // Poll detect API every 2 seconds with canvas snapshot
    intervalRef.current = setInterval(captureAndDetect, 2000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const captureAndDetect = useCallback(async () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64 = canvas.toDataURL('image/jpeg').split(',')[1];
    try {
      const result = await detectFrame(base64);
      if (onDetection) onDetection(result);
    } catch (e) {
      console.error('Detection error:', e);
    }
  }, [onDetection]);

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
        <h2 className="font-semibold text-white">📷 Live Camera Feed</h2>
        <span className="flex items-center gap-2 text-sm text-green-400">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> LIVE
        </span>
      </div>
      <img
        ref={videoRef}
        alt="Live Detection Feed"
        className="w-full object-cover"
        style={{ height: '360px' }}
      />
      <canvas ref={canvasRef} width={640} height={480} className="hidden" />
    </div>
  );
};

export default VideoFeed;














// import React, { useEffect, useRef } from "react";

// const VideoFeed = () => {
//   const imgRef = useRef(null);

//   useEffect(() => {
//     if (imgRef.current) {
//       imgRef.current.src = "http://localhost:5000/video_feed";
//     }
//   }, []);

//   return (
//     <div className="bg-gray-800 rounded-xl overflow-hidden">
//       <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
//         <h2 className="font-semibold text-white">📷 Live Camera Feed</h2>
//         <span className="flex items-center gap-2 text-sm text-green-400">
//           <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
//           LIVE
//         </span>
//       </div>

//       <img
//         ref={imgRef}
//         alt="Live Detection Feed"
//         className="w-full object-cover"
//         style={{ height: "360px" }}
//       />
//     </div>
//   );
// };

// export default VideoFeed;