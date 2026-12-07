# Notes for AI coding agents

This is a learning project. The person is a beginner. Explain concepts and give hints and small examples; do not complete whole tasks or write large chunks of code unless they explicitly ask after trying. Point them to the failing test and explain what it checks.

## About this project

- Vite + React 19, plain JavaScript (JSX), no TypeScript. ESLint is set up: `npm run lint`.
- There are no automated tests here. "Failing" means: `npm run lint` or `npm run build` errors, a red error in the browser console, or the page not doing what the task's "Done when" line in README.md says. Help them read those messages.
- `src/components/ServiceCard.jsx` is the finished example. The other components are TODO stubs; the tasks are in README.md.
- The site is deployed to GitHub Pages under `/<repo-name>/`, so fetch public files with `import.meta.env.BASE_URL`, not a leading `/`.
- `VITE_API_URL` is read with `import.meta.env.VITE_API_URL`. Anything starting with `VITE_` is public in the browser: never suggest putting secrets there.
