# Flashcards

Interview practice flashcards with simple spaced repetition. A plain static site: no build step and no dependencies.

## Open it

- **On your computer:** double-click `index.html`.
- **Online:** the GitHub Pages URL for this repo.

Progress is saved in your browser's `localStorage`, so each browser and device keeps its own progress. Clearing site data resets it.

## How reviewing works

1. A question is shown. Type your answer in the box (optional), then press **Show answer** or **⌘/Ctrl + Enter**. **Space** also shows it when you're not typing.
2. What you wrote is shown above the real answer, so you can compare them.
3. Press **Again** (key **1**) or **Got it** (key **2**).

Each card sits in a box (Leitner system):

| Box | After "Got it", next due in |
|---|---|
| 0 (new) | due now |
| 1 | 1 day |
| 2 | 3 days |
| 3 | 7 days |
| 4 | 14 days |
| 5 | 30 days (stays here) |

**Again** sends the card back to box 0 and to the end of today's queue. If the card has an explanation or a link, it stays on screen first with the explanation opened, so you can refresh before pressing **Next card** (or Space / Enter).

After you reveal any answer, **Explain in more detail** opens a longer explanation, and **Read more** links to an article.

The **Decks** tab shows each deck's progress (cards learned out of total, and how many are waiting). Tap a deck to review only that deck, or **Review all** for everything. The **Browse** tab lists every card with its answer, for quick rereading.

## Add cards

Append new cards to the **end** of the array in `cards.js`:

```js
{
  id: "lc20-valid-parentheses",   // unique, never change it later
  deck: "Problems",               // an existing deck name, or a new one
  added: "2026-12-30",            // YYYY-MM-DD
  q: "The question",
  qcode: "optional code that is part of the question, shown on the front",
  a: "The answer.\nNewlines are fine.",
  code: "optional code, shown in a monospace block on the back",
  more: "optional longer explanation, behind 'Explain in more detail'",
  link: { url: "https://…", label: "optional article for a refresher" }
},
```

- Progress is saved by `id`. Changing an existing card's `id` resets its progress, so don't.
- New cards appear as **new** the next time the page loads. Existing progress is kept.
- Text in `backticks` inside `q` or `a` shows as inline code.

Then commit and push. Pages updates within a minute or two.
