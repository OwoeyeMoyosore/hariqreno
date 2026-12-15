# HariqReno website

Vite + React + TypeScript + React Router, plain CSS. Design source: the HariqReno Claude Design canvas (option C).

## Run

```
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and production build into dist/
npm run lint
```

## Where to edit

- `src/data/services.ts`: the eight services, their one-liners, headlines, "What the job can include" tiles, "Helpful to send" tips and the emergency safety steps. The tile and tip text was written by the designer and needs the owner's confirmation.
- `src/data/site.ts`: brand, tagline, photo credit, paint colors and the wall path used by the color preview.
- `src/styles/global.css`: colors and sizes are CSS variables at the top.
- Photos: `public/images/` (Unsplash, credited in the footer).

## Placeholders to fill before launch

Copy `.env.example` to `.env` and set:

| Variable               | Used for                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------ |
| `VITE_PHONE`           | Every Call link (shows `[YOUR PHONE]` until set)                                     |
| `VITE_WHATSAPP_NUMBER` | `https://wa.me/<number>` links, digits only with country code                        |
| `VITE_CHAT_LINK`       | A WhatsApp chat link or chatbot URL. When set, it replaces the wa.me link everywhere |
| `VITE_SERVICE_AREA`    | Footer "Serving ..." (shows `[YOUR SERVICE AREA]` until set)                         |

The same defaults live in `src/data/site.ts`.

## Adding a chatbot later

Every WhatsApp or chat link is built in one place: `src/components/ChatLink.tsx` (using `chatHref` in `src/lib.ts`). Set `VITE_CHAT_LINK`, or replace `ChatLink` with a button that opens your chatbot widget. The form's "Continue on WhatsApp" button also uses it, passing the filled-in message as `text`.

## Notes

- The form sends nothing to a server. It builds a message and opens the chat link; the visitor presses send there.
- "Quote this color" on Home opens `/quote` with Painting selected and "Wall color: <name>" in the details. On the Painting page it fills the form below.
