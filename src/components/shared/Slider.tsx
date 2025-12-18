import React, { useState, useEffect } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

// Tipos para las props del slider
interface SlideData {
  id: string | number;
  title: string;
  body?: string;
  button?: {
    text: string;
    href: string;
  };
  backgroundImage?: string;
  backgroundColor?: string;
}

interface SliderProps {
  slides: SlideData[];
  autoplay?: boolean;
  autoplayDelay?: number;
  primaryColor?: string;
}

const Slider: React.FC<SliderProps> = ({
  slides,
  autoplay = true,
  autoplayDelay = 4000,
  primaryColor = "#de0000",
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [titleAnimated, setTitleAnimated] = useState(false);

  // Navegación
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTitleAnimated(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTitleAnimated(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setTitleAnimated(false);
  };

  // Autoplay
  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(nextSlide, autoplayDelay);
    return () => clearInterval(interval);
  }, [currentSlide, autoplay, autoplayDelay]);

  // Animación del título
  useEffect(() => {
    const timer = setTimeout(() => {
      setTitleAnimated(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [currentSlide]);

  // Navegación con teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!slides || slides.length === 0) {
    return (
      <div className="w-full h-svh flex items-center justify-center bg-gray-900">
        <p className="text-white text-xl">No hay slides disponibles</p>
      </div>
    );
  }

  const currentSlideData = slides[currentSlide];

  return (
    <div className="relative w-full h-[90vh] overflow-hidden">
      {/* Slides Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="min-w-full h-full relative flex items-center justify-center"
            style={{
              backgroundImage: slide.backgroundImage
                ? `url(${slide.backgroundImage})`
                : "none",
              backgroundColor: slide.backgroundColor || "#1f2937",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay oscuro para mejorar legibilidad */}
            {slide.backgroundImage && (
              <div className="absolute inset-0 bg-black/40" />
            )}

            {/* Contenido del slide */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 md:px-12 text-center">
              {/* Título con animación */}
              <h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 transition-colors duration-1000 ease-in-out"
                style={{
                  color:
                    index === currentSlide && titleAnimated
                      ? primaryColor
                      : "white",
                }}
              >
                {slide.title}
              </h1>

              {/* Body/Párrafo */}
              {slide.body && (
                <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                  {slide.body}
                </p>
              )}

              {/* Botón (opcional) */}
              {slide.button && (
                <a
                  href={slide.button.href}
                  className="inline-block px-8 py-4 text-lg font-semibold text-white rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  style={{ backgroundColor: primaryColor }}
                >
                  {slide.button.text}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Flechas de navegación */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300 group"
            aria-label="Slide anterior"
          >
            <IoChevronBack className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300 group"
            aria-label="Siguiente slide"
          >
            <IoChevronForward className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform" />
          </button>
        </>
      )}

      {/* Indicadores personalizados */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? "w-12 h-3 bg-white"
                  : "w-3 h-3 bg-white/50 hover:bg-white/70"
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Slider;
