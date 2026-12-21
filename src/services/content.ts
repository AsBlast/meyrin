import { z } from 'zod';
import {
  albumSchema,
  apiResponse,
  concoursSchema,
  resultatSchema,
  rubriqueSchema,
} from '../types/schemas';
import { API_URL, apiRequest } from './apiClient';

/** Lit l'API si VITE_API_URL est défini, sinon le JSON local. Les deux passent par Zod. */
async function load<T extends z.ZodType>(
  endpoint: string,
  schema: T,
  local: () => Promise<{ default: unknown }>,
): Promise<z.output<T>[]> {
  if (API_URL) {
    const res = await apiRequest(endpoint, apiResponse(z.array(schema)));
    return res.data as z.output<T>[];
  }
  return z.array(schema).parse((await local()).default);
}

export const getRubriques = () =>
  load('/rubriques', rubriqueSchema, () => import('../content/rubriques.json'));
export const getConcours = () =>
  load('/concours', concoursSchema, () => import('../content/concours.json'));
export const getResultats = () =>
  load('/resultats', resultatSchema, () => import('../content/resultats.json'));
export const getAlbums = () => load('/albums', albumSchema, () => import('../content/albums.json'));
