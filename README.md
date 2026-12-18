# Power Button website

Company website for Power Button (Pvt) Ltd, a Zimbabwean telecommunications and networking company and home of KANDYconnect.

Live site: https://powerbuttonzw.netlify.app

## What's here

A plain static site with no build step:

- `index.html` — the whole page (styles and a small scroll script inline)
- `img/` — photos and logo
- `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png` — browser icons
- `og-image.jpg` — preview picture for links shared on WhatsApp and Facebook

## Deploys

The site is hosted on Netlify (project `powerbuttonzw`). When this repository is linked to that project, every push to `main` goes live automatically. No build command; the publish directory is the repository root.

## Photo credits

`img/s-tower.jpg`, `img/s-fibre.jpg`, `img/s-riggers.jpg`, `img/s-datacentre.jpg` and `img/s-dishes.jpg` are free stock photos from Pexels (Pexels licence: free for commercial use, no attribution required; photo IDs 31046971, 4486718, 19728112, 325229 and 18875847). All other photos are Power Button's own.

## Website chat assistant

- `chat-widget.js`: the chat bubble and window on the page.
- `netlify/functions/chat.mjs`: answers questions at `/api/chat` using Google Gemini, from the facts in `netlify/knowledge.mjs` only. If the AI isn't set up or is busy, it answers from the ready-made questions in the same file.
- `netlify/functions/notify.mjs`: sends you a WhatsApp alert at `/api/notify` when a client asks for a call back (optional).
- `netlify/knowledge.mjs`: everything the bot may say. Edit FACTS and FAQ to add details; move items out of UNKNOWN once you have the answer.

Environment variables (Netlify > Project configuration > Environment variables, never in this repository):

| Name | Needed | What it is |
|---|---|---|
| `GEMINI_API_KEY` | For AI answers | Key from Google AI Studio (aistudio.google.com, Get API key) |
| `GEMINI_MODEL` | No | Overrides the model. By default it tries `gemini-3.1-flash-lite`, then newer Flash models |
| `CALLMEBOT_APIKEY` | For call-back alerts | Key CallMeBot sends you on WhatsApp |
| `NOTIFY_PHONE` | For call-back alerts | Your WhatsApp number, e.g. `263784202778` |

After adding or changing an environment variable, the site has to be deployed again before the chat function sees it (push a commit, or redeploy in Netlify).
