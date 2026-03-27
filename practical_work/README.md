# AI Notes App

Minimal FastAPI app with CRUD for notes and an AI summarize endpoint (uses OpenAI).

Quick start

1. Create a virtualenv and install requirements:

```bash
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
```

2. Set your OpenAI API key (optional; AI returns a placeholder message if not set):

```powershell
setx OPENAI_API_KEY "sk-..."
```

3. Run the app:

```bash
uvicorn main:app --reload
```

4. Open http://127.0.0.1:8000/ to use the simple frontend.

APIs

- `GET /api/notes` — list notes
- `POST /api/notes` — create note (JSON: title, content)
- `GET /api/notes/{id}` — get note
- `PUT /api/notes/{id}` — update note
- `DELETE /api/notes/{id}` — delete note
- `POST /api/ai/summarize` — summarize text (JSON: {"text": "..."})

Notes

- Database is `notes.db` (SQLite) in the project folder.
- To change AI provider or model, edit `ai_client.py`.
