# Launchpad React starter: salon booking page

Build a booking page for **Mama Njeri's Salon**, a made-up salon in Nairobi. Customers can see the services and prices, search them, and book a visit.

You will practise the core of React: **components, props, state, forms and loading data**. The project uses [Vite](https://vite.dev) and plain JavaScript (no TypeScript).

## What you need

- [Node.js](https://nodejs.org) **20.19 or newer** (22 or 24 is best). Check with `node -v`.
- Git and a GitHub account.
- A code editor, such as VS Code.

## How to start

1. On GitHub, click **Use this template** → **Create a new repository**. Make it **public** (free GitHub Pages needs a public repo).
2. Clone your copy:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
3. Install:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open the address it prints (usually http://localhost:5173). Keep it open: the page updates every time you save.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site on your laptop while you work. |
| `npm run lint` | Checks your code for common mistakes. Run it before you push. |
| `npm run build` | Makes the final site in `dist/`. GitHub does this for you when you deploy. |
| `npm run preview` | Shows the built site, to check it before you deploy. |

## What is in the project

```
public/services.json         the 6 salon services (id, name, priceKsh, minutes)
src/App.jsx                  the page: header, sections, footer
src/components/ServiceCard.jsx   FINISHED example component. Read it first.
src/components/*.jsx         the other components, with TODO comments
src/data/services.js         a copy of the services, used until task 5
src/utils/format.js          formatKsh(3500) -> "KSh 3,500"
.github/workflows/deploy.yml puts your site on GitHub Pages
```

## Tasks

Read `src/components/ServiceCard.jsx` first. Then open each file named below and follow its `TODO` comment. After every task, run `npm run lint`, then commit and push.

1. **Show the services list.** In `ServiceList.jsx`, take a `services` prop and use `map()` to show one `ServiceCard` per service, with `key={service.id}`. Use it in `App.jsx`, then delete the single example card.
   Done when all 6 services show, and the browser console (F12) has no "unique key" warning.
2. **Search box.** In `App.jsx`, add `const [search, setSearch] = useState('')`. Finish `SearchBox.jsx` and filter the services by name before passing them to `ServiceList`.
   Done when typing "braids" or "BRAIDS" shows only Box braids, and clearing the box shows all 6 again. Bonus: show "No services match" when nothing matches.
3. **Booking form.** Finish `BookingForm.jsx` as a controlled form with name, phone, service (a drop-down) and date. Check the fields when it is submitted.
   Done when an empty name, a phone like `12345`, or a missing service or date shows a clear message, and a good booking clears the form. Kenyan phones look like `07XXXXXXXX` or `2547XXXXXXXX`.
4. **Booking list.** Keep `bookings` in state in `App.jsx`. Pass a function to the form that adds a booking, and show them with `BookingList.jsx`.
   Done when each booking you submit appears in the list, and an empty list says "No bookings yet."
5. **Load the services with fetch.** Stop importing `src/data/services.js`. Use `useEffect` and `fetch` to load `services.json`. Use `` `${import.meta.env.BASE_URL}services.json` `` as the address, so it also works on GitHub Pages. Show "Loading services..." while waiting, and a friendly error if it fails.
   Done when the services still show, you see "Loading..." for a moment (in DevTools → Network, set throttling to "Slow 4G"), and renaming `public/services.json` shows your error message instead of a blank page. Rename it back.
6. **Use a real API (later).** When you have an API (for example the Launchpad API starter on `http://localhost:3000`), copy `.env.example` to `.env.local`. `App.jsx` already reads `import.meta.env.VITE_API_URL`. Load the bookings from `` `${API_URL}/api/bookings` `` and send new ones with a `POST` to the same address. Restart `npm run dev` after changing `.env.local`.
   Done when bookings you add still show after you reload the page, and the app still works (with local state only) when `VITE_API_URL` is not set.

**Important:** anything in a `VITE_` variable ends up in the browser, where anyone can read it. Put addresses there, never passwords or secret keys.

## Put it online with GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds your site and publishes it every time you push to `main`.

1. In your repo on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push a commit (or go to the **Actions** tab, pick "Deploy to GitHub Pages" and click **Run workflow**).
4. Wait for the green tick in the **Actions** tab. Your site is at `https://<your-username>.github.io/<your-repo-name>/`.

The workflow sets the right base path from your repo name, so you do not need to change any settings if you rename the repo.

For task 6 online: your API must be online too (see the API starter's README). Then in **Settings → Secrets and variables → Actions → Variables**, add a variable `VITE_API_URL` with your API address and run the workflow again.

## Using AI on this project

- **Ask the AI to explain and give hints, not to do the whole task.** Good: "Why does React need a key on list items?" Bad: "Write my BookingForm."
- **Understand every line** you keep. If you can't explain it, ask, or rewrite it yourself.
- **Never paste secrets** (passwords, API keys, tokens, `.env` files) into an AI chat.
- Free tools are fine, for example [OpenCode](https://opencode.ai) or [GitHub Copilot Free](https://github.com/features/copilot).

This project has an `AGENTS.md` file. Many AI coding tools read it and will give you hints instead of full answers.

## Show it off

Edit the README of **your copy** and add:

1. A screenshot of your booking page (on a phone size if you can: in DevTools, click the phone icon).
2. Your live link: `https://<your-username>.github.io/<your-repo-name>/`.
3. Three lines on what you learned.

## License

MIT. See [LICENSE](LICENSE).
