import { useEffect, useState } from "react";

const VideoOverlay = () => {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const fadeStart = window.innerHeight; // start fade after hero
      const fadeEnd = window.innerHeight * 2; // end fade after about
      
      const progress = Math.min(
        Math.max((scrollY - fadeStart) / (fadeEnd - fadeStart), 0),
        1
      );

      setOpacity(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed inset-0 bg-black pointer-events-none -z-10"
      style={{ opacity }}
    />
  );
};

export default VideoOverlay;