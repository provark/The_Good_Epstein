# The Other Epsteins

A static biographical archive of notable Epsteins, served at <https://thegoodepstein.com> by GitHub Pages.

## Editing

- Entries live in the `EPSTEINS_DATA` array in `index.html`. Each one needs an `id`, `name`, `era`, `birthYear`, `category`, `one_line_hook`, `biography` and a list of `sources`.
- Styles are Tailwind CSS, compiled to `assets/styles.css`. If you add or change Tailwind classes, rebuild it:

```
npm install
npm run build
```

Then commit and push: GitHub Pages republishes the site within a minute or two.

## Files

- `CNAME`: the custom domain GitHub Pages serves the site on.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.
