# QA Bootcamp Week 2 

This repository contains my Week 2 QA bootcamp exercises and practice work. During the week, I practised:

- TypeScript
- Playwright (UI testing)
- Postman (API testing)
- The Toolshop REST API
- Cucumber (BDD testing)


## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone https://github.com/Kisormoi/qa-bootcamp-week2-Dorothy.git
cd qa-bootcamp-week2-Dorothy
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `.env` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). Only change them if your trainer gives you different URLs.

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder         | What it is for |
|----------------|----------------|
| `tests/`       |Your Playwright tests. It is empty for now; you will add tests during the week. |
| `scripts/`     | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |
|`features/ `    |Cucumber feature files and step definitions for BDD scenarios.|
|`src/ts-basics/`|TypeScript practice exercises.|

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the Playwright tests in `tests/`.
- `npm run test:cucumber: Runs the Cucumber scenarios.`

## TypeScript Practice

The `src/ts-basics/` folder contains exercises covering:
- Basic TypeScript programs
- Functions
- Objects
- Optional chaining
- Tuples
- Type aliases
- Union types

The `src/profile-validator.ts` file defines a UserProfile type and a function that checks notification settings using optional chaining and nullish coalescing.

## Exercise: Save Message Drill

## Objective

- To test the Save button and verify that the correct success message is displayed after clicking it.

## Test coverage

- Open the local HTML page.
- Locate and click the Save button.
- Read the status message.
- Verify that the expected message is displayed.
- Identify potential causes of flaky tests.

## Key learnings

- Understanding fixed waits and their limitations.

## Running test

npx playwright test tests/drill

## Cucumber Practice

- Completed the optional Cucumber scenario to add Pliers to the shopping cart on the Practice Software Testing Toolshop application.

- Used Gherkin steps, Playwright browser automation, and API response assertions to verify that the product was successfully added.
