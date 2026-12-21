import { useSuspenseQuery } from '@tanstack/react-query';
import { getAlbums, getConcours, getResultats, getRubriques } from '../services/content';

export const useRubriques = () =>
  useSuspenseQuery({ queryKey: ['rubriques'], queryFn: getRubriques }).data;
export const useConcours = () =>
  useSuspenseQuery({ queryKey: ['concours'], queryFn: getConcours }).data;
export const useResultats = () =>
  useSuspenseQuery({ queryKey: ['resultats'], queryFn: getResultats }).data;
export const useAlbums = () => useSuspenseQuery({ queryKey: ['albums'], queryFn: getAlbums }).data;
