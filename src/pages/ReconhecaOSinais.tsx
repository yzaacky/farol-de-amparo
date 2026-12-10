import React, { useState } from 'react';

const questions = [
  { id: 'q1', text: 'Alguém monitora suas ligações, mensagens de celular ou redes sociais?' },
  { id: 'q2', text: 'Você se sente constantemente pisando em ovos com medo da reação da outra pessoa?' },
  { id: 'q3', text: 'Seus documentos, cartão bancário ou dinheiro são retidos sem seu consentimento?' },
  { id: 'q4', text: 'Você é pressionada ou pressionado a ter relações sexuais para evitar brigas?' },
  { id: 'q5', text: 'A pessoa ameaça machucar você, seus filhos, parentes ou animais de estimação?' },
  { id: 'q6', text: 'A pessoa impede ou dificulta que você estude, trabalhe ou veja seus amigos?' }
];

export const ReconhecaOSinais: React.FC = () => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const countChecked = Object.values(checkedItems).filter(Boolean).length;

  const toggleCheck = (id: string) => {
    setCheckedItems((previous) => ({ ...previous, [id]: !previous[id] }));
  };

  return (
    <article className="content-page">
      <header className="page-intro">
        <p className="eyebrow">Perceber os padrões</p>
        <h1>Reconheça os sinais</h1>
        <p className="lead">
          A violência nem sempre é visível ou repentina. Muitas vezes ela se instala aos poucos,
          disfarçada de ciúme, preocupação ou proteção.
        </p>
      </header>

      <section className="content-panel" aria-labelledby="reflection-heading">
        <p className="eyebrow">Uma pausa para refletir</p>
        <h2 id="reflection-heading">Isso merece atenção?</h2>
        <p>
          Marque as situações que você já vivenciou ou presencia na sua rotina. Esta ferramenta é
          apenas para reflexão pessoal: não gera pontuação nem diagnóstico.
        </p>

        <form onSubmit={(event) => event.preventDefault()}>
          <fieldset className="reflection-list">
            <legend className="sr-only">Situações para reflexão sobre relacionamento</legend>
            {questions.map((question) => (
              <label
                className={`reflection-item${checkedItems[question.id] ? ' is-checked' : ''}`}
                key={question.id}
              >
                <input
                  type="checkbox"
                  checked={!!checkedItems[question.id]}
                  onChange={() => toggleCheck(question.id)}
                />
                <span>{question.text}</span>
              </label>
            ))}
          </fieldset>
        </form>

        {countChecked > 0 && (
          <aside className="reflection-guidance" aria-live="polite">
            <h3>Você pode buscar orientação</h3>
            <p>
              Se alguma situação parece familiar, considere conversar com um serviço especializado
              da rede pública. Você não precisa ter certeza absoluta nem reunir provas para pedir
              uma orientação inicial.
            </p>
          </aside>
        )}
      </section>

      <section className="content-panel" aria-labelledby="cycle-heading">
        <p className="eyebrow">Um padrão que pode se repetir</p>
        <h2 id="cycle-heading">O ciclo da violência</h2>
        <p>
          Em muitos relacionamentos afetivos, a violência pode ocorrer em um ciclo com fases que se
          repetem:
        </p>
        <ol className="cycle-list">
          <li><strong>Aumento da tensão:</strong> irritabilidade, ofensas verbais, crises de ciúme infundadas e ameaças veladas.</li>
          <li><strong>Explosão ou agressão:</strong> ocorre o ato violento, que pode ser físico, verbal, psicológico ou patrimonial.</li>
          <li><strong>Arrependimento:</strong> a pessoa agressora pede perdão, promete mudar e demonstra carinho, até que a tensão recomece.</li>
        </ol>
        <p className="cycle-note">
          Nem toda situação segue exatamente esse ciclo. Reconhecer padrões de repetição pode ajudar
          a diminuir a sensação de isolamento.
        </p>
      </section>
    </article>
  );
};
