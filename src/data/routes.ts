export const routes = [
  { name: "Inicio", path: "/" },
  { name: "Quienes somos", path: "/quienes-somos" },
  { name: "Blogs", path: "/blogs" },
  {
    name: "Productos",
    path: "/productos",
    children: [
      { name: "Reductores", path: "/productos/reductores" },
      { name: "Motorreductores", path: "/productos/motorreductores" },
      { name: "Motores", path: "/productos/motores" },
      {
        name: "Reductores industriales",
        path: "/productos/reductores-industriales",
      },
      {
        name: "Accionamientos descentralizados / Mecatrónica",
        path: "/productos/acciona",
      },
      {
        name: "Tecnología de variadores",
        path: "/productos/variadores",
      },
    ],
  },
  { name: "Cotizar", path: "/cotizar" },
  { name: "Contacto", path: "/contacto" },
];
