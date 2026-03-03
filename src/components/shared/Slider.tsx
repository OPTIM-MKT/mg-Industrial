import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// Tipos para las props del slider
interface SlideData {
  id: string | number;
  title: string;
  body?: string;
  button?: {
    text: string;
    href: string;
  };
  logo?: {
    src: string;
    alt: string;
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
  primaryColor = "#c82e33",
}) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [titleAnimated, setTitleAnimated] = useState(true);

  // Efecto para animar el título de rojo a blanco en cada cambio de slide
  useEffect(() => {
    // Iniciar con color primario (rojo)
    setTitleAnimated(true);

    // Después de 1 segundo, cambiar a blanco
    const timer = setTimeout(() => {
      setTitleAnimated(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [activeSlideIndex]);

  if (!slides || slides.length === 0) {
    return (
      <div className="w-full h-svh flex items-center justify-center bg-gray-900">
        <p className="text-white text-xl">No hay slides disponibles</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[90vh] overflow-hidden group">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={slides.length > 1}
        autoplay={
          autoplay
            ? {
                delay: autoplayDelay,
                disableOnInteraction: false,
              }
            : false
        }
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        onSlideChange={(swiper) => {
          setActiveSlideIndex(swiper.realIndex);
        }}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id} className="h-full w-full">
            <div
              className="h-full w-full relative flex items-center justify-center"
              style={{
                backgroundImage: slide.backgroundImage
                  ? `url(${slide.backgroundImage})`
                  : "none",
                backgroundColor: slide.backgroundColor || "#111827",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Overlay oscuro para mejorar legibilidad - Aumentado a 60% */}
              <div className="absolute inset-0 bg-black/80" />

              {/* Contenido del slide */}
              <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 md:px-12 text-center flex flex-col items-center">
                {/* Logo del slide */}
                {slide.logo && (
                  <img
                    src={slide.logo.src}
                    alt={slide.logo.alt}
                    className="w-20 h-20 md:w-32 md:h-32 object-contain drop-shadow-lg"
                  />
                )}
                {/* Título con animación */}
                <h1
                  className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 transition-colors duration-1000 ease-in-out"
                  style={{
                    color:
                      index === activeSlideIndex && titleAnimated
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
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Flechas de navegación personalizadas */}
      {slides.length > 1 && (
        <>
          <button
            className="swiper-button-prev-custom absolute left-4 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300 group/btn cursor-pointer"
            aria-label="Slide anterior"
          >
            <IoChevronBack className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover/btn:scale-110 transition-transform" />
          </button>

          <button
            className="swiper-button-next-custom absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300 group/btn cursor-pointer"
            aria-label="Siguiente slide"
          >
            <IoChevronForward className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover/btn:scale-110 transition-transform" />
          </button>
        </>
      )}
    </div>
  );
};

export default Slider;
