"use client";

import { useRef, useEffect, useCallback } from "react";

export default function FullscreenPlayer({ video, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (video) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [video]);

  const handleClose = useCallback(() => {
    document.body.style.overflow = "";
    onClose();
  }, [onClose]);

  if (!video) return null;

  const ratio = video.w && video.h ? video.w / video.h : 16 / 9;

  return (
    <div className="fullscreen-player" ref={ref}>
      <button
        className="fullscreen-player__close"
        onClick={handleClose}
        aria-label="Fechar vídeo"
      >
        ✕
      </button>
      <div
        className="fullscreen-player__frame"
        style={{ "--ar": String(ratio) }}
      >
        <iframe
          src={video.src}
          title={video.titulo || "Vídeo"}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
        />
      </div>
      {video.link && (
        <a
          className="fullscreen-player__link"
          href={video.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir no {video.link.includes("youtube") ? "YouTube" : "Vimeo"} ↗
        </a>
      )}
    </div>
  );
}
