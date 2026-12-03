import type { ChangeEvent } from "react";
import { Search, X } from "lucide-react";

interface SearchProps {
  onSearch?: (searchText: string) => void;
  onClearSearch?: () => void;
  disabled?: boolean;
}

const TransactionSearch = ({
  onSearch,
  onClearSearch,
  disabled = false,
}: SearchProps) => {
  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearch?.(event.target.value);
  };

  return (
    <div className={`transactions-search${disabled ? " is-disabled" : ""}`}>
      <Search size={18} aria-hidden="true" />
      <input
        onChange={handleSearchChange}
        type="search"
        placeholder="Search transactions"
        aria-label="Search transactions"
        title={disabled ? "Search is not connected on this page yet" : undefined}
        disabled={disabled}
      />
      {onClearSearch && (
        <button
          className="cv-icon-button cv-focus-ring"
          type="button"
          onClick={onClearSearch}
          disabled={disabled}
          aria-label="Clear search"
        >
          <X size={17} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default TransactionSearch;
