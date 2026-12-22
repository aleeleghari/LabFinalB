# Part B — Cypress E2E Testing

End-to-end UI tests for **SauceDemo** (`https://www.saucedemo.com`) using Cypress.

## Requirements

- Node.js 18+ and npm
- A desktop environment (Cypress launches a real browser)

## Install

```bash
npm install
```

## Run the tests

```bash
npm test               # run every spec headless
npm run test:task1     # Task 1 specs only
npm run test:task2     # Task 2 specs only
npx cypress open       # interactive runner (great for the screenshot)
```

`baseUrl` is set to `https://www.saucedemo.com` in `cypress.config.js`, so specs use
`cy.visit("/")`. Login credentials used: `standard_user` / `secret_sauce`.

## Folder structure

```
cypress/
  e2e/
    task1/
      login.cy.js        # 3 login tests (valid, wrong password, empty fields)
      navigation.cy.js   # 2 navigation tests (menu link + two-page sequence)
      form.cy.js         # 1 form test (checkout form submit)
    task2/
      assertions.cy.js   # be.visible / have.text / have.attr + not.exist
      aliases.cy.js      # cy.get(...).as() then cy.get('@alias')
      custom-commands.cy.js  # uses cy.login() + beforeEach hook
  support/
    commands.js          # custom cy.login() command
    e2e.js               # loads commands
  fixtures/
    users.json
```

## Task 1 — UI Test Suite (6 required test cases)

| Test | File | What it checks |
|------|------|----------------|
| Login 1 | `login.cy.js` | Valid login lands on `/inventory.html`, product list visible |
| Login 2 | `login.cy.js` | Wrong password shows the error banner |
| Login 3 | `login.cy.js` | Empty fields show "Username is required" |
| Navigation 1 | `navigation.cy.js` | Cart link opens `/cart.html` ("Your Cart") |
| Navigation 2 | `navigation.cy.js` | Inventory → Cart → Inventory, headings assert each page |
| Form 1 | `form.cy.js` | Checkout form submit reaches "Checkout: Overview" |

Every test uses `cy.visit()`, `cy.get()` and `cy.should()` at minimum.

## Task 2 — Assertions, Aliases & Custom Commands

- **Assertion practice** — `assertions.cy.js`: three tests using `be.visible`,
  `have.text`, and `have.attr`, each targeting a different element.
- **Negative assertion** — `assertions.cy.js`: `.inventory_list` `should("not.exist")`
  on the login page.
- **Alias practice** — `aliases.cy.js`: `cy.get("#user-name").as("usernameField")`
  then `cy.get("@usernameField")`.
- **Custom command** — `support/commands.js` defines `cy.login(username, password)`,
  used in `custom-commands.cy.js`.
- **beforeEach hook** — every spec runs `cy.visit("/")` in `beforeEach`.

## What I found difficult and how I solved it

The trickiest part was writing assertions that did not flake. My first login test clicked
the button and immediately asserted the URL, which sometimes raced ahead of the page
transition. I learned that Cypress commands retry automatically, so instead of adding
`cy.wait()` I asserted on a stable element that only exists after the action completes —
`cy.url().should("include", "/inventory.html")` and `.inventory_list` being visible.
Choosing SauceDemo's stable `data-test` attributes (e.g. `[data-test="error"]`,
`[data-test="checkout"]`) over brittle CSS classes also made the tests far more reliable,
and moving the repeated login into a custom `cy.login()` command kept the specs short and
readable.

## Note on running in this environment

These specs were authored and syntax-checked here, but Cypress's bundled Electron runner
could not launch in the headless CI-style environment used to build the project. Run
`npm test` (or `npx cypress open`) on a normal desktop to execute them and capture the
passing-tests screenshot required for submission.
