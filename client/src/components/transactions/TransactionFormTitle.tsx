import { PlusCircle, Save } from "lucide-react";

interface TitleProps {
  mode: string;
}

const TransactionFormTitle = ({mode}: TitleProps) => {
  return (
    <h2 className="transaction-form-title">
      {mode === "edit" ? (
        <>
          <Save aria-hidden="true" /> Edit transaction
        </>
      ) : (
        <>
          <PlusCircle aria-hidden="true" /> Add transaction
        </>
      )}
    </h2>
  )
}

export default TransactionFormTitle