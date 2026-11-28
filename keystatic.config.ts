// keystatic.config.ts
import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: process.env.NODE_ENV === 'development' 
    ? { kind: 'local' } 
    : { kind: 'github', repo: 'KrisScop/sito-cristiana' },
  collections: {
    // 1. BLOG UNIFICATO
    blog: collection({
      label: 'Blog Unificato (Arteterapia & Artista)',
      slugField: 'titolo',
      path: 'src/content/blog/*',
      format: { contentField: 'contenuto' },
      schema: {
        titolo: fields.slug({ name: { label: 'Titolo Articolo' } }),
        bozza: fields.checkbox({ label: 'Bozza (Non pubblicare)', defaultValue: false }),
        dataPubblicazione: fields.date({ 
          label: 'Data di Pubblicazione',
          validation: { isRequired: true }
        }),
        categoria: fields.select({
          label: 'Sezione di Appartenenza',
          options: [
            { label: 'Arteterapia', value: 'arteterapia' },
            { label: 'Artista', value: 'artista' },
            { label: 'Generico / Trasversale', value: 'generico' }
          ],
          defaultValue: 'arteterapia'
        }),
        riassunto: fields.text({ 
          label: 'Riassunto breve (per anteprima e SEO)',
          multiline: true 
        }),
        immagineCopertina: fields.image({
          label: 'Immagine di Copertina',
          directory: 'src/assets/blog',
          publicPath: '../../assets/blog/',
        }),
        contenuto: fields.document({
          label: 'Contenuto dell\'Articolo',
          formatting: true,
          dividers: true,
          links: true,
          images: { 
            directory: 'public/immagini-blog', 
            publicPath: '/immagini-blog/' 
          },
        }),
      },
    }),

    // 2. CALENDARIO EVENTI UNIFICATO
    eventi: collection({
      label: 'Calendario Eventi (Arteterapia & Artista)',
      slugField: 'titolo',
      path: 'src/content/eventi/*',
      format: { contentField: 'contenuto' },
      schema: {
        titolo: fields.slug({ name: { label: 'Titolo Evento' } }),
        bozza: fields.checkbox({ label: 'Bozza (Non pubblicare)', defaultValue: false }),
        categoria: fields.select({
          label: 'Sezione di Appartenenza',
          options: [
            { label: 'Arteterapia', value: 'arteterapia' },
            { label: 'Artista (Mostre / Atelier)', value: 'artista' },
            { label: 'Generico / Trasversale', value: 'generico' }
          ],
          defaultValue: 'arteterapia'
        }),
        dataInizio: fields.date({ 
          label: 'Data Evento (o Data Inizio) — Lascia vuoto per "Data da definire"' 
        }),
        dataFine: fields.date({ 
          label: 'Data Fine Evento (Opzionale — solo per mostre o percorsi di più giorni)' 
        }),
        orario: fields.text({ label: 'Orario (es. 18:30 - 20:30)' }),
        luogo: fields.text({ label: 'Luogo (es. Trieste, Via Tivarnella 3 / Online)' }),
        costo: fields.text({ label: 'Costo / Ingresso (es. Gratuito / 25€)' }),
        immagineCopertina: fields.image({
          label: 'Locandina / Immagine di Copertina (Opzionale)',
          directory: 'src/assets/eventi',
          publicPath: '../../assets/eventi/',
        }),
        contenuto: fields.document({
          label: 'Descrizione Completa dell\'Evento',
          formatting: true,
          dividers: true,
          links: true,
          images: { 
            directory: 'public/immagini-eventi', 
            publicPath: '/immagini-eventi/' 
          },
        }),
      },
    }),
  },
});