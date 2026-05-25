import React, { createContext, useContext, useState } from 'react';

/**
 * AppContext — shared state across screens:
 *  generatedBrief   → content from Segundo Cerebro when user clicks "Generar brief para Higgsfield"
 *  exportedToAds    → boolean, true when "Exportar a Meta Ads" is clicked in Contenido IA
 *  currentScreen    → active screen string
 *  setCurrentScreen → setter (same as onNav)
 *
 * Valid screen ids: 'onboarding' | 'home' | 'cerebro' | 'contenido' |
 *                  'sops' | 'romi' | 'campanas' | 'inbox' | 'make' | 'crm'
 */

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [generatedBrief, setGeneratedBrief] = useState(null);
  const [exportedToAds, setExportedToAds]   = useState(false);
  const [currentScreen, setCurrentScreen]   = useState('home');

  return (
    <AppContext.Provider value={{
      generatedBrief,    setGeneratedBrief,
      exportedToAds,     setExportedToAds,
      currentScreen,     setCurrentScreen,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
