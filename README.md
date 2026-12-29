# carrri2022 Portfolio

A responsive, lightweight portfolio for [carrri2022.github.io](https://carrri2022.github.io).

The page presents public GitHub projects with featured-project cards, repository search, language filtering, and light/dark themes.

## Features

- Automatically loads public repositories from the GitHub REST API
- Highlights `meowgua` and `minimalboot` when they are available
- Falls back to the three most recently pushed repositories
- Excludes forked repositories and the portfolio repository itself
- Supports repository search and language filtering
- Includes a saved light/dark theme preference
- Uses no backend or API access token

## Local preview

No build step or package installation is required. Serve the project directory with any static web server, for example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

- `index.html` - page structure and portfolio content
- `styles.css` - layout, responsive styles, and theme variables
- `js/main.js` - GitHub repository loading, filters, project cards, and theme switching

## Customization

Edit the page copy in `index.html`. Change the light and dark theme values in `styles.css` near the `:root` declarations.

The portfolio account and featured repositories are configured near the top of `js/main.js`:

```js
const USER = "carrri2022";
const FEATURED = ["meowgua", "minimalboot"];
```

## GitHub API behavior

The site requests up to 500 public repositories. Forked repositories and the `carrri2022.github.io` repository are omitted. Unauthenticated GitHub API rate limits can temporarily prevent project data from loading; in that case, the page displays a retry message.

Never put a GitHub access token in this frontend code.

## Publish with GitHub Pages

1. Commit the site files to the `main` branch.
2. In the repository on GitHub, open **Settings > Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Visit [carrri2022.github.io](https://carrri2022.github.io) after deployment completes.
