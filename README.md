# 🐾 Pawfect Start

A cheerful, fully static website all about puppies — breed guides, a first-week
care plan, an interactive "find your match" quiz, and a gallery of illustrated
good dogs. All content is original and fictional, and all artwork is inline SVG,
so the site has **zero external dependencies** and works offline.

## Pages

| Page | What's there |
| --- | --- |
| `index.html` | Hero, value props, featured breeds, newsletter sign-up |
| `pages/breeds.html` | 12 illustrated breed profiles with energy/grooming/size |
| `pages/care.html` | First-7-days timeline, feeding, training, health, FAQ |
| `pages/quiz.html` | 5-question interactive quiz that suggests a match |
| `pages/gallery.html` | A wall of named cartoon puppies |

## Run it

It's plain HTML/CSS/JS — just open `index.html` in a browser. Or serve locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
.
├── index.html
├── css/style.css      # all styling
├── js/main.js         # nav, FAQ accordion, quiz, newsletter
└── pages/             # breeds, care, quiz, gallery
```

## Note

The health and care tips are friendly general information for a fictional site —
always consult a real veterinarian for medical advice about your own dog.
