# carrri2022 portfolio

Minimalist portfolio for https://carrri2022.github.io

## Publish
1. Add `index.html` to the root of the `carrri2022.github.io` repository (on `main`).
2. In GitHub, open **Settings > Pages**.
3. Set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Visit https://carrri2022.github.io once published.

## How it works
The page fetches public repositories using the GitHub REST API each time a visitor loads it. It shows non-fork repositories, excluding the portfolio itself. Up to 500 repositories are fetched, and GitHub's unauthenticated API rate limits may temporarily prevent loading. No access token is required or should be put in frontend code.

Featured repositories are selected in `index.html` via `FEATURED=['meowgua','minimalboot']` (case-insensitive). If neither is public, the three most recently pushed repositories are shown.

Edit the introduction and About section directly in `index.html`. Change the CSS variables near the top to customize colors.

## Files
- `index.html` - entire site, styles and JavaScript.
