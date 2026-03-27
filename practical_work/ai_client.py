import os
import openai

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if OPENAI_API_KEY:
    openai.api_key = OPENAI_API_KEY


def summarize_text(text: str) -> str:
    """Call OpenAI to summarize text. Requires OPENAI_API_KEY in env."""
    if not openai.api_key:
        return "[No OPENAI_API_KEY set — cannot call AI]"

    try:
        resp = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful summarizer."},
                {"role": "user", "content": f"Summarize this text briefly:\n\n{text}"},
            ],
            max_tokens=200,
            temperature=0.3,
        )
        return resp.choices[0].message.content.strip()
    except Exception as e:
        return f"[AI call failed: {e}]"
