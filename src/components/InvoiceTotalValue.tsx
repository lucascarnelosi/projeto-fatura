import { useState } from "react"
import { numberToBrl } from "../utils/numberToBrl"
import { Check, Pencil, X } from "lucide-react"

export function InvoiceTotalValue() {
  const [isEditing, setIsEditing] = useState(false)
  const [invoiceInput, setInvoiceInput] = useState(numberToBrl(0))

  return (
    <h1 className="flex gap-3 text-3xl items-center">
      <span>Fatura:</span>
      {isEditing ? (
        <>
          <input 
            className="bg-white text-black text-right border rounded-md"
            size={5}
            type="text"
            name="invoiceInputName"
            id="invoiceInputId"
            autoFocus
            onChange={e => setInvoiceInput(numberToBrl(Number(e.target.value.replace(",", "."))))}
          />
          <Check
            onClick={() => setIsEditing(prev => !prev)}
            color="#4b4"
            className="cursor-pointer"
          />
          <X
            onClick={() => setIsEditing(prev => !prev)}
            className="cursor-pointer"
            opacity={0.5}
          />
        </>
      ) : (
        <>
          <div>{invoiceInput}</div>
          <Pencil
            onClick={() => setIsEditing(prev => !prev)}
            color="#333"
            className="cursor-pointer"
          />
        </>
      )}
    </h1>
  )
}