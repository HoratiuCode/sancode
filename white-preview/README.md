# SanCode / White site + local Brain preview

This standalone preview does not replace the existing SanCode skill or
project-local .sancode/brain.md. The new Brain is a separate, local multi-project
workspace. No data is sent until the user expressly requests model review.

Run Python 3.10+ and open http://127.0.0.1:4180.

    python3 brain_server.py

Open Brain, enter a project slug and click Open project. Save a deliberate
note, export its JSON, and import into a different project to reuse it.
There is no automatic access to other project notes. Use “Use as draft note”
to copy a reviewed answer into the note field, then review and save explicitly.

Configure SANCODE_API_KEY and SANCODE_MODEL via environment variables for an
OpenAI Responses API model you have access to. The key stays server-side.
Task review sends the task and at most eight notes from the selected project
to your model provider, and requests store=false. Do not send secrets.
Without a key, local memory and import/export still work.
The prototype serves only loopback; do not expose this backend to a network.

Local API: GET /api/memory?project=slug, POST /api/memory with project and
notes (array), POST /api/review with project, task and consent=true.
The last route does not auto-save results or execute commands.

Tests:

    python3 -m unittest -v
