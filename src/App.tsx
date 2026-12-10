import React, { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { EntendaAViolencia } from './pages/EntendaAViolencia';
import { ReconhecaOSinais } from './pages/ReconhecaOSinais';
import { DireitosEProtecao } from './pages/DireitosEProtecao';
import { ComoBuscarAjuda } from './pages/ComoBuscarAjuda';
import { ComoAjudarAlguem } from './pages/ComoAjudarAlguem';
import { RedeDeAtendimento } from './pages/RedeDeAtendimento';
import { MateriaisEducativos } from './pages/MateriaisEducativos';
import { SobreOProjeto } from './pages/SobreOProjeto';
import { SkipLink } from './components/SkipLink';
import './styles/variables.css';
import './styles/global.css';

const pageIds = [
  'inicio',
  'entenda',
  'sinais',
  'direitos',
  'buscar-ajuda',
  'como-ajudar',
  'rede',
  'materiais',
  'sobre'
] as const;

type PageId = typeof pageIds[number];

const pageTitles: Record<PageId, string> = {
  inicio: 'Início',
  entenda: 'Entenda a violência',
  sinais: 'Reconheça os sinais',
  direitos: 'Direitos e proteção',
  'buscar-ajuda': 'Como buscar ajuda',
  'como-ajudar': 'Como ajudar alguém',
  rede: 'Rede de atendimento',
  materiais: 'Campanhas e materiais',
  sobre: 'Sobre o projeto'
};

const getPageFromHash = (hash: string): PageId | null => {
  if (!hash.startsWith('#/')) {
    return null;
  }

  const requestedPage = hash.slice(2);
  return pageIds.find((pageId) => pageId === requestedPage) ?? 'inicio';
};

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PageId>(
    () => getPageFromHash(window.location.hash) ?? 'inicio'
  );
  const previousTab = useRef(activeTab);

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash(window.location.hash);
      if (nextPage) {
        setActiveTab(nextPage);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = `${pageTitles[activeTab]} | Farol de Amparo`;

    if (previousTab.current !== activeTab) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }

    previousTab.current = activeTab;
  }, [activeTab]);

  const navigateToPage = (page: string) => {
    const nextPage = pageIds.find((pageId) => pageId === page);
    if (!nextPage || window.location.hash === `#/${nextPage}`) {
      return;
    }

    window.location.hash = `/${nextPage}`;
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'inicio':
        return <Home setActiveTab={navigateToPage} />;
      case 'entenda':
        return <EntendaAViolencia />;
      case 'sinais':
        return <ReconhecaOSinais />;
      case 'direitos':
        return <DireitosEProtecao />;
      case 'buscar-ajuda':
        return <ComoBuscarAjuda />;
      case 'como-ajudar':
        return <ComoAjudarAlguem />;
      case 'rede':
        return <RedeDeAtendimento />;
      case 'materiais':
        return <MateriaisEducativos />;
      case 'sobre':
        return <SobreOProjeto />;
      default:
        return <Home setActiveTab={navigateToPage} />;
    }
  };

  return (
    <div className="app-shell" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <SkipLink />

      <Header activeTab={activeTab} setActiveTab={navigateToPage} />

      <main id="main-content" tabIndex={-1} className="main-content container">
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
};

export default App;