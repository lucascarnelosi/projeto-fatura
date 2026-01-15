import { createContext } from "react";
import type { InvoicePartContextType } from "../types/InvoicePart";

export const InvoicePartContext = createContext<InvoicePartContextType | undefined>(undefined);