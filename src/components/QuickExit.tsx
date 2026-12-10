import React, { useEffect } from 'react';

export const QuickExit: React.FC = () => {
const handleQuickExit = () => {
    // A saída rápida não deve deixar esta página no botão Voltar.
    window.location.replace("https://www.google.com.br");
};

useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
if (event.key === 'Escape' || event.key === 'Esc') {
    event.preventDefault();
        handleQuickExit();
}
    };

  window.addEventListener('keydown', handleKeyDown, true);
  return () => window.removeEventListener('keydown', handleKeyDown, true);
}, []);

return (
    <div className="quick-exit">
    <button
        onClick={handleQuickExit}
        aria-label="Sair rápido deste site e ir para a pesquisa do Google. Você também pode pressionar a tecla Esc a qualquer momento."
        type="button"
      >
        <span>Sair rápido</span>
        <span>(Atalho: Esc)</span>
      </button>
    </div>
  );
};