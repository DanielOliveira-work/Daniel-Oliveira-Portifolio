import { Movimento } from '@/components/Movimento';
import { Abertura } from '@/components/secoes/Abertura';
import { Cases } from '@/components/secoes/Cases';
import { Certificacoes } from '@/components/secoes/Certificacoes';
import { ComoTrabalho } from '@/components/secoes/ComoTrabalho';
import { Contato } from '@/components/secoes/Contato';
import { Menu } from '@/components/secoes/Menu';
import { Projetos } from '@/components/secoes/Projetos';
import { Rua } from '@/components/secoes/Rua';
import { Servicos } from '@/components/secoes/Servicos';
import { Sobre } from '@/components/secoes/Sobre';
import { Summit } from '@/components/secoes/Summit';
import { casesPublicados } from '@/conteudo';

export default function Pagina() {
  const cases = casesPublicados();
  const temCases = cases.length > 0;
  return (
    <>
      <Menu temCases={temCases} />
      <main>
        <Abertura temCases={temCases} />
        <Servicos />
        <Cases lista={cases} />
        <ComoTrabalho />
        <Projetos />
        <Sobre />
        <Rua />
        <Summit />
        <Certificacoes />
        <Contato />
      </main>
      <Movimento />
    </>
  );
}
