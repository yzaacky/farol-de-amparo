import React from 'react';
import serviceData from '../data/localServices.json';
import { institutionConfig } from '../config/institutionConfig';

interface LocalService {
  id: string;
  name: string;
  type: string;
  address: string;
  phone: string;
  hours: string;
  services: string;
}

const localServices: LocalService[] = serviceData;

export const RedeDeAtendimento: React.FC = () => (
  <article className="content-page">
    <header className="page-intro">
      <p className="eyebrow">Onde buscar acolhimento</p>
      <h1>Rede de atendimento</h1>
      <p className="lead">
        Esta página reúne informações de serviços públicos de orientação, acolhimento e proteção
        em <strong>{institutionConfig.partnerInstitution.cityState}</strong>.
      </p>
    </header>

    {localServices.length === 0 ? (
      <section className="service-notice" role="status" aria-labelledby="services-pending">
        <p className="eyebrow">Informações em validação</p>
        <h2 id="services-pending">Serviços locais em atualização</h2>
        <p>
          Ainda não há contatos locais confirmados para publicação. Para evitar divulgar endereços
          ou telefones incorretos, esta lista será atualizada quando as informações forem verificadas.
        </p>
        <p>
          Em risco imediato, ligue para{' '}
          <a href={`tel:${institutionConfig.emergencyNumbers.police}`}>190 (Polícia Militar)</a>.
          Para orientação, ligue para{' '}
          <a href={`tel:${institutionConfig.emergencyNumbers.womenCentral}`}>180 (Central de Atendimento à Mulher)</a>.
          O <a href={`tel:${institutionConfig.emergencyNumbers.humanRights}`}>Disque 100</a> recebe
          denúncias de violações de direitos humanos.
        </p>
      </section>
    ) : (
      <div className="service-grid">
        {localServices.map((service) => (
          <article className="service-card" key={service.id}>
            <p className="service-type">{service.type}</p>
            <h2>{service.name}</h2>
            <hr />
            <p className="service-detail"><strong>Endereço:</strong> {service.address}</p>
            <p className="service-detail"><strong>Telefone:</strong> {service.phone}</p>
            <p className="service-detail"><strong>Horário:</strong> {service.hours}</p>
            <p className="service-description"><strong>Serviços:</strong> {service.services}</p>
          </article>
        ))}
      </div>
    )}
  </article>
);
