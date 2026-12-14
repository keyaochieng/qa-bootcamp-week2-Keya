# Day 11 — AI review of my search test

## Playwright review checklist

- **Use user-facing locators:** Prefer role, label, or other stable user-facing locators so the test follows what a shopper sees and uses.
- **Use retrying assertions:** Use web-first assertions such as `toBeVisible()` and `toHaveCount()` so the test waits for a condition instead of checking too early.
- **Keep tests independent:** Each test should create or arrange the state it needs so another test's order or data cannot affect it.
- **Reuse existing page objects and helpers:** Check that the test follows the suite's structure and does not repeat actions or call methods that are not defined.
- **Check meaningful behaviour:** Confirm the assertions prove the stated shopper outcome, including that the result list is not empty when a match is expected.

## Test selected

`tests/toolshop.spec.ts` — searches for `pliers` and checks that the results contain only product names matching the term.

## My review before asking AI

The test checks the search result names, and it guards against an empty result list. It uses `expect.poll` around `allTextContents()`, which is retrying, so it is not using a fixed wait. The test directly locates the search controls even though my suite already has a `SearchPage` object. I could make it easier to maintain by reusing that page object and using the standard retrying locator assertions used elsewhere in my capstone.

## Review request

I gave the AI assistant the search test, the existing `SearchPage` API, and my checklist. I asked it to identify concrete issues and to point out any criticism that did not apply to the test.

## AI review and comparison

- **AI point I accepted:** The test should reuse `SearchPage.open()` and `SearchPage.searchFor()` rather than duplicating those interactions. This keeps the test aligned with the suite's existing page object.
- **AI point I rejected:** An empty result list does not pass the original test: its `names.length > 0` condition explicitly rejects an empty list. I checked the predicate before deciding not to add a second empty-list guard.
- **Change made:** I rewrote the test to call the existing page object, assert that a matching result becomes visible, and assert that the count of unrelated product names becomes zero. Both are retrying locator assertions and there is no fixed wait.

## Line-by-line review of the revised test

- `new SearchPage(page)` creates the existing page object so the test does not repeat its locators and page actions.
- `open()` and `searchFor("pliers")` open the Toolshop page and submit the search term.
- `matchingProducts` selects product headings containing `pliers`; `unrelatedProducts` selects headings that do not contain it.
- `toBeVisible()` checks that at least one matching product appears, so an empty result list cannot pass.
- `toHaveCount(0)` checks that no unrelated product headings remain after the search.
- The test uses role-based locators through `SearchPage` and has no fixed sleep.

## Verification status

I reran the revised search test three times with one worker. The results were **passed, failed, passed**. On the failed run, the assertion found five unrelated product headings; the captured page said “45 products found for 'pliers'” and showed names including “Bolt Cutters” and “Hammer.” I classify this as an **intermittent product defect** against the name-search scenario: the user-facing results sometimes include products whose names do not match the search. The semantic heading locator and retrying assertion are working as intended. Three attempts show that the behavior is intermittent, but they do not establish how often it occurs or whether the API or UI layer causes it.
