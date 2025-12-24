import { defineCollection, z } from "astro:content";

// Define el schema para los modelos individuales
const modelSchema = z.object({
  name: z.string(), // Nombre específico del modelo (ej: VLT HVAC Drive FC 102)
  partNumber: z.string().optional(), // Número de parte del fabricante (crucial para pedidos)
  price: z.number().positive().optional(), // Precio (opcional, por si decides mostrarlo o usarlo internamente)
  currency: z.enum(["USD", "MXN", "EUR"]).optional(), // Moneda del precio
  specs: z.array(z.string()).optional(), // Especificaciones únicas del modelo (ej: IP66, 3HP, Filtro Armónico Integrado)
});

const productsCollection = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      // --- 1. Identificación Básica ---
      title: z.string().max(80, "El título no debe exceder los 80 caracteres."),
      description: z
        .string()
        .max(160, "La descripción no debe exceder los 160 caracteres."),
      image: image().optional(),

      // --- NUEVO CAMPO PARA MODELOS ESPECÍFICOS ---
      models: z
        .array(modelSchema)
        .min(1, "Debe haber al menos un modelo especificado."),

      // --- 2. Información del Distribuidor/Marca (y el resto de campos) ---
      brand: z.string(),
      isFeatured: z.boolean().default(false),
      category: z.enum([
        "reductores",
        "motores",
        "variadores", // Donde irían los convertidores de frecuencia
        "accionamientos",
        "motorreductores",
        "reductores-industriales",
        "sensores",
        "otros",
      ]),
      // ... (El resto de campos se mantienen igual)
      applications: z.array(z.string()).optional(),
      keyFeatures: z.array(z.string()),
      powerRange: z.string().optional(),
      voltage: z.string().optional(),
      mounting: z.string().optional(),

      // --- 4. Recursos y Enlaces ---
      datasheetLink: z.string().url().optional(),
      brochureLink: z.string().url().optional(),

      // --- 5. Metadatos ---
      pubDate: z.date(),
      isDraft: z.boolean().default(false),
    }),
});

export const collections = {
  products: productsCollection,
};
