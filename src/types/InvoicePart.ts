import type { Dispatch, SetStateAction } from "react";

export interface InvoicePartProps {
  id: number,
  name: string,
  value: number
}

export interface InvoicePartContextType {
  invoiceParts: InvoicePartProps[];
  setInvoiceParts: Dispatch<SetStateAction<InvoicePartProps[]>>;
}