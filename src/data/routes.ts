export const routes = [
  { name: "Inicio", path: "/" },
  { name: "Quienes somos", path: "/quienes-somos" },
  {
    name: "Productos",
    path: "/productos",
    children: [
      { name: "Reductores", path: "#" },
      { name: "Motorreductores", path: "#" },
      { name: "Motores", path: "#" },
      { name: "Reductores industriales", path: "#" },
      { name: "Accionamientos descentralizadoos / Mecatrónica", path: "#" },
      { name: "Tecnología de variadores", path: "#" },
    ],
  },
  { name: "Cotizar", path: "/cotizar" },
  { name: "Contacto", path: "/contacto" },
];
