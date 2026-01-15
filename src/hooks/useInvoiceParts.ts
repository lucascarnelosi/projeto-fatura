import { useContext } from "react";
import { InvoicePartContext } from "../context/InvoicePartContext";
import type { InvoicePartContextType } from "../types/InvoicePart";

export const useInvoiceParts = (): InvoicePartContextType => {
  const context = useContext(InvoicePartContext);
  if (!context) {
    throw new Error("useInvoidParts deve ser usado dentro de um InvoidPartProvider");
  }
  return context;
};