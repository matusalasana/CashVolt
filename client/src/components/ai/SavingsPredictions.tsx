import { CalendarClock, RefreshCw, Sparkles } from "lucide-react";
import { useSavingsPredictions } from "../../hooks/useAI";
import { formatEtbAmount, formatDate } from "../../utils/format";
import { getErrorMessage } from "../../utils/getErrorMessage";

const SavingsPredictions = () => {
  const { data, error, isLoading, isFetching, refetch } = useSavingsPredictions();

  if (isLoading) {
    return (
      <p className="ai-state" role="status">
        Calculating estimates from recent savings contributions…
      </p>
    );
  }

  if (error) {
    return (
      <div className="ai-state ai-state--error" role="alert">
        <p>{getErrorMessage(error)}</p>
        <button
          className="ai-retry-button cv-focus-ring"
          disabled={isFetching}
          onClick={() => void refetch()}
          type="button"
        >
          <RefreshCw size={15} aria-hidden="true" />
          Try again
        </button>
      </div>
    );
  }

  if (!data?.length) return null;

  return (
    <section
      className="savings-predictions"
      aria-labelledby="savings-predictions-title"
    >
      <div className="savings-predictions-heading">
        <div>
          <span className="dashboard-ai-label">
            <Sparkles size={15} aria-hidden="true" />
            Savings forecast
          </span>
          <h2 id="savings-predictions-title">A possible path to your goals</h2>
          <p>
            Estimates use recorded contributions from the last 90 days. They
            are not guarantees.
          </p>
        </div>
      </div>
      <div className="savings-predictions-grid">
        {data.map((prediction) => (
          <article className="savings-prediction-card" key={prediction.goalId}>
            <h3>{prediction.title}</h3>
            <p className="savings-prediction-progress">
              <span>
                ETB {formatEtbAmount(prediction.savedAmount)} saved of ETB{" "}
                {formatEtbAmount(prediction.targetAmount)}
              </span>
              <span>
                ETB {formatEtbAmount(prediction.averageMonthlyContribution)}{" "}
                average monthly contribution
              </span>
            </p>
            {prediction.status === "complete" ? (
              <p className="savings-prediction-status">
                This goal has reached its target.
              </p>
            ) : prediction.status === "estimated" && prediction.estimatedDate ? (
              <p className="savings-prediction-status">
                <CalendarClock size={16} aria-hidden="true" />
                Estimated target date:{" "}
                {formatDate(`${prediction.estimatedDate}T00:00:00.000Z`, {
                  dateStyle: "medium",
                  timeZone: "UTC",
                })}
              </p>
            ) : (
              <p className="savings-prediction-status">
                Record contributions in at least two recent months to show an
                estimate.
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default SavingsPredictions;
