import { formatEtbAmount } from "../../utils/format";

type BudgetSuggestion = {
  id: string | number;
  category: string;
  recommendedLimit: number;
};

type Props = {
  suggestions: BudgetSuggestion[];
  onAccept: (suggestion: BudgetSuggestion) => void;
  onAdjust: (suggestion: BudgetSuggestion) => void;
  onDismiss: (suggestion: BudgetSuggestion) => void;
};

const BudgetSuggestions = ({
  suggestions,
  onAccept,
  onAdjust,
  onDismiss,
}: Props) => {
  if (!suggestions.length) return null;

  return (
    <section className="budget-suggestions" aria-labelledby="budget-suggestions-title">
      <div className="budget-suggestions-heading">
        <div>
          <h2 id="budget-suggestions-title">Suggested by AI</h2>
          <p>Review each recommendation before adding it to your budgets.</p>
        </div>
      </div>
      <div className="budget-suggestions-grid">
        {suggestions.map((suggestion) => (
          <article className="budget-suggestion-card" key={suggestion.id}>
            <span className="budget-suggestion-label">AI suggestion</span>
            <h3>{suggestion.category}</h3>
            <p className="budget-suggestion-limit">
              <span>Recommended monthly limit</span>
              <strong>
                ETB {formatEtbAmount(suggestion.recommendedLimit)}
              </strong>
            </p>
            <div className="budget-suggestion-actions">
              <button
                type="button"
                className="cv-button cv-button--primary cv-focus-ring"
                onClick={() => onAccept(suggestion)}
              >
                Accept
              </button>
              <button
                type="button"
                className="cv-button cv-button--secondary cv-focus-ring"
                onClick={() => onAdjust(suggestion)}
              >
                Adjust
              </button>
              <button
                type="button"
                className="budget-suggestion-dismiss cv-focus-ring"
                onClick={() => onDismiss(suggestion)}
              >
                Dismiss
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BudgetSuggestions;
