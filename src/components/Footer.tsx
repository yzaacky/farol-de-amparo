import React from 'react';
import { institutionConfig } from '../config/institutionConfig';

export const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <section className="footer-column" aria-labelledby="footer-about">
          <h3 id="footer-about">{institutionConfig.projectName}</h3>
          <p>
            Site institucional e informativo sem fins lucrativos. Não realiza atendimento direto de
            emergências ou denúncias.
          </p>
          <p>
            {institutionConfig.extensionProject.university} — {institutionConfig.extensionProject.ods}
          </p>
        </section>

        <section className="footer-column" aria-labelledby="footer-hotlines">
          <h4 id="footer-hotlines">Canais oficiais e nacionais</h4>
          <ul>
            <li><a href={`tel:${institutionConfig.emergencyNumbers.police}`}>190</a> · Polícia Militar (emergência)</li>
            <li><a href={`tel:${institutionConfig.emergencyNumbers.womenCentral}`}>180</a> · Central de Atendimento à Mulher</li>
            <li><a href={`tel:${institutionConfig.emergencyNumbers.humanRights}`}>100</a> · Disque Direitos Humanos</li>
          </ul>
        </section>

        <section className="footer-column" aria-labelledby="footer-partner">
          <h4 id="footer-partner">Instituição parceira</h4>
          <p>{institutionConfig.partnerInstitution.name}</p>
          <p>{institutionConfig.partnerInstitution.address}</p>
          <ul>
            <li>
              Telefone:{' '}
              <a href={`tel:${institutionConfig.partnerInstitution.phone.replace(/\s/g, '')}`}>
                {institutionConfig.partnerInstitution.phone}
              </a>
            </li>
            <li>
              Site:{' '}
              <a href={institutionConfig.partnerInstitution.website} target="_blank" rel="noopener noreferrer">
                {institutionConfig.partnerInstitution.website}
              </a>
            </li>
            <li>Horário: {institutionConfig.partnerInstitution.workingHours}</li>
          </ul>
        </section>
      </div>

      <div className="footer-bottom">
        <p>
          Desenvolvido como atividade de extensão acadêmica. Fontes legais baseadas na Lei Federal
          nº 11.340/2006 (Lei Maria da Penha).
        </p>
        <p>Última atualização: {institutionConfig.lastRevisionDate}</p>
      </div>
    </div>
  </footer>
);
