"use client";
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useSidebar } from '@/contexts/SidebarContext';

const navigation = {
  'Módulo 4': {
    path: '/',
    components: [
      { id: 'apresentacao-1',   title: 'Vídeo de Apresentação' },
      { id: 'monitorar-avaliar', title: 'Monitorar e Avaliar' },
      { id: 'onde-estamos',     title: 'Onde Estamos no Projeto' },
      { id: 'ao-final',         title: 'Ao Final do Módulo' },
    ]
  },
  'Métodos Avaliativos': {
    path: '/metodosavaliativos',
    components: [
      { id: 'ma-intro',                  title: 'Autoavaliação e Pares' },
      { id: 'ma-reflex',                 title: 'Envolvimento dos Estudantes' },
      { id: 'rubrica',                   title: 'Rubrica de Avaliação' },
      { id: 'ma-porque',                 title: 'Por que Autoavaliar?' },
      { id: 'habilidades-autoavaliacao', title: 'Habilidades Desenvolvidas' },
      { id: 'ma-aplicacao',              title: 'Como Aplicar a Autoavaliação' },
      { id: 'planejamento-autoavaliacao', title: 'Planejando a Autoavaliação' },
      { id: 'ma-av-pares',              title: 'Avaliação entre Pares' },
      { id: 'ma-relevancia-profissional', title: 'Relevância Profissional' },
    ]
  },
  'Culminância': {
    path: '/culminancia',
    components: [
      { id: 'culminancia-intro',          title: 'O que é Culminância' },
      { id: 'culminancia-como',           title: 'Como Realizar' },
      { id: 'culminancia-exemplos',       title: 'Exemplos Práticos' },
      { id: 'culminancia-possibilidades', title: 'Possibilidades' },
    ]
  },
  'Registros': {
    path: '/registros',
    components: [
      { id: 'registros-avaliacao', title: 'Registros de Avaliação' },
      { id: 'depois-culminancia',  title: 'Após a Culminância' },
    ]
  },
  'Encerramento': {
    path: '/encerramento',
    components: [
      { id: 'encerramento-intro',    title: 'Finalizando o Módulo' },
      { id: 'encerramento-aprendi',  title: 'O que Aprendi' },
      { id: 'encerramento-quiz',     title: 'Quiz Final' },
      { id: 'encerramento-obrigado', title: 'Parabéns!' },
    ]
  },
};

export default function Sidebar({ forceOpen, onToggle }) {
  const [isOpen, setIsOpen] = useState(false);
  const { isViewed } = useSidebar();
  const router   = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (forceOpen !== undefined) setIsOpen(forceOpen);
  }, [forceOpen]);

  const toggleSidebar = () => {
    const next = !isOpen;
    setIsOpen(next);
    if (onToggle) onToggle(next);
  };

  const scrollToComponent = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavigation = (path, componentId = null) => {
    if (componentId) {
      if (window.location.pathname === path) {
        scrollToComponent(componentId);
      } else {
        router.push(`${path}#${componentId}`);
      }
    } else {
      router.push(path);
    }
    if (forceOpen === undefined) setIsOpen(false);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[55] transition-opacity duration-300"
          onClick={() => { if (forceOpen === undefined) setIsOpen(false); }}
        />
      )}

      {/* Sidebar panel */}
      <div
        className={`fixed left-0 top-0 h-full z-[60] transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="w-72 h-full bg-white dark:bg-[#0f172a] shadow-2xl flex flex-col">

          {/* Header */}
          <div className="px-5 py-5 border-b border-slate-200 dark:border-white/10 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold tracking-widest uppercase text-slate-700 dark:text-slate-300">
              Conteúdo do Curso
            </span>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5
            [&::-webkit-scrollbar]:w-1
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-slate-200
            dark:[&::-webkit-scrollbar-thumb]:bg-white/10
            [&::-webkit-scrollbar-thumb]:rounded-full">

            {Object.entries(navigation).map(([pageName, pageData]) => {
              const isCurrentPage = pathname === pageData.path;
              return (
                <div key={pageName}>
                  {/* Section header */}
                  <button
                    onClick={() => handleNavigation(pageData.path)}
                    className={`w-full text-left flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                      isCurrentPage
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span className={`h-px w-4 rounded-full flex-shrink-0 transition-colors duration-200 ${
                      isCurrentPage ? 'bg-blue-500 dark:bg-blue-400' : 'bg-slate-300 dark:bg-white/20'
                    }`} />
                    {pageName}
                  </button>

                  {/* Sub-items */}
                  <div className="mt-1 ml-3 pl-3 border-l border-slate-200 dark:border-white/10 space-y-0.5">
                    {pageData.components.map((component) => {
                      const viewed = isViewed(component.id);
                      return (
                        <button
                          key={component.id}
                          onClick={() => handleNavigation(pageData.path, component.id)}
                          className="w-full text-left flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-150"
                        >
                          {/* Viewed indicator */}
                          {viewed ? (
                            <span className="flex-shrink-0 w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                              <svg className="w-2.5 h-2.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                          ) : (
                            <span className="flex-shrink-0 w-4 h-4 rounded-full border border-slate-300 dark:border-white/10" />
                          )}
                          {component.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="px-5 py-4 border-t border-slate-200 dark:border-white/10">
            <p className="text-xs text-slate-500 dark:text-slate-400 tracking-wide">BEĨ Educação © 2026</p>
          </div>

        </div>
      </div>

      {/* Toggle tab */}
      <button
        onClick={toggleSidebar}
        aria-label={isOpen ? 'Fechar menu de conteúdo' : 'Abrir menu de conteúdo'}
        className={`fixed top-1/2 -translate-y-1/2 z-[60] transition-all duration-300 ease-in-out
          ${isOpen ? 'left-72' : 'left-0'}
          bg-white dark:bg-[#0f172a] hover:bg-slate-50 dark:hover:bg-[#1e293b] text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white
          border border-slate-200 dark:border-white/10 shadow-xl
          px-2 py-4 rounded-r-xl
        `}
      >
        <svg
          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </>
  );
}
