import { defineCollection, z } from "astro:content";

// Define el schema para los modelos individuales
const modelSchema = z.object({
  name: z.string(),
  partNumber: z.string().optional(),
  price: z.number().positive().optional(),
  currency: z.enum(["USD", "MXN", "EUR"]).optional(),
  specs: z.array(z.string()).optional(),

  // --- NUEVOS CAMPOS AGREGADOS ---
  group: z.string().optional(), // Para agrupar (ej: "Montaje en la pared")
  link: z.string().url().optional(), // Para software o enlaces externos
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

      // --- Lista de modelos (ahora soporta grupos y links) ---
      models: z
        .array(modelSchema)
        .min(1, "Debe haber al menos un modelo especificado."),

      // --- 2. Información del Distribuidor/Marca ---
      brand: z.string(),
      isFeatured: z.boolean().default(false),
      category: z.enum([
        "reductores",
        "motores",
        "variadores",
        "accionamientos",
        "motorreductores",
        "reductores-industriales",
        "sensores",
        "otros",
      ]),

      // --- 3. Detalles Técnicos ---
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
