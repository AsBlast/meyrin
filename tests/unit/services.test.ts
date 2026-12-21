import { afterEach, describe, expect, it, vi } from 'vitest';
import { getAlbums, getConcours, getRubriques } from '../../src/services/content';
import { submitMembership } from '../../src/services/membership';
import { membershipSchema } from '../../src/types/schemas';
import { serializeJsonLd } from '../../src/utils';

const valid = {
  nom: 'Jeanne',
  email: 'jeanne@example.com',
  message: 'Je souhaite rejoindre le club.',
  consent: true,
  website: '',
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe('contenu local', () => {
  it('fournit les dix rubriques et quatre albums', async () => {
    expect(await getRubriques()).toHaveLength(10);
    expect(await getAlbums()).toHaveLength(4);
    expect(await getConcours()).toEqual([]);
  });
});

describe('avec une API', () => {
  it('valide la réponse et rejette des données non conformes', async () => {
    vi.stubEnv('VITE_API_URL', 'https://api.example.test');
    const fetchMock = vi.fn(async () => Response.json({ data: [{ id: 1 }] }));
    vi.stubGlobal('fetch', fetchMock);
    const api = await import('../../src/services/content');
    await expect(api.getConcours()).rejects.toThrow();
    expect(fetchMock).toHaveBeenCalledWith('https://api.example.test/concours', expect.anything());
  });
});

describe('adhésion', () => {
  it('ne simule pas d’envoi sans API', async () => {
    expect(await submitMembership(valid)).toBe('unavailable');
  });
  it('ignore silencieusement les robots', async () => {
    expect(await submitMembership({ ...valid, website: 'spam' })).toBe('sent');
  });
  it('exige le consentement et un e-mail valide', () => {
    expect(membershipSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
    expect(membershipSchema.safeParse({ ...valid, email: 'x' }).success).toBe(false);
  });
});

it('JSON-LD ne peut pas fermer la balise script', () => {
  expect(serializeJsonLd({ a: '</script>' })).not.toContain('</script>');
});
