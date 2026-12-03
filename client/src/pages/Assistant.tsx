import { useState } from "react";
import type { FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUp, Sparkles } from "lucide-react";
import { useAskFinancialAssistant } from "../hooks/useAI";
import { getErrorMessage } from "../utils/getErrorMessage";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const suggestedQuestions = [
  "How much did I spend this month?",
  "Which category uses most of my money?",
  "How much did I save this month?",
  "Compare this month with last month.",
];

const Assistant = () => {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [lastQuestion, setLastQuestion] = useState("");
  const { mutate, isPending, error, reset } = useAskFinancialAssistant();

  const requestAnswer = (submittedQuestion: string) => {
    mutate(submittedQuestion, {
      onSuccess: (result) => {
        setMessages((currentMessages) => [
          ...currentMessages,
          {
            id: Date.now() + 1,
            role: "assistant",
            content: result.answer,
          },
        ]);
      },
    });
  };

  const submitQuestion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submittedQuestion = question.trim();
    if (!submittedQuestion || isPending) return;

    reset();
    setQuestion("");
    setLastQuestion(submittedQuestion);
    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: submittedQuestion,
    };
    setMessages((currentMessages) => [...currentMessages, userMessage]);
    requestAnswer(submittedQuestion);
  };

  return (
    <div className="ai-assistant-page">
      <Helmet>
        <title>AI assistant | CashVolt</title>
      </Helmet>

      <header className="ai-assistant-header">
        <span className="dashboard-ai-label">
          <Sparkles size={15} aria-hidden="true" />
          CashVolt assistant
        </span>
        <h1>Ask about your money</h1>
        <p>
          Ask in plain language. Answers use your recorded transactions,
          budgets, and savings.
        </p>
      </header>

      <section className="ai-chat-panel" aria-label="Financial assistant">
        <div className="ai-privacy-note">
          Your question is sent to the configured AI provider for intent
          classification. CashVolt calculates the answer from your own records;
          your conversation is not saved on the server. Avoid including private
          details.
        </div>

        <div className="ai-chat-messages" role="log" aria-live="polite">
          {messages.length > 0 && (
            <button
              className="ai-chat-clear cv-focus-ring"
              onClick={() => {
                setMessages([]);
                setQuestion("");
                setLastQuestion("");
                reset();
              }}
              type="button"
            >
              Clear conversation
            </button>
          )}
          {messages.length === 0 ? (
            <div className="ai-chat-welcome">
              <span className="ai-chat-welcome-icon">
                <Sparkles size={19} aria-hidden="true" />
              </span>
              <h2>What would you like to understand?</h2>
              <p>
                I can answer questions about spending, categories, savings, and
                budgets using your recorded financial activity.
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <article
                className={`ai-chat-message ai-chat-message--${message.role}`}
                key={message.id}
                aria-label={message.role === "user" ? "You" : "CashVolt"}
              >
                {message.content}
              </article>
            ))
          )}
          {isPending && (
            <p className="ai-chat-loading" role="status">
              Checking your records…
            </p>
          )}
          {error && (
            <div className="ai-state ai-state--error" role="alert">
              <span>{getErrorMessage(error)}</span>
              <button
                className="cv-button cv-button--secondary cv-focus-ring"
                disabled={isPending}
                onClick={() => {
                  reset();
                  requestAnswer(lastQuestion);
                }}
                type="button"
              >
                Retry
              </button>
            </div>
          )}
        </div>

        {messages.length === 0 && (
          <div className="ai-suggested-questions" aria-label="Suggested questions">
            {suggestedQuestions.map((suggestedQuestion) => (
              <button
                className="cv-button cv-button--secondary cv-focus-ring"
                key={suggestedQuestion}
                onClick={() => setQuestion(suggestedQuestion)}
                type="button"
              >
                {suggestedQuestion}
              </button>
            ))}
          </div>
        )}

        <form className="ai-chat-form" onSubmit={submitQuestion}>
          <label className="sr-only" htmlFor="ai-question">
            Ask CashVolt a question
          </label>
          <textarea
            id="ai-question"
            className="transaction-form-field cv-focus-ring"
            maxLength={500}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask a question about spending, budgets, or savings"
            rows={2}
            value={question}
          />
          <button
            className="cv-button cv-button--primary cv-focus-ring"
            disabled={!question.trim() || isPending}
            type="submit"
            aria-label="Send question"
          >
            <ArrowUp size={18} aria-hidden="true" />
            <span>Ask</span>
          </button>
          <p>Financial figures come from recorded activity and ETB amounts.</p>
        </form>
      </section>
    </div>
  );
};

export default Assistant;
