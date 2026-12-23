type Ambiente = Record<string, string | undefined>;

export function calculaEndereco(env: Ambiente): string {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL;
  const endereco = env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : 'http://localhost:3000');
  return endereco.replace(/\/+$/, '');
}

/** Endereço público do site, sem barra no final. */
export const enderecoSite = calculaEndereco(process.env);
