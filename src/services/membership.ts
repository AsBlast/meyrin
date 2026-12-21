import { z } from 'zod';
import { membershipSchema, type Membership } from '../types/schemas';
import { API_URL, apiRequest } from './apiClient';

export type SubmitResult = 'sent' | 'unavailable';

/** Ne simule jamais un envoi : sans API, le résultat est « unavailable ». */
export async function submitMembership(input: Membership): Promise<SubmitResult> {
  const data = membershipSchema.parse(input);
  if (data.website) return 'sent'; // robot : réponse neutre, rien n'est transmis
  if (!API_URL) return 'unavailable';
  await apiRequest('/adhesions', z.unknown(), { method: 'POST', body: data });
  return 'sent';
}
