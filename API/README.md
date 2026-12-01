# Caseira API

FastAPI backend service for Caseira.

## Run with Docker Compose (from project root)

```bash
docker compose up --build
```

This starts:
- PostgreSQL (`db`)
- FastAPI backend (`backend`) on port `8000`
- UI frontend (`frontend`) on port `80`

## API Container Details

- Working directory: `/app`
- Entrypoint: `uvicorn main:app --host 0.0.0.0 --port 8000 --reload`
- Exposed port: `8000`

## Environment

The backend reads `DATABASE_URL` from the root `.env` file when run through Docker Compose.
Set `OPENAI_API_KEY` in the backend environment (or `.env`) to enable AI draft generation.
Keep the key on the backend; never send it to the frontend. `OPENAI_MODEL` is optional
and defaults to `gpt-4.1-mini`.

Example value:

```env
DATABASE_URL=postgresql://postgres:1234@db:5432/caseira
```

## AI recipe and ingredient drafts

Authenticated clients can request structured drafts with `POST /ai/generate/recipe`
and `POST /ai/generate/ingredient`. Each accepts `{"prompt": "..."}` and returns
generated details in the standard API response envelope. Generation does not save
the result; review or edit it before submitting it to an existing create endpoint.

## Local Development (without Docker)

From this `API` folder:

```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
