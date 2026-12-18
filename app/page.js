"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Modals from "@/components/Modals";
import FullscreenPlayer from "@/components/FullscreenPlayer";

export default function HomePage() {
  const [openModal, setOpenModal] = useState(null);
  const [video, setVideo] = useState(null);

  const handleOpenModal = useCallback((id) => {
    setOpenModal(id);
    window.history.pushState(null, "", `#${id}`);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(null);
    window.history.pushState(null, "", window.location.pathname);
  }, []);

  const handleOpenVideo = useCallback((v) => setVideo(v), []);
  const handleCloseVideo = useCallback(() => setVideo(null), []);

  /* Abrir modal via hash */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && hash.startsWith("modal-")) {
      setTimeout(() => setOpenModal(hash), 300);
    }
  }, []);

  /* Reveal on scroll */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Esc key */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (video) handleCloseVideo();
        else if (openModal) handleCloseModal();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [video, openModal, handleCloseVideo, handleCloseModal]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Portfolio onOpenModal={handleOpenModal} />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <Modals
        openModal={openModal}
        onCloseModal={handleCloseModal}
        onOpenVideo={handleOpenVideo}
      />
      <FullscreenPlayer video={video} onClose={handleCloseVideo} />
    </>
  );
}
