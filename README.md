# AI Customer Support - Portfolio Project

This is one of my portfolio projects, go check out the others!

🔗 **View Portfolio:** https://zeanovaa.github.io/portfolio/

An email assistant for ZeaNova, a fictional home and outdoor store. It reads the support inbox, answers the questions its knowledge base covers, and passes the rest to a colleague.

**[Open the live demo](https://ai-customer-support-portfolio.vercel.app)**. No login needed. The customers and emails are invented, and the answers were written by the AI.

I built the first version by following the [Customer support automation](https://learn.datalumina.com/docs/customer-support-automation) guide from Datalumina, and then [extended it](#what-i-added-to-the-guide).

![Overview page with ticket counts, tickets per day and topics](docs/images/overview.png)

## What it does

- **Answers email in Gmail**, in the customer's language, using only facts from the knowledge base.
- **Knows when to stop.** Refunds, cancellations, angry customers, safety problems and questions about one specific order go to a colleague, with a short note to the customer.
- **Shows its work.** Every ticket lists the reason for the decision and the articles the AI read.
- **Can be edited without code.** Save an article in the dashboard and the search index is updated with it.

![A ticket with the customer's question, the articles the AI read and its answer](docs/images/ticket.png)

## What I added to the guide

The guide covers the Gmail bot, the AI steps with their escalation rules, the database, a first set of test emails, a small dashboard and the Docker setup. My version adds:

1. **A larger knowledge base with RAG.** From 20 to 134 articles, with a new product line. The agent now searches with LangChain and pgvector instead of reading whole sections.
2. **An evaluation before and after RAG.** From 24 to 89 test emails, three runs per method, and [a comparison](#does-rag-help) of accuracy, tokens and speed.
3. **A redesigned dashboard.** An overview, ticket search and filters, the sources behind each answer, the eval results, and a layout that works on a phone.
4. **A public, view-only version.** Visitors see demo data, and editing needs a login.

## How it works

```mermaid
flowchart TD
    A[New email in Gmail] --> B{Bulk mail or<br/>auto-reply?}
    B -- yes --> C[Skip]
    B -- no --> D[Classifier<br/>topic and escalation check]
    D -- needs a person --> H[Short note to the customer,<br/>ticket goes to a colleague]
    D -- can be answered --> E[Agent searches<br/>the knowledge base]
    E --> F{Python checks:<br/>enough facts? no promises?<br/>next step for a problem?}
    F -- no --> H
    F -- yes --> G[Reply to the customer]
```

The models propose and plain Python decides. For example, the agent reports that a board still leaks after the valve check and arrived 12 days ago, and [`app/ai/rules.py`](app/ai/rules.py) decides that this means a new board. A colleague always arranges the shipment.

**Search.** Articles are split and embedded with LangChain, and stored in Postgres with pgvector. Each search combines vector similarity with keyword matches, with most of the weight on the vectors. The agent then gets the full articles, not only the matching pieces.

## Does RAG help?

I compared two ways to give the agent its knowledge: whole sections of the knowledge base, or only the articles a search finds. Both answered the same 89 test emails three times, with 136 articles.

| | Whole sections | RAG search |
| --- | --- | --- |
| Passed every check | 90.6% | 89.9% |
| Right choice between reply and escalate | 95.1% | 96.2% |
| Reply has the right facts | 94.3% | 94.7% |
| Read the right article | 99.4% | 97.6% |
| Agent tokens per email (median) | 7,053 | **4,448** |
| Seconds per email (median) | **6.9** | 11.2 |

RAG was about as accurate with 37% fewer tokens, but it was slower. It did better on emails with questions about two topics, and worse on some single questions, partly because the search missed an article. Whole sections grow with the knowledge base, so I kept RAG as the default. `RETRIEVAL_MODE=sections` switches back.

After these runs I removed two articles that went against the escalation rules, corrected the expected answer of three test emails, and rescored the stored replies. The models did not run again. See the [full comparison](evals/results/comparison.md).

## Built with

| Part | Tools |
| --- | --- |
| AI | Pydantic AI, LangChain, DeepSeek and BGE-M3 through OpenRouter |
| Backend | Python 3.13, FastAPI, Gmail API |
| Database | Supabase Postgres with pgvector |
| Dashboard | React, TypeScript, Tailwind CSS, shadcn/ui |
| Evals | Pydantic Evals |
| Hosting | Vercel for the dashboard, Docker for the email bot |

## Privacy and access

- Visitors only get invented tickets. The server returns real ones after a login, and rejects every change without it.
- The public site has no Gmail access. The email bot runs separately.
- The login uses a signed, HTTP-only cookie and limits the number of attempts.

## Run it yourself

You need Python 3.13, [uv](https://docs.astral.sh/uv/), Node.js 22, the [Supabase CLI](https://supabase.com/docs/guides/local-development), a Supabase project and an [OpenRouter](https://openrouter.ai) key. The bot also needs a Google OAuth client with the Gmail API turned on.

1. Install the packages, and copy `.env.example` to `.env`:

   ```bash
   uv sync
   npm --prefix dashboard ci
   ```

2. Fill in `.env`. For the Google values, save the OAuth client as `credentials.json` and run:

   ```bash
   uv run python scripts/get_refresh_token.py
   ```

3. Create the tables and load the knowledge base:

   ```bash
   supabase link
   supabase db push --remote
   uv run python -m scripts.seed_knowledge_base
   ```

4. Build the dashboard and start the server, then open http://127.0.0.1:8000:

   ```bash
   npm --prefix dashboard run build
   uv run uvicorn app.main:app --port 8000
   ```

5. Start the bot. **It sends real replies** from the connected Gmail account, so use a test account:

   ```bash
   uv run python -m app.poller
   ```

`docker compose up` starts the server and the bot together, with the dashboard on port 8080.

### Run the evals

```bash
uv run python -m evals.run_evals --label rag-1 --emails all --mode rag
uv run python -m evals.compare sections rag
```

Each run calls the models for 89 emails and costs credits.

## Project structure

```
app/             Email bot, AI steps, search and API
dashboard/       React dashboard
evals/           Test emails, eval runners and results
knowledge_base/  Articles, one file per section
scripts/         Load the knowledge base, build the demo data, set up Gmail
supabase/        Database migrations
```
## 📬 Contact
Feel free to reach out for collaboration or opportunities!
*   **Email**: [zeanovahumaira@gmail.com](mailto:zeanovahumaira@gmail.com)
*   **LinkedIn**: [humairazeanova](https://www.linkedin.com/in/humairazeanova)
*   **GitHub**: [zeanovaa](https://github.com/zeanovaa)
*   **Instagram**: [@zeanovaa](https://www.instagram.com/zeanovaa)
---
&copy; 2027 Humaira Zeanova. All rights reserved.
