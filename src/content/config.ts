import { defineCollection, z } from "astro:content";

const modelSchema = z.object({
  name: z.string(),
  partNumber: z.string().optional(),
  price: z.number().positive().optional(),
  currency: z.enum(["USD", "MXN", "EUR"]).optional(),
  specs: z.array(z.string()).optional(),
  group: z.string().optional(),
  link: z.string().url().optional(),
});

const productsCollection = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80, "El título no debe exceder los 80 caracteres."),
      description: z
        .string()
        .max(160, "La descripción no debe exceder los 160 caracteres."),
      image: image().optional(),
      models: z.array(modelSchema).min(1, "Debe haber al menos un modelo."),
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
      applications: z.array(z.string()).optional(),
      keyFeatures: z.array(z.string()),
      powerRange: z.string().optional(),
      voltage: z.string().optional(),
      mounting: z.string().optional(),
      datasheetLink: z.string().url().optional(),
      brochureLink: z.string().url().optional(),
      pubDate: z.date(),
      isDraft: z.boolean().default(false),
    }),
});

const blogsCollection = defineCollection({
  type: "content",
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      image: image().optional(),
      pubDate: z.date(),
      author: z.string().default("Equipo MG"),
      tags: z.array(z.string()).default(["industrial"]),
      isDraft: z.boolean().default(false),
      featured: z.boolean().default(false),
    }),
});

export const collections = {
  products: productsCollection,
  blogs: blogsCollection,
};
