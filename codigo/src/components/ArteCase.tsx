import type { CSSProperties } from 'react';
import type { Case } from '@/conteudo';

const alturasMigracao = [30, 70, 110, 150];
const barrasFunil = ['95%', '72%', '52%', '36%'];

function Quadro() {
  return (
    <div className="art kan">
      <div>
        Iniciativa
        <i className="mv" />
        <i />
        <i />
      </div>
      <div>
        Revisão
        <i className="vazio" />
        <i />
      </div>
      <div>
        Aprovado
        <i className="vazio" />
        <i />
        <i />
      </div>
    </div>
  );
}

function Migracao() {
  return (
    <div className="art">
      <svg viewBox="0 0 320 180">
        {alturasMigracao.map((y, i) => {
          const caminho = `M50 ${y}C140 ${y} 180 ${180 - y} 270 ${180 - y}`;
          return (
            <g key={y}>
              <path d={caminho} fill="none" stroke="#8a8a8a" strokeWidth="2" />
              <circle cx="50" cy={y} r="9" fill="#fff" />
              <circle cx="270" cy={180 - y} r="9" fill="var(--viva)" />
              <circle
                className="viaja"
                r="5"
                fill="var(--viva)"
                style={{ offsetPath: `path("${caminho}")`, animationDelay: `${i * 0.5}s` }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Funil() {
  return (
    <div className="art pipe">
      {barrasFunil.map((altura, i) => (
        <b key={altura} style={{ '--h': altura, '--d': `${0.2 + i * 0.1}s` } as CSSProperties} />
      ))}
    </div>
  );
}

const artes = { quadro: Quadro, migracao: Migracao, funil: Funil };

export function ArteCase({ tipo }: { tipo: Case['arte'] }) {
  const Arte = artes[tipo];
  return (
    <div>
      <div aria-hidden="true">
        <Arte />
      </div>
      <p className="fic">Imagem ilustrativa, dados fictícios</p>
    </div>
  );
}
