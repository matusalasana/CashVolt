import { Loader2 } from "lucide-react";

interface Props {
  item_name?: string;
  onDelete?: () => void;
  onCancel?: () => void;
  isDeleting?: boolean;
}

const DeleteConfirmationCard = ({
  isDeleting,
  onDelete,
  onCancel,
  item_name,
}: Props) => (
  <div className="cv-confirmation-overlay">
    <section
      className="cv-confirmation-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmation-title"
    >
      <h2 id="confirmation-title">Confirm deletion</h2>
      <p>
        Are you sure you want to remove{" "}
        <strong>{item_name || "this item"}</strong>? This action cannot be undone.
      </p>
      <div className="cv-confirmation-actions">
        <button
          className="cv-button cv-button--secondary cv-focus-ring"
          type="button"
          onClick={onCancel}
          disabled={isDeleting}
        >
          Cancel
        </button>
        <button
          className="cv-button cv-button--danger cv-focus-ring"
          type="button"
          onClick={() => {
            if (!isDeleting) onDelete?.();
          }}
          disabled={isDeleting}
        >
          {isDeleting ? <Loader2 className="cv-spin" size={17} /> : "Delete"}
        </button>
      </div>
    </section>
    <button
      className="cv-confirmation-backdrop"
      type="button"
      onClick={onCancel}
      aria-label="Close deletion confirmation"
    />
  </div>
);

export default DeleteConfirmationCard;
