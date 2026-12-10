import React from 'react';
import { EmergencyBanner } from '../components/EmergencyBanner';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

const violenceTypes = [
  {
    title: 'Violência física',
    description: 'Ações que ofendem a integridade ou a saúde corporal.',
    examples: ['Empurrões, chutes, tapas ou sacodes', 'Apertos no braço que deixam marcas', 'Uso de objetos para ferir ou intimidar']
  },
  {
    title: 'Violência psicológica',
    description: 'Comportamentos que causam sofrimento emocional ou controlam a vida da pessoa.',
    examples: ['Humilhações e ameaças', 'Isolamento de amigos e familiares', 'Controle excessivo da rotina']
  },
  {
    title: 'Violência sexual',
    description: 'Constrangimento ou coerção para uma relação ou prática sexual não desejada.',
    examples: ['Forçar relações por chantagem', 'Impedir o uso de contraceptivos', 'Exigir atos que causam desconforto']
  },
  {
    title: 'Violência patrimonial',
    description: 'Controle, retenção ou destruição de dinheiro, documentos e objetos.',
    examples: ['Reter salário ou cartões', 'Destruir objetos pessoais', 'Esconder documentos']
  },
  {
    title: 'Violência moral',
    description: 'Calúnia, difamação, injúria e exposição que atacam a reputação.',
    examples: ['Acusações falsas', 'Ofensas e desqualificação', 'Exposição da vida íntima']
  }
];

const pathways = [
  { id: 'entenda', number: '01', label: 'Quero entender o que estou vivendo' },
  { id: 'direitos', number: '02', label: 'Preciso conhecer meus direitos' },
  { id: 'como-ajudar', number: '03', label: 'Quero apoiar alguém próximo' },
  { id: 'rede', number: '04', label: 'Preciso encontrar um serviço' }
];

export const Home: React.FC<HomeProps> = ({ setActiveTab }) => (
  <div className="home-page">
    <section className="hero-section" aria-labelledby="home-heading">
      <div className="hero-copy">
        <p className="eyebrow">Informação · proteção · apoio</p>
        <h1 id="home-heading">Reconhecer a violência pode ser o começo de um caminho mais seguro.</h1>
        <p>
          Informações claras para compreender os sinais, conhecer seus direitos e encontrar serviços
          de apoio público na sua região. Se estiver acompanhando alguém, também há orientações para
          ajudar com respeito.
        </p>
        <div className="hero-actions">
          <button onClick={() => setActiveTab('buscar-ajuda')} className="btn btn-primary" type="button">
            Preciso de orientação
          </button>
          <button onClick={() => setActiveTab('como-ajudar')} className="btn btn-secondary" type="button">
            Quero ajudar alguém
          </button>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <svg className="lighthouse-illustration" viewBox="0 0 360 300" fill="none">
          <circle cx="185" cy="145" r="115" stroke="#7191AD" strokeOpacity=".36" />
          <circle cx="185" cy="145" r="82" stroke="#7191AD" strokeOpacity=".3" />
          <path d="M56 207c35-21 73-31 114-31s79 10 134 31" stroke="#83A1BB" strokeOpacity=".48" strokeWidth="2" />
          <path d="M35 225c42-19 87-28 135-28 52 0 101 9 155 28" stroke="#83A1BB" strokeOpacity=".28" strokeWidth="2" />
          <path d="m187 55 74-31-60 50" fill="#D9B684" fillOpacity=".28" />
          <path d="m181 55-74-31 60 50" fill="#D9B684" fillOpacity=".16" />
          <path d="M162 92h40l18 131h-76l18-131Z" fill="#E8EDF2" />
          <path d="M162 92h40l4 29h-48l4-29Z" fill="#C5D1DC" />
          <path d="m153 161 49-18 4 29-57 21 4-32Z" fill="#294C68" />
          <path d="m149 190 61-22 4 32-69 25 4-35Z" fill="#E8EDF2" />
          <path d="M157 85h50l-5-26h-40l-5 26Z" fill="#F2D4A8" />
          <path d="M151 59h62l-9-13h-44l-9 13Z" fill="#D9B684" />
          <path d="M165 72h13v13h-13zM187 72h13v13h-13z" fill="#243E56" />
          <path d="M168 223v-24c0-7 5-12 12-12s12 5 12 12v24" fill="#294C68" />
          <path d="M139 226h89" stroke="#D9B684" strokeWidth="4" strokeLinecap="round" />
          <path d="M222 135h22M226 145h26M230 155h24" stroke="#D9B684" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />
          <circle cx="182" cy="32" r="5" fill="#F1D49E" />
        </svg>
        <div className="hero-note">
          <span className="pathway-icon">i</span>
          <span><strong>Você não está só.</strong> Informação segura, no seu tempo.</span>
        </div>
      </div>
    </section>

    <EmergencyBanner />

    <section className="intro-card home-section" aria-labelledby="intro-heading">
      <div className="intro-rule" aria-hidden="true" />
      <div>
        <p className="eyebrow">Um primeiro passo</p>
        <h2 id="intro-heading">Nem sempre é fácil dar nome ao que está acontecendo.</h2>
        <p>
          A violência doméstica nem sempre começa com uma agressão física. Pode aparecer de formas
          mais silenciosas, como controle excessivo, humilhação, ameaça, isolamento de amigos e
          familiares, pressão sexual ou retenção de dinheiro e documentos.
        </p>
        <p className="intro-tip">
          <span aria-hidden="true">→</span>
          Conhecer esses sinais ajuda a identificar o problema e procurar apoio especializado com segurança.
        </p>
      </div>
    </section>

    <section className="violence-section home-section" aria-labelledby="violence-heading">
      <div className="section-heading">
        <p className="eyebrow">Reconhecer para compreender</p>
        <h2 id="violence-heading">A violência pode assumir diferentes formas</h2>
        <p>
          A Lei Maria da Penha (Lei nº 11.340/2006) reconhece cinco formas principais. Mais de uma
          pode acontecer ao mesmo tempo.
        </p>
      </div>

      <div className="violence-grid">
        {violenceTypes.map((item, index) => (
          <article className="info-card violence-card" data-number={`0${index + 1}`} key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <ul>
              {item.examples.map((example) => <li key={example}>{example}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="home-section-action">
        <button onClick={() => setActiveTab('entenda')} className="btn btn-secondary" type="button">
          Conheça os tipos de violência <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>

    <section className="pathways-section home-section" aria-labelledby="pathways-heading">
      <div className="section-heading">
        <p className="eyebrow">Explore com calma</p>
        <h2 id="pathways-heading">Por onde você gostaria de começar?</h2>
        <p>Escolha o assunto mais importante para você agora.</p>
      </div>
      <div className="pathways-grid">
        {pathways.map((pathway) => (
          <a
            className="pathway-link"
            href={`#/${pathway.id}`}
            onClick={() => setActiveTab(pathway.id)}
            key={pathway.id}
          >
            <span className="pathway-icon" aria-hidden="true">{pathway.number}</span>
            <span>{pathway.label}</span>
          </a>
        ))}
      </div>
    </section>

    <p className="closing-note">
      “A informação não resolve tudo sozinha, mas pode ajudar a reconhecer direitos e encontrar apoio seguro.”
    </p>
  </div>
);
