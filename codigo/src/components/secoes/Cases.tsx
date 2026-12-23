import { Acordeao } from '@/components/Acordeao';
import { notaCases, type Case } from '@/conteudo';

export function Cases({ lista }: { lista: Case[] }) {
  if (lista.length === 0) return null;
  return (
    <section className="cases" id="cases">
      <h2 data-revela>Projetos que coordenei</h2>
      <Acordeao lista={lista} />
      <p className="nota">{notaCases}</p>
    </section>
  );
}
