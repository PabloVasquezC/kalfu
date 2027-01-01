'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { terapias } from '@/lib/negocio';

export type Modo = 'mi' | 'regalo' | 'empresa';

type Agenda = {
  modo: Modo;
  setModo: (m: Modo) => void;
  terapia: string;
  setTerapia: (id: string) => void;
};

const Contexto = createContext<Agenda | null>(null);

export function AgendaProvider({ children }: { children: ReactNode }) {
  const [modo, setModo] = useState<Modo>('mi');
  const [terapia, setTerapia] = useState(terapias[0].id);
  return <Contexto.Provider value={{ modo, setModo, terapia, setTerapia }}>{children}</Contexto.Provider>;
}

export function useAgenda() {
  const agenda = useContext(Contexto);
  if (!agenda) throw new Error('useAgenda necesita un AgendaProvider');
  return agenda;
}

/** Enlace a la sección de agenda que deja elegido el modo y, si corresponde, la terapia. */
export function IrAAgenda({
  modo,
  terapia,
  className,
  children,
}: {
  modo: Modo;
  terapia?: string;
  className?: string;
  children: ReactNode;
}) {
  const { setModo, setTerapia } = useAgenda();
  return (
    <a
      href="#agenda"
      className={className}
      onClick={() => {
        setModo(modo);
        if (terapia) setTerapia(terapia);
      }}
    >
      {children}
    </a>
  );
}
