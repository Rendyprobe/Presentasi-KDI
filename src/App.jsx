import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Controls from "./components/Controls.jsx";
import ImageModal from "./components/ImageModal.jsx";
import ProgressIndicator from "./components/ProgressIndicator.jsx";
import SciFiBackground from "./components/SciFiBackground.jsx";
import Slide from "./components/Slide.jsx";
import { slides } from "./data/slides.js";

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedFigure, setSelectedFigure] = useState(null);
  const deckRef = useRef(null);

  const currentSlide = slides[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === slides.length - 1;

  const goNext = useCallback(() => {
    setCurrentIndex((index) => Math.min(index + 1, slides.length - 1));
  }, []);

  const goPrevious = useCallback(() => {
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const root = deckRef.current;
    if (!root) return;

    try {
      if (!document.fullscreenElement) {
        await root.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
  }, []);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      const key = event.key.toLowerCase();

      if (key === "arrowright" || key === " ") {
        if (selectedFigure) return;
        event.preventDefault();
        goNext();
      }

      if (key === "arrowleft") {
        if (selectedFigure) return;
        event.preventDefault();
        goPrevious();
      }

      if (key === "escape" && selectedFigure) {
        event.preventDefault();
        setSelectedFigure(null);
      }

      if (key === "f") {
        if (selectedFigure) return;
        event.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrevious, selectedFigure, toggleFullscreen]);

  const deckMeta = useMemo(
    () => ({
      totalSlides: slides.length,
      currentNumber: currentIndex + 1,
      progress: ((currentIndex + 1) / slides.length) * 100,
    }),
    [currentIndex]
  );

  return (
    <main
      ref={deckRef}
      className="relative min-h-screen overflow-x-hidden bg-ink text-white antialiased lg:h-screen lg:overflow-hidden"
      aria-label="Web Security Awareness Presentation"
    >
      <SciFiBackground variant={currentSlide.background} />

      <ProgressIndicator
        current={deckMeta.currentNumber}
        total={deckMeta.totalSlides}
        progress={deckMeta.progress}
      />

      <AnimatePresence mode="wait">
        <Slide key={currentSlide.id} slide={currentSlide} onOpenImage={setSelectedFigure} />
      </AnimatePresence>

      <Controls
        isFirst={isFirst}
        isLast={isLast}
        isFullscreen={isFullscreen}
        onPrevious={goPrevious}
        onNext={goNext}
        onFullscreen={toggleFullscreen}
      />

      <ImageModal figure={selectedFigure} onClose={() => setSelectedFigure(null)} />
    </main>
  );
}
