import type { Metadata } from 'next';
import { Big_Shoulders, Instrument_Sans } from 'next/font/google';
import { descricao } from '@/conteudo';
import { enderecoSite } from '@/site';
import './globals.css';

const titulos = Big_Shoulders({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--fonte-titulo',
  adjustFontFallback: false,
  fallback: ['Impact', 'Arial Narrow'],
});
const textos = Instrument_Sans({ subsets: ['latin'], variable: '--fonte-texto' });

const titulo = 'Daniel Oliveira · Gestor de projetos de tecnologia';

export const metadata: Metadata = {
  metadataBase: new URL(new URL(enderecoSite).origin),
  title: titulo,
  description: descricao,
  alternates: { canonical: `${enderecoSite}/` },
  openGraph: { title: titulo, description: descricao, url: `${enderecoSite}/`, locale: 'pt_BR', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${titulos.variable} ${textos.variable}`}>
      <body>{children}</body>
    </html>
  );
}
