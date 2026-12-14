# Day 11 — Extend the suite with AI

## Coverage gap

The cart API test checked adding a product with quantity 1. I added a separate test for saving a requested quantity of 2.

## AI assistance and review

I asked Codex to draft a Playwright API test for the quantity-2 scenario. I reviewed the draft to check that it uses a product returned by the API, creates its own cart, reads the cart back to verify the saved quantity, and deletes the cart in a `finally` block.

The test is `tests/capstone-c4-cart-api.spec.ts`, named `C4 Cart stores the requested product quantity`.

## Result

The test passed in my full `npm test` run. The full suite had 11 passing tests and one failing search test; the quantity test was not the failure.
