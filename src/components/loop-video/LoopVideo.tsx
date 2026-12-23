"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./LoopVideo.module.scss";

type LoopVideoProps = {
  src: string;
  poster: string; // the still image, shown until the video plays
  alt: string;
  playLabel: string;
  pauseLabel: string;
};

// A silent video that repeats. Loads and plays only on screen, and always has a pause button
export function LoopVideo({ src, poster, alt, playLabel, pauseLabel }: LoopVideoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // the visitor paused it: do not start it again
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
      else if (!stopped.current) element.play().catch(() => {}); // refused: the button is there
    });
    seen.observe(element);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    stopped.current = !element.paused;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  };

  return (
    <div className={styles.frame}>
      <video
        ref={video}
        src={src}
        poster={poster}
        aria-label={alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={styles.toggle}
        data-playing={playing}
        aria-label={playing ? pauseLabel : playLabel}
        onClick={toggle}
      />
    </div>
  );
}
