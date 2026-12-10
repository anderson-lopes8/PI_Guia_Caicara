import React, { createContext, useContext, useState } from 'react';
import { ChaveTraducao, IdiomaApp, TRADUCOES } from '@/src/i18n/translations';

interface LanguageContextData {
  idioma: IdiomaApp;
  alterarIdioma: (novoIdioma: IdiomaApp) => void;
  t: (chave: ChaveTraducao) => string;
}

const LanguageContext = createContext<LanguageContextData>({} as LanguageContextData);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [idioma, setIdioma] = useState<IdiomaApp>('pt');

  const alterarIdioma = (novoIdioma: IdiomaApp) => {
    setIdioma(novoIdioma);
  };

  const t = (chave: ChaveTraducao): string => {
    return TRADUCOES[idioma]?.[chave] ?? TRADUCOES.pt[chave];
  };

  return (
    <LanguageContext.Provider value={{ idioma, alterarIdioma, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}