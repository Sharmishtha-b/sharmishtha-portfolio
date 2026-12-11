# Sharmishtha Bharti, portfolio

**[sharmishtha-portfolio.vercel.app](https://sharmishtha-portfolio.vercel.app)**

React and Vite, with Three.js for the chart at the top.

```
npm install
npm run dev
```

- **Words, links and numbers:** `src/data.js`. Start there for any content change.
- **Adding a big project:** copy the example above `mainProjects` in `src/data.js` and fill it in. Its section appears right after PwC. While the list is empty, nothing shows.
- **Adding a small one:** copy a block in `side`.
- **Page and styles:** `src/App.jsx` and `src/index.css`.
- **Mood lighting:** bead colours are in `src/moods.js`, page colours are under `[data-mood]` in `src/index.css`.
- **The beads:** `src/beads.js`. Decoration only, they don't show any data.
- **Resume:** replace `public/resume.pdf`, then check the dates in `src/data.js`.

Pushing to `main` publishes the site through Vercel.
