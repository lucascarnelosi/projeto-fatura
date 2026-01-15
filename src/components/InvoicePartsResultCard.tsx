import { RotateCcw } from "lucide-react";
import type { InvoicePartProps } from "../types/InvoicePart";
import { numberToBrl } from "../utils/numberToBrl";
import { useInvoiceParts } from "../hooks/useInvoiceParts";

export function InvoicePartsResultCard(p: InvoicePartProps) {
  const { setInvoiceParts } = useInvoiceParts()

  function resetInvoiceValue() {
    setInvoiceParts(prev =>
      prev.map(i =>
        i.name === p.name
        ? {
            ...i,
            value: 0
          }
        : i
      )
    )
  }

  return (
    <div className="flex justify-between">
      <span>{p.name}</span>
      <div className="flex items-center gap-2">
        <span>{numberToBrl(p.value)}</span>
        <button onClick={resetInvoiceValue}>
          <RotateCcw opacity={0.5} size={15} cursor="pointer" />
        </button>
      </div>
    </div>
  )
}