import React from 'react';
import { institutionConfig } from '../config/institutionConfig';

export const EmergencyBanner: React.FC = () => (
  <section className="emergency-banner" aria-label="Canais de emergência e atendimento imediato">
    <div className="emergency-copy">
      <p className="eyebrow">Se houver risco imediato</p>
      <h2>Ligue para a Polícia Militar: 190</h2>
      <p>
        Procure um local seguro e acione a polícia. A ligação é gratuita e funciona 24 horas.
      </p>
    </div>
    <div className="emergency-actions">
      <a href={`tel:${institutionConfig.emergencyNumbers.police}`} className="btn btn-emergency">
        Ligar 190
      </a>
      <a href={`tel:${institutionConfig.emergencyNumbers.womenCentral}`} className="btn btn-secondary">
        Central da Mulher · 180
      </a>
      <a href={`tel:${institutionConfig.emergencyNumbers.humanRights}`} className="btn btn-secondary">
        Disque Direitos Humanos · 100
      </a>
    </div>
  </section>
);
