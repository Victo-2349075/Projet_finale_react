import { createContext, useState } from "react";
import type { ISportProduit } from "../models/sport.model";

export type SportContextType = {
  sports: ISportProduit[];
  setSports: (sports: ISportProduit[]) => void;
  formOuvert: boolean;
  setFormOuvert: (ouvert: boolean) => void;
  sportEdit: ISportProduit | null;
  setSportEdit: (sport: ISportProduit | null) => void;
};

export const SportContext = createContext<SportContextType>({
  sports: [],
  setSports: () => {},
  formOuvert: false,
  setFormOuvert: () => {},
  sportEdit: null,
  setSportEdit: () => {},
});

export default function SportProvider({ children }: { children: React.ReactNode }) {
  const [sports, setSports] = useState<ISportProduit[]>([]);
  const [formOuvert, setFormOuvert] = useState(false);
  const [sportEdit, setSportEdit] = useState<ISportProduit | null>(null);

  return (
    <SportContext.Provider value={{ sports, setSports, formOuvert, setFormOuvert, sportEdit, setSportEdit }}>
      {children}
    </SportContext.Provider>
  );
}
