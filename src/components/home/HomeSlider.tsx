import React from "react";
import Slider from "@components/shared/Slider";

interface HomeSliderProps {
  data: {
    body?: string;
    body2?: string;
  };
}

const HomeSlider: React.FC<HomeSliderProps> = ({ data }) => {
  const slides = [
    {
      id: "quienes-1",
      title: "MG Industrial Imports",
      body: "MG Industrial Imports somos distribuidores autorizados de diferentes marcas lideres a nivel mundial.",
      button: {
        text: "Conócenos",
        href: "/nosotros",
      },
      backgroundImage:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop",
    },
    {
      id: "quienes-2",
      title: "Soluciones Industriales",
      body: "Nuestro servicio ofrece desde la asesoria para seleccionar el producto adecuado a tus necesidades.",
      button: {
        text: "Nuestros Productos",
        href: "/productos",
      },
      backgroundImage:
        "https://images.unsplash.com/photo-1589792923962-537704632910?q=80&w=1920&auto=format&fit=crop",
    },
    {
      id: "cotizar-3",
      title: "Cotiza tu Proyecto",
      body: "Te ayudamos a seleccionar la solución ideal para tu operación. Atención rápida y asesoría técnica especializada.",
      button: {
        text: "Solicitar Cotización",
        href: "/cotizar",
      },
      backgroundImage:
        "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1920&auto=format&fit=crop",
    },
    {
      id: "contacto-4",
      title: "Hablemos",
      body: "¿Tienes dudas o necesitas soporte? Nuestro equipo está listo para ayudarte en todo momento.",
      button: {
        text: "Contáctanos",
        href: "/contacto",
      },
      backgroundImage:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1920&auto=format&fit=crop",
    },
  ];

  return (
    <Slider
      slides={slides}
      autoplay
      autoplayDelay={4000}
      primaryColor="#de0000"
    />
  );
};

export default HomeSlider;
