# First Fun UI Cypress test

Open this folder in a terminal with Node.js 22.12 or newer.

```sh
npm install
npm test
```

Use `npm run open` for the interactive Cypress runner. The test fills the [practice login form](https://funui.dev/challenges/login) and checks that the secure page opens with a success flash. These are demo credentials. No Fun UI account is required.

To use this as a GitHub starter, upload the files to the root of a new repository, including the hidden `.github` folder. The workflow runs on every push and pull request. Use GitHub’s **Template repository** setting if you want others to create repositories from yours.

Set `FUNUI_BASE_URL` to run against a local Fun UI build (for example, `FUNUI_BASE_URL=http://localhost:5173 npm test`).

## Practice catalog & companion sites

- [All 39 UI challenges](https://funui.dev/challenges) — forms, waits, mouse & keyboard, frames/Shadow DOM, data & files, and live `/api` network/auth
- [6 Spec-driven bug hunts](https://funui.dev/bug-hunts) — practice boundary testing and defect reporting against written specs
- Interactive labs — [Locator Playground](https://funui.dev/locator-playground), [Code Converter](https://funui.dev/code-converter), [Chaos Lab](https://funui.dev/chaos-lab), [AI Agent Arena](https://funui.dev/agent-arena), [E-Commerce Sandbox](https://funui.dev/sandbox/shop), and [Kanban Sandbox](https://funui.dev/sandbox/kanban)
- [Getting started guide](https://funui.dev/guide) & [Framework comparison](https://funui.dev/compare)
- Companion playgrounds: [funapi.dev](https://funapi.dev) (mock REST APIs) and [fundata.dev](https://fundata.dev) (synthetic test data)
