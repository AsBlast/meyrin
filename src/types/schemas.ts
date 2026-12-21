import { z } from 'zod';

// La CSP interdit eval : désactive la compilation à la volée de Zod.
z.config({ jitless: true });

export const linkSchema = z.object({ label: z.string(), url: z.url() });

export const rubriqueSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  path: z.string().regex(/^\/(?:[a-z0-9-]+\/)*$/),
});

export const concoursSchema = z.object({
  id: z.string(),
  nom: z.string(),
  /** Format ISO 8601 (AAAA-MM-JJ). */
  date: z.iso.date(),
  lieu: z.string(),
  inscriptionUrl: z.url().optional(),
  reglementUrl: z.url().optional(),
});

export const resultatSchema = z.object({
  id: z.string(),
  concours: z.string(),
  date: z.iso.date(),
  podium: z.array(z.string()).min(1),
});

export const albumSchema = z.object({
  id: z.string(),
  title: z.string(),
  sourceUrl: z.url(),
  /** Renseigné par `npm run images` une fois la photo déposée dans photos/. */
  image: z
    .object({
      base: z.string(),
      widths: z.array(z.number().int().positive()).min(1),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      alt: z.string().min(5),
    })
    .optional(),
});

export const membershipSchema = z.object({
  nom: z
    .string()
    .trim()
    .min(2, 'Indiquez votre nom (2 caractères minimum).')
    .max(80, 'Nom trop long.'),
  email: z
    .string()
    .trim()
    .max(120, 'Adresse trop longue.')
    .pipe(z.email('Indiquez une adresse e-mail valide.')),
  message: z
    .string()
    .trim()
    .min(10, 'Votre message doit contenir au moins 10 caractères.')
    .max(2000, 'Message limité à 2000 caractères.'),
  consent: z
    .boolean()
    .refine((v) => v, 'Votre consentement est nécessaire pour envoyer la demande.'),
  /** Honeypot : doit rester vide. */
  website: z.string(),
});

/** Enveloppe attendue de l'API future. */
export const apiResponse = <T extends z.ZodType>(data: T) => z.object({ data });

export type Link = z.infer<typeof linkSchema>;
export type Rubrique = z.infer<typeof rubriqueSchema>;
export type Concours = z.infer<typeof concoursSchema>;
export type Resultat = z.infer<typeof resultatSchema>;
export type Album = z.infer<typeof albumSchema>;
export type MembershipInput = z.input<typeof membershipSchema>;
export type Membership = z.output<typeof membershipSchema>;
export interface ApiResponse<T> {
  data: T;
}
