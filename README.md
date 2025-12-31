# Cinewave

A static, GitHub Pages–friendly streaming UI powered by [Videasy](https://player.videasy.net/) embeds. The experience mirrors premium streamers with branded hero, explore grid, curated rows, a modal player overlay, and progress tracking saved to `localStorage`.

## Features
- Responsive hero with quick-play CTA
- Explore page with search, type + genre filters, and inline cards
- Overlay player that loads Videasy iframes for movies, TV, and anime (color + overlay params included)
- Continue watching row fed by player `postMessage` events
- Search popover and curated “Popular Movies” carousel-style rows
- Pure HTML/CSS/JS so it works on GitHub Pages with no build step

## Run locally
Open `index.html` in your browser. All assets are relative and self contained.

## Deploy to GitHub Pages
Commit the files to your repository and enable GitHub Pages from the root. The site references assets with relative paths, so no additional configuration is required.
