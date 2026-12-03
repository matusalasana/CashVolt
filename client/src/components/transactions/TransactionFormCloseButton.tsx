import { X } from "lucide-react";

interface CloseButonProps {
  onSuccess?: () => void;
}

const TransactionFormCloseButton = ({onSuccess}: CloseButonProps) => {
  return (
    <button
      type="button"
      onClick={onSuccess}
      className="cv-icon-button transaction-form-close cv-focus-ring"
      aria-label="Close transaction form"
    >
      <X size={18} aria-hidden="true" />
    </button>
  )
}

export default TransactionFormCloseButton