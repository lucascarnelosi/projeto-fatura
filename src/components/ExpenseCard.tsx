import { Minus, Plus } from "lucide-react";
import type { ExpenseCardProps } from "../types/ExpenseCard";
import { useInvoiceParts } from "../hooks/useInvoiceParts";
import { useState } from "react";

export function ExpenseCard(p: ExpenseCardProps) {
  const { setInvoiceParts } = useInvoiceParts()
  const [inputInvoicePart, setInputInvoicePart] = useState("")

  function handleInvoiceValue(operation: string) {
    switch (operation) {
      case "add":
        if (p.name === "Todos") {
          setInvoiceParts(prev =>
            prev.map(i =>
              i.name !== p.name
              ? {
                  ...i,
                  value: i.value + Number(inputInvoicePart.replace(",", "."))/3
                }
              : i
            )
          )
          setInputInvoicePart("")
        } else {
          setInvoiceParts(prev =>
            prev.map(i =>
              i.name === p.name
              ? {
                  ...i,
                  value: i.value + Number(inputInvoicePart.replace(",", "."))
                }
              : i
            )
          )
          setInputInvoicePart("")
        }
      break;
      case "subtract":
        if (p.name === "Todos") {
          setInvoiceParts(prev =>
            prev.map(i =>
              i.name !== p.name
              ? {
                  ...i,
                  value: i.value - Number(inputInvoicePart.replace(",", "."))/3
                }
              : i
            )
          )
          setInputInvoicePart("")
        } else {
          setInvoiceParts(prev =>
            prev.map(i =>
              i.name === p.name
              ? {
                  ...i,
                  value: i.value - Number(inputInvoicePart.replace(",", "."))
                }
              : i
            )
          )
          setInputInvoicePart("")
        }
      break;
    }
  }

  return (
    <div className="flex flex-col gap-2 border rounded-lg p-3">
      <h2 className="text-center text-xl">{p.name}</h2>
      <div className="flex gap-2">
        <input
          className="bg-zinc-300 text-black px-1 rounded-sm"
          type="text"
          name="inputEntityInvoiceName"
          id="inputEntityInvoiceId"
          size={7}
          maxLength={7}
          value={inputInvoicePart}
          placeholder="0,00"
          onChange={e => setInputInvoicePart(e.target.value)}
        />
        <div className="flex">
          <button onClick={() => handleInvoiceValue("add")} className="bg-zinc-600 rounded-l-full size-7 flex items-center justify-center hover:bg-zinc-700">
            <Plus size={20} />
          </button>
          <button onClick={() => handleInvoiceValue("subtract")} className="bg-zinc-600 rounded-r-full size-7 flex items-center justify-center hover:bg-zinc-700">
            <Minus size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}