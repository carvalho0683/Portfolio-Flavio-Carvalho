"use client";

import { useRef, useEffect, useCallback } from "react";

export default function FullscreenPlayer({ videoUrl, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (videoUrl) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [videoUrl]);

  const handleClose = useCallback(() => {
    document.body.style.overflow = "";
    onClose();
  }, [onClose]);

  if (!videoUrl) return null;

  return (
    <div className="fullscreen-player" ref={ref}>
      <button
        className="fullscreen-player__close"
        onClick={handleClose}
        aria-label="Fechar vídeo"
      >
        ✕
      </button>
      <div className="fullscreen-player__frame">
        <iframe
          src={videoUrl}
          title="Vídeo"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />
      </div>
    </div>
  );
}
