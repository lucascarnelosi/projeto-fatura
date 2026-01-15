import { ExpenseCard } from "./components/ExpenseCard";
import { InvoiceTotalValue } from "./components/InvoiceTotalValue";
import { useInvoiceParts } from "./hooks/useInvoiceParts";
import { InvoicePartsResultCard } from "./components/InvoicePartsResultCard";
import { numberToBrl } from "./utils/numberToBrl";

export default function App() {
  const { invoiceParts } = useInvoiceParts()

  const invoiceValues = invoiceParts.map(invoicePart => invoicePart.value)
  const invoiceValuesSum = invoiceValues.reduce((total, valor) => total + valor, 0)

  return (
    <div className="bg-black h-screen w-screen p-10 flex flex-col gap-10 text-white">
      <InvoiceTotalValue />

      <div className="flex gap-5">
        <ExpenseCard name="Lucas" />
        <ExpenseCard name="Alexandra" />
        <ExpenseCard name="Pedro" />
        <ExpenseCard name="Todos" />
      </div>

      <div className="flex flex-col gap-2 w-1/5 border p-4 rounded-lg">
        {invoiceParts.map(invoicePart =>
          <InvoicePartsResultCard
            key={invoicePart.id}
            id={invoicePart.id}
            name={invoicePart.name}
            value={invoicePart.value}
          />
        )}
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>{numberToBrl(invoiceValuesSum)}</span>
        </div>
      </div>
    </div>
  )
}