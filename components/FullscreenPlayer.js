"use client";

import { useRef, useEffect, useCallback } from "react";

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export default function FullscreenPlayer({ videoUrl, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (videoUrl) {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = "hidden";
      }
    } else {
      if (dialog.open) {
        dialog.close();
        document.body.style.overflow = "";
      }
    }
  }, [videoUrl]);

  const handleClose = useCallback(() => {
    document.body.style.overflow = "";
    onClose();
  }, [onClose]);

  const handleBackdropClick = useCallback(
    (e) => {
      if (e.target === dialogRef.current) {
        handleClose();
      }
    },
    [handleClose],
  );

  return (
    <dialog
      className="fullscreen-player"
      ref={dialogRef}
      aria-label="Player de vídeo em tela cheia"
      onClick={handleBackdropClick}
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
    >
      <button
        className="fullscreen-player__fechar"
        type="button"
        aria-label="Fechar vídeo"
        onClick={handleClose}
      >
        <CloseIcon />
      </button>
      <div className="fullscreen-player__frame">
        {videoUrl && (
          <iframe
            src={videoUrl}
            title="Vídeo"
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
          />
        )}
      </div>
    </dialog>
  );
}
