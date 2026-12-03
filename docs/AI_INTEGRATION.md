# CashVolt AI integration

This guide describes the AI functionality implemented in CashVolt. The
backend remains the authority for account data, authorization, and every
financial calculation. The language model can classify or prioritize supplied
information; it cannot query the database, run SQL, or save financial changes.

## A. Overview

CashVolt's AI module adds:

- Dashboard insights selected from deterministic observations calculated from
  the signed-in user's records.
- A question-and-answer assistant for a fixed set of spending, category,
  savings, budget, comparison, and affordability questions.
- Budget recommendations based on the previous three complete months of
  spending.
- Savings-goal estimates based on recorded contributions from the last 90
  days.
- Optional income and expense category suggestions in the transaction form.

Insights, budget ranking, question classification, and transaction
categorization use the configured language model. Financial totals, category
spending, budget limits, and savings estimates are calculated by CashVolt.
Savings estimates do not call the external AI provider.

AI suggestions are advisory. A category suggestion must be applied by the user
before saving a transaction, and a budget recommendation must be accepted or
adjusted. No AI endpoint writes to the database.

## B. Architecture

### High-level architecture

```mermaid
flowchart LR
  Browser["React application"]
  API["Express API<br/>cookie authentication"]
  AIModule["AI module<br/>validation and orchestration"]
  Context["Financial context service"]
  DB[("Neon PostgreSQL")]
  Provider["AI provider adapter"]

  Browser -->|"credentials include /api/ai"| API
  API --> AIModule
  AIModule --> Context
  Context -->|"user-scoped, parameterized queries"| DB
  AIModule --> Provider
  Provider --> Google["Gemini API or OpenAI API"]
  Google --> Provider
  Provider --> AIModule
  AIModule --> API
  API --> Browser
```

### Assistant request lifecycle

The question is classified by the provider without sending the user's
financial context. CashVolt then loads the authenticated user's records and
builds the answer from deterministic calculations.

```mermaid
sequenceDiagram
  participant UI as Assistant page
  participant API as Express AI route
  participant Auth as protect middleware
  participant Model as Configured AI provider
  participant Context as Financial context service
  participant DB as PostgreSQL

  UI->>API: POST /api/ai/chat { question }
  API->>Auth: Verify HttpOnly cookie
  Auth-->>API: req.user.userId
  API->>API: Validate question with Zod
  par Classify question only
    API->>Model: Question and supported intent list
    Model-->>API: Structured intent JSON
  and Load financial context
    API->>Context: Authenticated user ID
    Context->>DB: User-scoped totals, categories, budgets, goals
    DB-->>Context: Aggregated records
    Context-->>API: Deterministic context
  end
  API->>API: Map intent to a server-calculated answer
  API-->>UI: { data: { answer, intent, period } }
```

### Insights generation

```mermaid
flowchart TD
  Start["Authenticated dashboard request"]
  Query["Load month-to-date and prior-period aggregates"]
  Facts["Build deterministic insight candidates"]
  Empty{"Any grounded candidates?"}
  Rank["Send bounded candidate IDs and facts to provider"]
  Validate["Validate selected IDs"]
  Map["Return server-authored titles and messages"]
  EmptyResult["Return an insufficient-activity message"]

  Start --> Query --> Facts --> Empty
  Empty -->|"Yes"| Rank --> Validate --> Map
  Empty -->|"No"| EmptyResult
```

## C. Folder structure

### Backend additions

```text
server/src/modules/ai/
├── ai.calculations.js
├── ai.calculations.test.js
├── ai.controller.js
├── ai.errors.js
├── ai.provider.test.js
├── ai.routes.js
├── ai.schemas.js
├── ai.service.js
├── financialContext.repository.js
├── financialContext.service.js
└── providers/
    ├── index.js
    ├── chat-completions.provider.js
    ├── gemini.provider.js
    └── openai.provider.js
```

- `ai.routes.js` authenticates, rate-limits, and validates the feature routes.
- `ai.controller.js` handles HTTP responses and maps internal failures to
  public error messages.
- `ai.service.js` coordinates context retrieval, provider calls, validation,
  and answer construction.
- `ai.schemas.js` contains strict Zod request and provider-response schemas.
- `ai.errors.js` defines configuration and provider errors.
- `financialContext.repository.js` contains parameterized, user-scoped
  PostgreSQL queries.
- `financialContext.service.js` builds period ranges and normalizes database
  records for the AI services.
- `ai.calculations.js` contains deterministic calculations and insight
  templates.
- `providers/index.js` selects the configured provider.
- `providers/chat-completions.provider.js` handles the shared request,
  timeout, and error behavior.
- `providers/gemini.provider.js` configures Google's Gemini OpenAI-compatible
  endpoint and defaults to `gemini-3.5-flash-lite`.
- `providers/openai.provider.js` configures the OpenAI endpoint.
- The two test files cover deterministic calculations and provider/error
  handling.

`server/src/app.js` mounts the module at `/api/ai`. No database tables or
migrations were added.

### Frontend additions and updates

```text
client/src/
├── api/ai.ts
├── components/ai/
│   ├── AIInsights.tsx
│   └── SavingsPredictions.tsx
├── hooks/useAI.ts
├── pages/Assistant.tsx
└── types/ai.ts
```

The Dashboard, Budgets, Savings, and transaction form consume these APIs.
`App.tsx` adds the authenticated `/assistant` route, and the sidebar exposes
the assistant link.

## D. Backend deep dive

### Routes, authentication, and validation

All five endpoints are mounted under `/api/ai`. The router applies the existing
`protect` middleware before the AI rate limiter and route handlers. The
middleware verifies the HttpOnly `token` cookie and sets `req.user.userId`.
The module never accepts a user ID from a request body or query string.

Zod schemas reject unknown body and query fields. Chat questions and
categorization descriptions are trimmed and limited to 500 characters.
Budget-recommendation requests require a month from 1 to 12 and a year from
2000 to 2100.

The AI router permits 20 requests per authenticated user per 15-minute window.
The existing application-level limiter also applies. The limiter uses
in-memory state and is not shared across multiple server instances.

### Controllers and errors

Controllers return successful data in a consistent envelope:

```json
{ "data": {} }
```

Validation errors return `400` with field-level issues. Missing or rejected
provider configuration returns `503`; provider failures return `502`, provider
timeouts return `504`, and AI rate-limit responses return `429`. Unexpected
database or internal errors return a generic `500` response. Internal error
details, prompts, financial context, provider response bodies, and keys are
not returned to clients.

### Services and data flow

`ai.service.js` owns the orchestration. It asks the provider for constrained
JSON, parses it, validates it with Zod, checks selected identifiers against
server-generated candidates, and constructs client responses from
server-calculated values.

`financialContext.service.js` derives the current month-to-date period and a
like-for-like period from the previous month. It requests aggregates and
category, budget, and savings-goal context in parallel. The repository uses
the authenticated user ID in each query and does not return raw transaction
descriptions for insights, chat, or budget recommendations.

### Repositories and user isolation

The financial-context queries:

- Filter transaction rows by `transactions.user_id`.
- Restrict categories to `categories.user_id` and the relevant category type.
- Restrict budgets to `budgets.user_id` and join categories using the same
  owner.
- Restrict savings goals to `savings.user_id` and join contributions using the
  same user ID.

SQL values are passed through Neon tagged templates; model output is never
used to construct a SQL statement. The context contains aggregates, category
labels, budget progress, and savings-goal metrics, not account names, user
profile details, or raw transaction history.

### Provider abstraction and prompts

`providers/index.js` reads `AI_PROVIDER`. `gemini` selects `GeminiProvider`
and `openai` selects `OpenAIProvider`; an unsupported value fails with a
configuration error. The default provider is Gemini.

Both adapters use the shared Chat Completions request, with provider-specific
fixed endpoints. Gemini uses Google's
`https://generativelanguage.googleapis.com/v1beta/openai` endpoint; no
endpoint environment variable is needed. Both request JSON-object output.
OpenAI requests use temperature zero and a bounded completion length; Gemini
omits those options so routed Gemini 3.x models can use their supported
defaults. The shared adapter uses `AI_REQUEST_TIMEOUT_MS` as a request
deadline. Provider output is parsed and validated before use.

The model has no database access or tools. It performs only these constrained
tasks:

- Select insight IDs from server-generated candidate facts.
- Classify an assistant question into a supported intent.
- Select budget category IDs from server-generated budget candidates.
- Select a category ID from the authenticated user's category options.

The model does not author financial figures or unrestricted financial advice.
CashVolt maps validated selections to deterministic answers and messages.

## E. Frontend deep dive

### Dashboard insights

`components/ai/AIInsights.tsx` uses the `["ai", "insights"]` query. It renders
loading, error, empty, and success states. Dismissal is local to the mounted
page and is not persisted. Financial figures and insight text come from the
backend.

### Assistant

`pages/Assistant.tsx` keeps messages in React state for the current page
session. It provides suggested questions, a loading state, a retry action, and
an error message. The browser sends only the current question; the message
history is not sent to the server or persisted. Navigate away or refresh to
clear that conversation.

### Recommendations and category suggestions

- `BudgetSuggestions.tsx` displays returned candidates. Users can accept,
  adjust, or dismiss a suggestion. Accepting creates or updates a budget
  through the existing budget mutation.
- `SavingsPredictions.tsx` presents a deterministic forecast or explains when
  recent history is insufficient.
- `TransactionForm.tsx` requests a category only after the user selects
  **Suggest category**. The user must then select **Use suggestion**; the
  transaction is not saved by this action.

The UI discloses when transaction description and category labels are sent
for categorization. Dashboard and budget sections also explain that aggregate
values and category labels are used by the configured provider.

### API functions, hooks, and cache updates

`api/ai.ts` wraps the endpoints with the existing Axios instance, including
cookie credentials. `hooks/useAI.ts` provides TanStack Query queries for
insights, budget recommendations, and savings estimates, plus mutations for
chat and categorization.

Existing transaction mutations invalidate insight, budget-recommendation, and
savings-prediction queries. Budget mutations invalidate insight and budget
recommendation queries. Savings mutations invalidate savings predictions.
Category mutations invalidate insight and budget recommendation queries.

## F. AI integration details

### Provider and model

- Provider: Google Gemini by default; OpenAI is also supported.
- Endpoint: `https://generativelanguage.googleapis.com/v1beta/openai`.
- Default model: `gemini-3.5-flash-lite`.
- Model override: `AI_MODEL`.
- Provider selector: `AI_PROVIDER=gemini` (default) or `AI_PROVIDER=openai`.
- Credentials are read only by the backend provider adapter.

### Data sent to the provider

| Feature | Provider input |
| --- | --- |
| Dashboard insights | Bounded candidate IDs, category labels, preformatted aggregate observations, and priority values. No raw transaction descriptions or profile data. |
| Assistant | The current question and the supported intent list only. Financial records are queried after classification and are not sent to the model. |
| Budget recommendations | Up to 30 candidate category IDs/labels, spending averages, existing limits, suggested limits, and history counts. |
| Transaction categorization | The user-entered description (up to 500 characters), transaction type, and up to 100 category IDs and truncated labels. The amount, account, and user ID are not sent. |
| Savings predictions | No provider request; calculations run in CashVolt. |

Questions and transaction descriptions can themselves contain personal
information. The interface advises users not to include private details in
questions and discloses the categorization request before it is sent.

### Structured responses and provider switching

Provider JSON is parsed and validated against Zod schemas. Unknown or
duplicate candidate IDs are rejected. A category ID is checked against the
current user's category list before being returned.

To add another provider, implement `generateResponse(systemPrompt,
userPrompt)` in a provider adapter and register it in
`providers/index.js`. Keep provider credentials in server environment
variables and preserve the same validated JSON contracts.

## G. Environment variables

The server reads environment variables from `server/.env`. A placeholder
configuration is maintained in `server/.env.example`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | API port; defaults to `3000`. |
| `DATABASE_URL` | Yes | PostgreSQL/Neon connection string. |
| `JWT_SECRET` | Yes | Signs and verifies authentication tokens. |
| `FRONTEND_URL` | No | Allowed deployed frontend origin. |
| `FRONTEND_LOCALHOST_URL` | No | Allowed local frontend origin; defaults to `http://localhost:5173`. |
| `NODE_ENV` | No | Controls production cookie settings. |
| `AI_PROVIDER` | No | `gemini` (default) or `openai`. |
| `AI_API_KEY` | For model-backed endpoints | API key for the selected provider, used only by the backend. |
| `AI_MODEL` | No | Model name; defaults to `gemini-3.5-flash-lite` for Gemini and `gpt-4o-mini` for OpenAI. |
| `AI_REQUEST_TIMEOUT_MS` | No | Provider timeout from 1000 to 60000 ms; defaults to `20000`. |

Example AI settings, using placeholders only:

```env
AI_PROVIDER=gemini
AI_API_KEY=replace_with_your_own_key
AI_MODEL=gemini-3.5-flash-lite
AI_REQUEST_TIMEOUT_MS=20000
```

Never add a real key to the client, source control, logs, or documentation.
Model-backed routes report a clear configuration error when the key is absent
or rejected. Savings forecasts do not require a provider key.

## H. API reference

Every endpoint requires the existing authenticated HttpOnly cookie. The
frontend Axios client sends credentials. The examples below use illustrative
values only.

### `GET /api/ai/insights`

Returns up to three server-calculated observations selected by the AI
provider. No request body or query parameters are used.

Example response:

```json
{
  "data": {
    "period": {
      "month": 12,
      "year": 2026,
      "monthLabel": "December",
      "elapsedDays": 3
    },
    "insights": [
      {
        "id": "budget_12",
        "title": "Food budget",
        "message": "Food has used 85% of its budget, with ETB 150.00 remaining."
      }
    ]
  }
}
```

If there are no grounded candidate facts, `insights` is empty and `message`
explains that there is not enough recent activity. If facts exist but the
provider selects none, the response says that no priority insights were
selected.

### `POST /api/ai/chat`

Classifies the question and returns a deterministic answer based on the
authenticated user's records.

Request:

```json
{ "question": "How much did I spend this month?" }
```

Example response:

```json
{
  "data": {
    "answer": "You have recorded ETB 2,450.00 in expenses so far in December.",
    "intent": "monthly_spending",
    "period": {
      "month": 12,
      "year": 2026,
      "monthLabel": "December",
      "elapsedDays": 3
    }
  }
}
```

Supported intents are monthly spending, top category, monthly savings, budget
status, month comparison, savings guidance, category budget allocation,
affordability against recorded budgets, and unsupported questions. An
unsupported question receives a list of supported topics.

### `GET /api/ai/recommendations/budgets?month=12&year=2026`

Returns at most three AI-prioritized recommendations. Amounts are calculated
by CashVolt from the three complete months before the requested period.

Example response:

```json
{
  "data": [
    {
      "categoryId": 12,
      "category": "Food",
      "activeMonths": 3,
      "averageMonthlySpending": 2500,
      "currentLimit": 2000,
      "existingBudgetId": 48,
      "recommendedLimit": 2750,
      "explanation": "Average spending was ETB 2,500.00 across 3 of the last 3 complete months. Compare the suggested limit with your current ETB 2,000.00 budget before accepting.",
      "month": 12,
      "year": 2026
    }
  ]
}
```

The response is an empty array when no category has enough recent activity or
no candidate differs sufficiently from its existing budget.

### `GET /api/ai/recommendations/savings`

Returns forecasts for the authenticated user's savings goals. This endpoint
does not call the language model.

Example response:

```json
{
  "data": [
    {
      "goalId": 4,
      "title": "Emergency fund",
      "targetAmount": 10000,
      "savedAmount": 4000,
      "remainingAmount": 6000,
      "averageMonthlyContribution": 1000,
      "status": "estimated",
      "estimatedMonthsRemaining": 6,
      "estimatedDate": "2027-06-03"
    }
  ]
}
```

`status` is `complete`, `estimated`, or `insufficient_history`. An estimate
requires contributions in at least two distinct months in the last 90 days.

### `POST /api/ai/categorize`

Requests an optional category suggestion for an income or expense. The
selected category must belong to the authenticated user and match the
transaction type.

Request:

```json
{
  "description": "Taxi from work",
  "type": "expense"
}
```

Example response:

```json
{
  "data": {
    "suggestion": {
      "categoryId": 7,
      "categoryName": "Transport",
      "confidence": "high"
    },
    "message": "Review this suggestion before applying it to the form."
  }
}
```

`suggestion` is `null` when the provider cannot find a match or the user has
no categories of that type. No transaction is created or modified.

### Common errors

| Status | Meaning |
| --- | --- |
| `400` | Invalid body or query, including missing or extra fields. |
| `401` | Missing or invalid authentication cookie. |
| `429` | AI request limit reached. |
| `500` | Unexpected backend or database failure; internal details are withheld. |
| `502` | Provider failure or malformed provider response. |
| `503` | Missing/rejected provider configuration or provider usage limit. |
| `504` | Provider request timed out. |

Error responses use `{ "message": "...", "code": "..." }`. Request validation
errors also include an `errors` array with field names and validation
messages.

## I. Financial calculations

All money values originate from the database and are rounded to two decimal
places before responses are formatted as `ETB 1,250.00`.

### Monthly income, expenses, and savings

- Current period: the first day of the current UTC month through the current
  UTC day, inclusive.
- Comparison period: the first day of the previous month through the same
  elapsed number of days, capped at the previous month's length.
- Transactions are grouped by their stored `type`: `income`, `expense`, or
  `savings`.
- Only rows whose `user_id` matches the authenticated user are included.

The assistant uses these figures for monthly questions and comparisons. A
comparison is withheld if there is no recorded activity in the prior period.

### Category spending and unusual changes

Only expense transactions with an expense category are included. Categories
are compared over the current and previous like-for-like periods.

An unusual-category observation is eligible when current spending is at least
twice the previous-period amount and has increased by at least ETB 500.00. This
is a simple heuristic, not a statistical anomaly model; it does not prove that
a transaction is incorrect or unusual for the user.

### Budget progress

Budget progress includes expense transactions assigned to the budget's
category during the requested month. The dashboard calculation uses
month-to-date dates. The assistant totals only categories with a budget and
states that the result applies to recorded budgets, not all available cash.

### Budget recommendations

For each expense category, CashVolt sums spending in the three complete
calendar months before the target month. The arithmetic mean includes months
with zero spending. A category must have recorded spending in at least two of
the three months.

The proposed monthly limit is the mean multiplied by 1.10 (a 10% buffer), then
rounded up to a whole ETB. A recommendation is suppressed when an existing
budget differs by less than `max(ETB 50.00, 10% of the proposed limit)`. The
AI provider ranks eligible candidates; it does not calculate the limit. The
user must accept or adjust the result before the existing budget API is
called.

### Savings predictions

For each goal:

1. `savedAmount` is the sum of its recorded `savings` transactions.
2. The 90-day contribution total is divided by three to estimate an average
   monthly contribution.
3. If at least two distinct calendar months have contributions and the
   remaining target is positive, estimated months are
   `ceil(remainingAmount / averageMonthlyContribution)`.
4. CashVolt adds that number of calendar months to the current date, clamping
   the day to the last valid day of the destination month.

Goals already at target are marked complete. Goals without the required
contribution history have no estimated date. This is a linear estimate; it
does not account for future changes, inflation, interest, or missed
contributions.

### Deterministic answers and AI-generated decisions

The provider selects from prepared insight and budget candidate IDs, or
classifies a question into an allowed intent. It does not write the displayed
financial figures or create the answer text. CashVolt maps its calculations
and validated selection to server-authored response templates.

## J. Security and privacy

- The existing JWT cookie is verified before any AI route is entered.
- User identity comes only from `req.user.userId`; client-supplied user IDs are
  rejected as unknown request fields.
- Every context query filters by that user ID and uses parameterized Neon
  template queries.
- Provider keys remain in server environment variables. They are never sent
  to the client or included in API responses.
- The model receives no SQL access, database tools, or raw transaction history.
- Insights and budget ranking use aggregate data. Chat sends the question for
  intent classification, then calculates its answer locally in CashVolt.
- Categorization is user-triggered and sends only the description, transaction
  type, and available category options. The UI discloses this behavior.
- Messages are held in browser component state only. The backend does not
  persist conversations or log questions and financial context.
- Request schemas are strict and bounded; provider calls have a timeout and
  per-user request limits.
- Provider output is parsed and schema-validated. Candidate/category IDs are
  checked against server-generated records before use.
- AI output never creates, edits, or deletes records. The user explicitly
  applies suggestions through existing mutation flows.

The user must still avoid placing sensitive personal details in free-text
questions or transaction descriptions. Information explicitly submitted to an
external provider is subject to that provider's policies.

## K. Local setup

1. Provision the CashVolt PostgreSQL schema in a Neon-compatible database.
2. Copy the placeholders in `server/.env.example` to `server/.env`.
3. Set `DATABASE_URL`, a strong `JWT_SECRET`, local frontend origins, and the
   selected provider's `AI_API_KEY` on the server. For Gemini, set
   `AI_PROVIDER=gemini`; the Google endpoint is selected automatically. Keep
   the key out of the client and source control.
4. Install and start the backend:

   ```bash
   cd server
   npm install
   npm run dev
   ```

5. In another terminal, install and start the frontend:

   ```bash
   cd client
   npm install
   npm run dev
   ```

6. Open the Vite URL, sign in, and use Dashboard, Budgets, Savings,
   Transactions, or the AI assistant in the authenticated sidebar.

Without `AI_API_KEY`, model-backed endpoints return a configuration error.
Savings forecasts remain available because their calculations are local.
The backend tests do not require a live API key.

## L. Testing and troubleshooting

### Commands

From `server/`:

```bash
npm test
```

From `client/`:

```bash
npx tsc -p tsconfig.app.json --noEmit
npm run lint
npm run build
```

The backend unit tests cover budget eligibility and limits, savings forecast
dates and insufficient history, missing/invalid provider configuration,
Gemini routing and defaults, provider failures, and malformed structured
output. They do not call a live provider or PostgreSQL database.

### Common issues

- **`AI_NOT_CONFIGURED`** — set `AI_PROVIDER=gemini` and `AI_API_KEY` in
  `server/.env`, then restart the backend.
- **Provider credentials rejected** — verify the key and account permissions
  in the server environment; never put the key in frontend variables.
- **`AI_PROVIDER_TIMEOUT`** — check server connectivity to the configured
  provider or increase
  `AI_REQUEST_TIMEOUT_MS` within its supported 1,000–60,000 ms range.
- **`AI_MODEL_NOT_FOUND`** — set `AI_MODEL` to a Gemini model enabled for your
  API key. New projects should use a current model such as
  `gemini-3.5-flash-lite`; access to Gemini 2.5 models is limited.
- **No budget suggestions** — the feature requires spending in at least two
  of the three complete months before the selected budget period. It also
  suppresses suggestions close to the existing budget.
- **No savings estimate** — record goal contributions in at least two
  distinct recent months.
- **`401`** — sign in again; the routes use the existing authentication
  cookie.
- **`429`** — wait for the 15-minute AI rate-limit window to reset.
- **`502`** — the provider failed or returned content that did not satisfy
  the required structured schema.

## M. Limitations and future improvements

- Gemini and OpenAI are supported through Google's OpenAI-compatible API and
  OpenAI Chat Completions, respectively. The provider factory is the
  extension point for alternatives.
- The assistant supports a bounded intent list and deterministic answer
  templates rather than unrestricted generative financial advice.
- Unusual spending uses a fixed two-times and ETB 500 threshold; users cannot
  configure it.
- Budget averages and savings estimates are intentionally simple and do not
  model seasonality, irregular contributions, inflation, interest, or future
  changes.
- Conversation history and dismissed insights are not persisted.
- Rate-limit state is in-process; a multi-instance deployment would need a
  shared limiter store for a global per-user quota.
- There is no provider usage dashboard, billing cap, or per-user AI preference
  yet. Configure usage limits with your selected provider as an additional
  control.
- Live provider and database integration tests require credentials and a
  provisioned schema; unit tests do not substitute for those deployment
  checks.

Future work could add configurable provider and privacy preferences, shared
rate-limit storage, usage monitoring, richer forecast models, and integration
tests against an isolated test database.
