export const routes = [
  { name: "Inicio", path: "/" },
  { name: "Quienes somos", path: "/quienes-somos" },
  {
    name: "Productos",
    path: "/productos",
    children: [
      { name: "Reductores", path: "/productos/" },
      { name: "Motorreductores", path: "/productos/motores" },
      { name: "Motores", path: "/productos/motores" },
      {
        name: "Reductores industriales",
        path: "/productos/",
      },
      {
        name: "Accionamientos descentralizados / Mecatrónica",
        path: "/productos/",
      },
      {
        name: "Tecnología de variadores",
        path: "/productos/",
      },
    ],
  },
  { name: "Cotizar", path: "/cotizar" },
  { name: "Contacto", path: "/contacto" },
];
