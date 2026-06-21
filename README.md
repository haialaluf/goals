# Goals

A visual board for breaking big ambitions down into manageable pieces. Organize your work as a graph of **goals → subgoals → tasks**, drag the cards around an infinite canvas, track progress, and set due dates. Everything is saved locally in your browser.

🔗 **Live app:** https://haialaluf.github.io/goals/

## Usage

1. Open the [live app](https://haialaluf.github.io/goals/).
2. Add a **goal**, then break it into **subgoals** and **tasks** from each card.
3. Drag cards to arrange the graph; connected items show their parent/child links.
4. Click a card to open the detail panel and edit its title, description, due date, and progress.
5. Use the search bar to filter cards. Your board is stored in the browser (localStorage) — no account needed.

## Develop locally

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build
```

Built with React, TypeScript, Vite, and [React Flow](https://reactflow.dev/) (`@xyflow/react`). Deployed automatically to GitHub Pages on every push to `main`.
