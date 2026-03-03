import React from "react";
import Slider from "@components/shared/Slider";
import sewLogoSrc from "@assets/sewLogo.png";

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
      logo: { src: sewLogoSrc.src, alt: "SEW-EURODRIVE" },
      title: "MG Industrial Imports",
      body: "Distribuimos motorreductores SEW-EURODRIVE a todo México para aplicaciones industriales exigentes o cualquier necesidad",
      button: {
        text: "Ver productos",
        href: "/productos",
      },
      backgroundImage:
        "https://cdn.pixabay.com/photo/2017/03/02/12/16/gear-2111115_1280.jpg",
    },
    {
      id: "quienes-2",
      logo: { src: sewLogoSrc.src, alt: "SEW-EURODRIVE" },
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
      logo: { src: sewLogoSrc.src, alt: "SEW-EURODRIVE" },
      title: "Cotiza tu Proyecto",
      body: "Te ayudamos a seleccionar y configurar la solución de accionamiento ideal para tu operación, con asesoría técnica especializada y tiempos de respuesta rápidos.",
      button: {
        text: "Cotización personalizada",
        href: "/cotizar",
      },
      backgroundImage:
        "https://cdn.pixabay.com/photo/2019/08/09/20/08/worker-4395772_1280.jpg",
    },
    {
      id: "contacto-4",
      logo: { src: sewLogoSrc.src, alt: "SEW-EURODRIVE" },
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
      primaryColor="#c82e33"
    />
  );
};

export default HomeSlider;
