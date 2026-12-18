"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Modals from "@/components/Modals";
import FullscreenPlayer from "@/components/FullscreenPlayer";

export default function HomePage() {
  const [openModal, setOpenModal] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);

  const handleOpenModal = useCallback((id) => {
    setOpenModal(id);
    window.history.pushState(null, "", `#${id}`);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(null);
    window.history.pushState(null, "", window.location.pathname);
  }, []);

  const handleOpenVideo = useCallback((url) => {
    setVideoUrl(url);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setVideoUrl(null);
  }, []);

  /* Abrir modal via hash na URL */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && hash.startsWith("modal-")) {
      setTimeout(() => setOpenModal(hash), 300);
    }
  }, []);

  /* Tecla Esc: fecha player fullscreen, depois modal */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (videoUrl) {
          handleCloseVideo();
          return;
        }
        const dialog = document.querySelector("dialog.modal-projeto[open]");
        if (dialog && dialog.hasAttribute("tela-cheia")) {
          dialog.removeAttribute("tela-cheia");
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [videoUrl, handleCloseVideo]);

  return (
    <>
      <Header />
      <main id="topo">
        <Hero />
        <Projects onOpenModal={handleOpenModal} />
        <Services onOpenModal={handleOpenModal} />
        <About />
        <Contact />
      </main>
      <Footer />
      <Modals
        openModal={openModal}
        onCloseModal={handleCloseModal}
        onOpenVideo={handleOpenVideo}
      />
      <FullscreenPlayer videoUrl={videoUrl} onClose={handleCloseVideo} />
    </>
  );
}
