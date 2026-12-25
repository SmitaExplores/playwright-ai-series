# Playwright + AI

The code from the **Smita Explores** YouTube series: Playwright for manual testers, from your first test to AI agents.

Each folder is a small project of its own, matching one episode.

| Episode | Topic | Exercise answer |
|---|---|---|
| [1](episode-01) | Your first Playwright test | [locked-out.spec.ts](episode-01/tests/locked-out.spec.ts) |
| [2](episode-02) | Codegen vs AI: who writes the better test? | [exercise-total.spec.ts](episode-02/tests/exercise-total.spec.ts) |
| [3](episode-03) | Locators that don't break | [exercise-remove.spec.ts](episode-03/tests/exercise-remove.spec.ts) |
| [4](episode-04) | Fix flaky tests | [exercise-slower.spec.ts](episode-04/tests/exercise-slower.spec.ts) |
| [5](episode-05) | Debug any failed test | Write the bug report, and post it in the comments |
| [6](episode-06) | Page objects and fixtures | [exercise-checkout.spec.ts](episode-06/tests/exercise-checkout.spec.ts) |
| [7](episode-07) | Run your tests automatically | [playwright.yml](episode-07/.github/workflows/playwright.yml) |
| [8](episode-08) | Can AI agents test a website? | [answer-key.spec.ts](episode-08/tests/answer-key.spec.ts) |

Try the exercise before you open the answer!

## Run the code

You need [Node.js](https://nodejs.org). Download this repository (**Code > Download ZIP**), unzip it, and open a terminal in an episode's folder:

```
cd episode-01
npm install
npx playwright install chromium
npx playwright test --project=chromium
```

To see the browser, add `--headed`. To open the report, run `npx playwright show-report`.

## Some tests are meant to fail

- **Episode 4:** `flaky.spec.ts` passes on some runs and fails on others. That's the problem the episode fixes.
- **Episode 5:** `problem-user.spec.ts` fails after 30 seconds. Finding out why is the episode.
- **Episode 8:** all six tests in `answer-key.spec.ts` fail, one for each bug in the shop.

## Using the Episode 7 workflow

GitHub only runs workflows from the `.github/workflows` folder at the top of a repository. Copy `episode-07/.github` to the top level of your own project.

## Practice site

The tests use [Sauce Demo](https://www.saucedemo.com), a public practice shop. Its usernames and password are printed on its login page. Never put real passwords in your code.
