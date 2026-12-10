import React from 'react';

const examples = [
  {
    avoid: '“Por que você simplesmente não vai embora?”',
    prefer: '“Sei que é uma situação difícil. Como posso apoiar você com segurança?”'
  },
  {
    avoid: '“Você precisa denunciar isso agora!”',
    prefer: '“Há serviços que podem orientar você. Quer que eu procure informações junto com você?”'
  },
  {
    avoid: '“Mas essa pessoa sempre pareceu tão boa...”',
    prefer: '“Eu acredito no que você está me contando e estou do seu lado.”'
  }
];

export const ComoAjudarAlguem: React.FC = () => (
  <article className="content-page">
    <header className="page-intro">
      <p className="eyebrow">Acolher sem julgar</p>
      <h1>Como ajudar alguém</h1>
      <p className="lead">
        Saber que uma amiga, familiar, vizinha ou colega está sofrendo violência pode ser
        angustiante. Uma presença respeitosa ajuda a pessoa a se sentir ouvida e apoiada.
      </p>
    </header>

    <section className="content-panel" aria-labelledby="support-heading">
      <p className="eyebrow">Apoio prático e cuidadoso</p>
      <h2 id="support-heading">O que fazer para apoiar</h2>
      <ul className="support-list">
        <li><strong>Escute sem julgar:</strong> deixe a pessoa falar no tempo dela e acolha o que está contando.</li>
        <li><strong>Respeite o tempo e as decisões:</strong> sair de uma situação de abuso pode ser complexo. Não pressione.</li>
        <li><strong>Combine um sinal discreto:</strong> uma palavra-chave por mensagem pode ajudar a pedir apoio.</li>
        <li><strong>Ofereça ajuda prática:</strong> guardar documentos, oferecer abrigo temporário ou acompanhar a pessoa a um serviço.</li>
        <li><strong>Em perigo imediato:</strong> se presenciar uma agressão em andamento, ligue 190 (Polícia Militar).</li>
      </ul>
    </section>

    <section className="content-panel" aria-labelledby="words-heading">
      <p className="eyebrow">A forma de falar importa</p>
      <h2 id="words-heading">O que evitar dizer — e como acolher</h2>
      <div className="advice-list">
        {examples.map((item) => (
          <div className="advice-item" key={item.avoid}>
            <div>
              <p className="advice-label avoid">Evite</p>
              <p><em>{item.avoid}</em></p>
            </div>
            <div>
              <p className="advice-label prefer">Prefira</p>
              <p><em>{item.prefer}</em></p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </article>
);
