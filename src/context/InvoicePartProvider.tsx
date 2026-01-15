import { InvoicePartContext } from "./InvoicePartContext";
import type { InvoicePartProps } from "../types/InvoicePart";
import { useState, type ReactNode } from "react";

export const InvoicePartProvider = ({ children }: { children: ReactNode }) => {
  const [invoiceParts, setInvoiceParts] = useState<InvoicePartProps[]>([
    {
      id: 1,
      name: "Lucas",
      value: 0,
    },
    {
      id: 2,
      name: "Alexandra",
      value: 0,
    },
    {
      id: 3,
      name: "Pedro",
      value: 0,
    },
  ]);

  return (
    <InvoicePartContext.Provider value={{ invoiceParts, setInvoiceParts }}>
      {children}
    </InvoicePartContext.Provider>
  );
};