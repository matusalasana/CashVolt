import { useState } from "react";
import { formatEtbAmount } from "../../utils/format";
import type { BudgetRecommendation } from "../../types/ai";

type Props = {
  suggestions: BudgetRecommendation[];
  onAccept: (suggestion: BudgetRecommendation, amount: number) => void;
  isSaving?: boolean;
};

const BudgetSuggestions = ({
  suggestions,
  onAccept,
  isSaving = false,
}: Props) => {
  const [dismissedIds, setDismissedIds] = useState<number[]>([]);
  const [adjustingId, setAdjustingId] = useState<number | null>(null);
  const [adjustedLimit, setAdjustedLimit] = useState("");
  const visibleSuggestions = suggestions.filter(
    (suggestion) => !dismissedIds.includes(suggestion.categoryId),
  );

  if (!visibleSuggestions.length) return null;

  return (
    <section className="budget-suggestions" aria-labelledby="budget-suggestions-title">
      <div className="budget-suggestions-heading">
        <div>
          <h2 id="budget-suggestions-title">Suggested by AI</h2>
          <p>
            CashVolt calculates limits from three complete months. Category
            totals and labels go to your configured AI provider for ranking.
            Review each limit before saving.
          </p>
        </div>
      </div>
      <div className="budget-suggestions-grid">
        {visibleSuggestions.map((suggestion) => (
          <article
            className="budget-suggestion-card"
            key={suggestion.categoryId}
          >
            <span className="budget-suggestion-label">AI suggestion</span>
            <h3>{suggestion.category}</h3>
            <p className="budget-suggestion-limit">
              <span>
                {suggestion.existingBudgetId
                  ? "Suggested monthly limit"
                  : "Suggested monthly budget"}
              </span>
              <strong>
                ETB {formatEtbAmount(suggestion.recommendedLimit)}
              </strong>
            </p>
            <p className="budget-suggestion-explanation">
              {suggestion.explanation}
            </p>
            {adjustingId === suggestion.categoryId && (
              <label className="budget-suggestion-adjust">
                <span>Adjusted monthly limit</span>
                <input
                  className="transaction-form-field cv-focus-ring"
                  min="0.01"
                  onChange={(event) => setAdjustedLimit(event.target.value)}
                  step="0.01"
                  type="number"
                  value={adjustedLimit}
                />
              </label>
            )}
            <div className="budget-suggestion-actions">
              <button
                type="button"
                className="cv-button cv-button--primary cv-focus-ring"
                disabled={isSaving}
                onClick={() =>
                  onAccept(suggestion, suggestion.recommendedLimit)
                }
              >
                Accept
              </button>
              <button
                type="button"
                className="cv-button cv-button--secondary cv-focus-ring"
                disabled={isSaving}
                onClick={() => {
                  if (adjustingId === suggestion.categoryId) {
                    setAdjustingId(null);
                    return;
                  }
                  setAdjustingId(suggestion.categoryId);
                  setAdjustedLimit(String(suggestion.recommendedLimit));
                }}
              >
                {adjustingId === suggestion.categoryId
                  ? "Cancel adjustment"
                  : "Adjust"}
              </button>
              {adjustingId === suggestion.categoryId && (
                <button
                  type="button"
                  className="cv-button cv-button--primary cv-focus-ring"
                  disabled={
                    isSaving ||
                    !Number.isFinite(Number(adjustedLimit)) ||
                    Number(adjustedLimit) <= 0
                  }
                  onClick={() => {
                    onAccept(suggestion, Number(adjustedLimit));
                    setAdjustingId(null);
                  }}
                >
                  Save adjusted limit
                </button>
              )}
              <button
                type="button"
                className="budget-suggestion-dismiss cv-focus-ring"
                disabled={isSaving}
                onClick={() =>
                  setDismissedIds((ids) => [...ids, suggestion.categoryId])
                }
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
