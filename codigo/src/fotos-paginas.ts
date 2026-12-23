/** O GitHub Pages não redimensiona imagens, então usa as versões criadas por `scripts/paginas.mjs`. */
export default function endereco({ src, width }: { src: string; width: number }): string {
  return `/Daniel-Oliveira-Portifolio${src.replace(/\.webp$/, `-${width}.webp`)}`;
}
