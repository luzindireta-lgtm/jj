import { createContext, useContext, type ReactNode } from "react";
import { useRadio } from "@/hooks/use-radio";

const RadioContext = createContext<ReturnType<typeof useRadio> | null>(null);
export function RadioProvider({ children }: { children: ReactNode }) {
  const radio = useRadio();
  return <RadioContext.Provider value={radio}>{children}</RadioContext.Provider>;
}
export function useRadioPlayer() {
  const radio = useContext(RadioContext);
  if (!radio) throw new Error("RadioProvider ausente");
  return radio;
}