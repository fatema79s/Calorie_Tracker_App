# Calorie Tracker

A small full-stack app for logging meals and tracking daily calories. It is a
two-package monorepo: a React client built with Vite, and an Express server that
keeps its records in an in-memory SQLite database.

The client lists the day's records, opens one record in a details page, and adds
or edits a record in a form. The server seeds itself with generated data on
start, so the app works straight after a clone.

---

## Features

- **Daily log:** every calorie record with its date, meal, food and calories.
- **Add and edit:** a form page to create a record or change an existing one.
- **Details:** a page for a single record with its full information.
- **Delete:** remove a record from the list.
- **Generated data:** the server fills the database on start, so the screens are
  never empty on a fresh clone.
- **Routing with nested routes** for the track section (`/track`,
  `/track/create`, `/track/:recordId`).
- **Styled components** for per-component styles, with CSS modules for the shared
  building blocks.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Client | React 18 with Vite |
| Routing | React Router 6 (`createBrowserRouter`) |
| Styling | styled-components and CSS modules |
| Dates | date-fns |
| Dialogs | react-modal |
| State | a single `AppContext` provider with custom hooks |
| Server | Express 4 |
| Database | SQLite through `sqlite3`, in memory |
| Monorepo | npm workspaces driven by Lerna and `concurrently` |

---

## Getting started

```bash
npm install
npm run install-all   # installs both packages
npm start             # runs the server and the client together
```

Separately:

```bash
npm run start:server  # Express API
npm run start:client  # Vite dev server
```

The client talks to the server over HTTP; the server listens on its own port and
creates the `calorie_records` table on start.

---

## Project structure

```
package.json           workspace root, Lerna scripts
packages/
  client/
    src/
      App.jsx          router and routes
      AppContext.jsx   shared state for the records
      pages/           LandingPage, TrackPage, DetailPage, EditPage, ErrorPage
      components/      record list and record row
      common/          buttons, inputs, side navigation, text blocks
      utils/           hooks and helpers
  server/
    server.js          Express app, SQLite setup and the record endpoints
    data-generator.js  generates the starting records
```

---

## Notes

- The database is in memory, so the data resets every time the server restarts
  and is regenerated from `data-generator.js`.
- The client and the server are separate packages; the root scripts start both.
