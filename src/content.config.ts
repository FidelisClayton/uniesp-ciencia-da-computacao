import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** `content/<materia>/...`: the subject id is the first folder. */
const materiaId = ({ entry }: { entry: string }) => entry.split('/')[0];

const materias = defineCollection({
  loader: glob({ base: './content', pattern: '*/materia.yaml', generateId: materiaId }),
  schema: z.object({
    nome: z.string(),
    descricao: z.string(),
    /** short symbol on the subject's tile, e.g. "p → q" */
    glyph: z.string(),
    /** oklch hue of the tile tint */
    hue: z.number(),
    /** credit line for the slides, shown in each aula's source note */
    autoria: z.string(),
  }),
});

const aulas = defineCollection({
  loader: glob({ base: './content', pattern: '*/aulas/*.mdx' }),
  schema: z.object({
    materia: z.string(),
    numero: z.number().int().positive(),
    titulo: z.string(),
    resumo: z.string(),
    tipo: z.enum(['aula', 'revisao', 'video']),
    fonte: z.string(),
    video: z.url().nullable(),
    secoes: z.array(z.object({ id: z.string(), titulo: z.string(), resumo: z.string() })),
    visuais_pendentes: z.array(z.object({ trecho: z.string(), slide: z.number(), motivo: z.string() })).default([]),
  }),
});

const fontes = defineCollection({
  loader: glob({ base: './content', pattern: '*/fontes/*.md' }),
  schema: z.object({
    materia: z.string(),
    aula: z.number(),
    titulo: z.string(),
    autoria: z.string().optional(),
    slides: z.number().optional(),
    arquivo: z.string().optional(),
    video: z.union([z.string(), z.array(z.string())]).optional(),
  }),
});

const glossarios = defineCollection({
  loader: glob({ base: './content', pattern: '*/glossario.yaml', generateId: materiaId }),
  schema: z.object({
    termos: z.array(
      z.object({
        termo: z.string(),
        /** HTML limited to <code> and <b> */
        definicao: z.string(),
        categoria: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { materias, aulas, fontes, glossarios };
