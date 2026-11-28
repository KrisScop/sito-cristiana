// src/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.mdoc", base: "./src/content/blog" }),
  schema: ({ image }) => z.object({
    titolo: z.string(),
    bozza: z.boolean().default(false).optional(),
    dataPubblicazione: z.coerce.date().optional().nullable(),
    categoria: z.enum(['arteterapia', 'artista', 'generico']).default('generico').optional(),
    riassunto: z.string().optional(),
    immagineCopertina: image().optional(),
  }),
});

const eventiCollection = defineCollection({
  loader: glob({ pattern: "**/*.mdoc", base: "./src/content/eventi" }),
  schema: ({ image }) => z.object({
    titolo: z.string(),
    bozza: z.boolean().default(false).optional(),
    categoria: z.enum(['arteterapia', 'artista', 'generico']).default('arteterapia').optional(),
    dataInizio: z.coerce.date().optional().nullable(),
    dataFine: z.coerce.date().optional().nullable(),
    orario: z.string().optional(),
    luogo: z.string().optional(),
    costo: z.string().optional(),
    immagineCopertina: image().optional(),
  }),
});

export const collections = {
  'blog': blogCollection,
  'eventi': eventiCollection,
};