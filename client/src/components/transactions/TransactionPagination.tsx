import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  onClickNext: () => void;
  transactions?: unknown[];
  onClickPrevious: () => void;
  pageNumber: number;
  isLastPage: boolean;
  isFirstPage: boolean;
}

const TransactionPagination = ({
  onClickNext,
  transactions,
  onClickPrevious,
  pageNumber,
  isLastPage,
  isFirstPage,
}: Props) => {
  if (!transactions || transactions.length < 10) return null;

  return (
    <nav className="transactions-pagination" aria-label="Transaction pages">
      <button
        className="cv-icon-button cv-focus-ring"
        type="button"
        onClick={onClickPrevious}
        disabled={isFirstPage}
        aria-label="Previous page"
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      <span aria-current="page">Page {pageNumber}</span>
      <button
        className="cv-icon-button cv-focus-ring"
        type="button"
        onClick={onClickNext}
        disabled={isLastPage}
        aria-label="Next page"
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </nav>
  );
};

export default TransactionPagination;
