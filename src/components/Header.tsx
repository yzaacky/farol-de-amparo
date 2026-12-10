import React, { useState } from 'react';
import { institutionConfig } from '../config/institutionConfig';
import { QuickExit } from './QuickExit';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'entenda', label: 'Entenda a violência' },
  { id: 'sinais', label: 'Reconheça os sinais' },
  { id: 'direitos', label: 'Direitos e proteção' },
  { id: 'buscar-ajuda', label: 'Como buscar ajuda' },
  { id: 'como-ajudar', label: 'Como ajudar alguém' },
  { id: 'rede', label: 'Rede de atendimento' },
  { id: 'materiais', label: 'Campanhas e materiais' },
  { id: 'sobre', label: 'Sobre o projeto' }
];

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="security-strip">
        <div className="container security-bar-inner">
          <span>
            Navegação segura. Para sair rapidamente, pressione <strong>ESC</strong>.
          </span>
          <QuickExit />
        </div>
      </div>

      <div className="container site-header-inner">
        <a
          className="brand-lockup"
          href="#/inicio"
          onClick={() => handleNavClick('inicio')}
          aria-label={`${institutionConfig.projectName} — início`}
        >
          <span className="brand-mark" aria-hidden="true">FA</span>
          <span className="brand-copy">
            <span className="brand-name">{institutionConfig.projectName}</span>
            <span className="brand-tagline">{institutionConfig.slogan}</span>
          </span>
        </a>

        <button
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="mobile-menu-btn"
          type="button"
        >
          <span aria-hidden="true">{isMenuOpen ? '×' : '☰'}</span>
          Menu
        </button>

        <nav
          id="primary-navigation"
          className={`main-nav${isMenuOpen ? ' open' : ''}`}
          aria-label="Navegação principal"
        >
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#/${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={activeTab === item.id ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
