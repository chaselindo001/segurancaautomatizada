"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface CheckoutData {
  name: string;
  email: string;
  phone: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
}

export const emptyCheckoutData: CheckoutData = {
  name: "",
  email: "",
  phone: "",
  cep: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
};

interface CheckoutContextValue {
  data: CheckoutData;
  updateData: (patch: Partial<CheckoutData>) => void;
  resetData: () => void;
}

const CheckoutContext = createContext<CheckoutContextValue | undefined>(undefined);

const STORAGE_KEY = "seguranca-automatizada:checkout";

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CheckoutData>(emptyCheckoutData);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setData({ ...emptyCheckoutData, ...JSON.parse(raw) });
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, hydrated]);

  function updateData(patch: Partial<CheckoutData>) {
    setData((prev) => ({ ...prev, ...patch }));
  }

  function resetData() {
    setData(emptyCheckoutData);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <CheckoutContext.Provider value={{ data, updateData, resetData }}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout(): CheckoutContextValue {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error("useCheckout deve ser usado dentro de CheckoutProvider");
  return ctx;
}
