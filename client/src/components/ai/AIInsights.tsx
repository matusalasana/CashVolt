import { useState } from "react";
import { RefreshCw, Sparkles } from "lucide-react";
import { useAIInsights } from "../../hooks/useAI";
import { getErrorMessage } from "../../utils/getErrorMessage";

const AIInsights = () => {
  const { data, error, isLoading, refetch, isFetching } = useAIInsights();
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const insights =
    data?.insights.filter((insight) => !dismissedIds.includes(insight.id)) ?? [];

  return (
    <section
      className="dashboard-ai-section"
      aria-labelledby="dashboard-ai-title"
    >
      <div className="dashboard-ai-section-heading">
        <div>
          <h2 id="dashboard-ai-title">Financial insights</h2>
          <p>
            CashVolt calculates the figures first. Only aggregate amounts and
            category labels go to your configured AI provider; transaction
            notes are excluded.
          </p>
        </div>
        {!isLoading && (
          <button
            type="button"
            className="ai-retry-button cv-focus-ring"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            <RefreshCw size={15} aria-hidden="true" />
            Refresh
          </button>
        )}
      </div>

      {isLoading ? (
        <p className="ai-state" role="status">Preparing your insights…</p>
      ) : error ? (
        <div className="ai-state ai-state--error" role="alert">
          <p>{getErrorMessage(error)}</p>
          <button
            type="button"
            className="cv-button cv-button--secondary cv-focus-ring"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            Try again
          </button>
        </div>
      ) : insights.length === 0 ? (
        <p className="ai-state">
          {data?.message ?? "No new insights to show."}
        </p>
      ) : (
        <div className="dashboard-insights-grid" aria-live="polite">
          {insights.map((insight) => (
            <article className="dashboard-insight-card" key={insight.id}>
              <div className="dashboard-insight-copy">
                <span className="dashboard-ai-label">
                  <Sparkles size={15} aria-hidden="true" />
                  AI insight
                </span>
                <h3>{insight.title}</h3>
                <p>{insight.message}</p>
              </div>
              <button
                className="dashboard-dismiss cv-focus-ring"
                type="button"
                onClick={() =>
                  setDismissedIds((ids) => [...ids, insight.id])
                }
                aria-label={`Dismiss ${insight.title}`}
              >
                Dismiss
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default AIInsights;
