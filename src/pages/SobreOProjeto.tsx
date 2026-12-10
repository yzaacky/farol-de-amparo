import React from 'react';
import { institutionConfig } from '../config/institutionConfig';

export const SobreOProjeto: React.FC = () => {
  const { extensionProject, partnerInstitution } = institutionConfig;

  return (
    <article className="content-page">
      <header className="page-intro">
        <p className="eyebrow">Sobre esta iniciativa</p>
        <h1>Sobre o projeto Farol de Amparo</h1>
        <p className="lead">
          Um recurso digital educativo para ampliar o acesso a informações sobre direitos,
          proteção e caminhos para buscar apoio.
        </p>
      </header>

      <section className="content-panel" aria-labelledby="extension-heading">
        <p className="eyebrow">Formação e comunidade</p>
        <h2 id="extension-heading">Atividade curricular de extensão universitária</h2>
        <p>
          Este site é resultado de uma atividade prática de extensão universitária do curso de{' '}
          <strong>{extensionProject.course}</strong> do <strong>{extensionProject.university}</strong>.
        </p>
        <p>
          O projeto foi desenvolvido em colaboração com a instituição parceira{' '}
          <strong>{partnerInstitution.name}</strong>, com o objetivo de disponibilizar à comunidade
          um recurso digital acessível, educativo e humanizado para o enfrentamento da violência doméstica.
        </p>
      </section>

      <section className="content-panel" aria-labelledby="ods-heading">
        <p className="eyebrow">Compromisso público</p>
        <h2 id="ods-heading">Alinhamento com o ODS 16 da ONU</h2>
        <p><strong>{extensionProject.ods}</strong></p>
        <p>
          O Objetivo de Desenvolvimento Sustentável 16 busca promover sociedades inclusivas e
          pacíficas, ampliar o acesso à justiça e construir instituições eficazes, responsáveis e
          inclusivas em todos os níveis.
        </p>
      </section>

      <section className="content-panel" aria-labelledby="project-details-heading">
        <p className="eyebrow">Créditos</p>
        <h2 id="project-details-heading">Ficha técnica e responsáveis</h2>
        <dl className="detail-list">
          <div><dt>Desenvolvedor</dt><dd>{extensionProject.studentName}</dd></div>
          <div><dt>Instituição parceira</dt><dd>{partnerInstitution.name}</dd></div>
          <div><dt>Responsável na instituição</dt><dd>{partnerInstitution.responsiblePerson}</dd></div>
          <div><dt>Município/UF</dt><dd>{partnerInstitution.cityState}</dd></div>
          <div><dt>Última revisão de conteúdo</dt><dd>{institutionConfig.lastRevisionDate}</dd></div>
        </dl>
      </section>
    </article>
  );
};
