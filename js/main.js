    (() => {
      "use strict";

      // Define configuration values for the GitHub portfolio.
      const USER = "carrri2022";
      const FEATURED = ["meowgua", "fridgeful", "minimalboot"];
      const ICONS = ["✦", "♡", "◈", "◇", "✳", "☼"];
      const $ = id => document.getElementById(id);

      // Store all fetched repositories.
      let repos = [];

      // Get theme controls and the user's saved theme.
      const theme = $("theme");
      const savedTheme = localStorage.getItem("portfolio-theme");

      // Apply and update the selected color theme.
      function setTheme(mode) {
        document.documentElement.dataset.theme = mode;
        theme.textContent = mode === "dark" ? "☀" : "☾";
        theme.setAttribute("aria-label", `Switch to ${mode === "dark" ? "light" : "dark"} mode`);
      }

      // Initialize the theme from local storage, defaulting to light mode.
      setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");

      // Toggle between light and dark themes and save the selection.
      theme.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        localStorage.setItem("portfolio-theme", nextTheme);
      });

      // Display the current year in the footer.
      $("year").textContent = new Date().getFullYear();

      // Create an element with an optional CSS class and text.
      function el(tag, className, text) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;
        return element;
      }

      // Convert a GitHub repository object into a project card.
      function card(repo) {
        const article = el("article", "card");
        const top = el("div", "card-top");

        // Select an icon based on the repository name.
        const icon = el("span", "icon", ICONS[repo.name.length % ICONS.length]);
        icon.setAttribute("aria-hidden", "true");

        // Create the repository link.
        const link = el("a", "cardlink", "View code ↗");
        link.href = repo.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        top.append(icon, link);

        // Add the repository name and description.
        article.append(
          top,
          el("h3", "", repo.name),
          el("p", "", repo.description || "An open-source project. Explore the repository to learn more.")
        );

        // Add the repository language and topics as badges.
        const badges = el("div", "badges");
        if (repo.language) badges.append(el("span", "badge", repo.language));

        (repo.topics || []).slice(0, 2).forEach(topic => {
          badges.append(el("span", "badge", topic));
        });

        article.append(badges);
        return article;
      }

      // Replace a grid's contents with the provided repository cards.
      function draw(container, items) {
        container.replaceChildren(...items.map(card));
      }

      // Apply search and language filters to the repository list.
      function render() {
        const query = $("search").value.trim().toLowerCase();
        const language = $("language").value;

        const filtered = repos.filter(repo => {
          const matchesLanguage = !language || repo.language === language;
          const searchableText = [repo.name, repo.description || "", ...(repo.topics || [])]
            .join(" ")
            .toLowerCase();
          return matchesLanguage && (!query || searchableText.includes(query));
        });

        // Update the project grid and status message.
        draw($("repo-grid"), filtered);
        $("status").textContent = filtered.length
          ? `${filtered.length} project${filtered.length === 1 ? "" : "s"} shown`
          : "No projects match your filters.";
      }

      // Fetch repositories and populate the page.
      async function load() {
        try {
          const all = [];

          // Request up to five pages of public repositories.
          for (let page = 1; page <= 5; page++) {
            const response = await fetch(
              `https://api.github.com/users/${USER}/repos?per_page=100&page=${page}&sort=updated`,
              { headers: { Accept: "application/vnd.github+json" } }
            );

            // Stop and report an API error if the request fails.
            if (!response.ok) {
              throw Error(`GitHub API returned ${response.status}`);
            }

            const batch = await response.json();

            // Verify that the response is an array.
            if (!Array.isArray(batch)) {
              throw Error("Unexpected GitHub response");
            }

            all.push(...batch);

            // Stop when the final, partial page is reached.
            if (batch.length < 100) break;
          }

          // Remove forks and the portfolio repository, then sort by recent updates.
          repos = all
            .filter(repo => !repo.fork && repo.name.toLowerCase() !== `${USER}.github.io`)
            .sort((a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at));

          // Render configured featured projects or the newest three as a fallback.
          const featured = FEATURED
            .map(name => repos.find(repo => repo.name.toLowerCase() === name))
            .filter(Boolean);

          draw($("featured-grid"), featured.length ? featured : repos.slice(0, 3));

          // Show an empty-state message when no public projects exist.
          if (!repos.length) {
            $("featured-grid").replaceChildren(
              el("p", "status", "Featured projects will appear here as public repositories become available.")
            );
          }

          // Populate the language filter with all available languages.
          const languages = [...new Set(repos.map(repo => repo.language).filter(Boolean))].sort();
          for (const language of languages) {
            const option = el("option", "", language);
            option.value = language;
            $("language").append(option);
          }

          // Apply the initial repository filters.
          render();
        } catch (error) {
          // Display API error messages and log details for debugging.
          $("status").textContent = "Could not load GitHub projects right now. Please refresh or visit my GitHub profile.";
          $("featured-grid").replaceChildren(
            el("p", "status", "Projects are temporarily unavailable.")
          );
          console.error(error);
        }
      }

      // Re-render projects whenever the search or language filter changes.
      $("search").addEventListener("input", render);
      $("language").addEventListener("change", render);

      // Load repositories when the script starts.
      load();
    })();