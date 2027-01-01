# RTPT Free Hub

A simple static site with a neo-brutalism UI. It lists free software, free games, free tools and free cloud gaming.

Made by **Aryan Rathod (rtpt)** — [rtpt615@gmail.com](mailto:rtpt615@gmail.com)

## Live site

Published with GitHub Pages from this repository.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Neo-brutalism design |
| `data.js` | **All menus and links. Edit this file.** |
| `app.js` | Builds the menu and cards from `data.js` |

## Add a link

Open `data.js`. Find the section. Add one line inside its `links` list:

```js
{ name: "Tool name", url: "https://example.com", note: "What it does.", tag: "Free" },
```

- `name` — title of the card
- `url` — the link
- `note` — short description
- `tag` — small badge text (optional)

## Add a new menu / section

Open `data.js`. Copy a whole section block and paste it at the end of the `sections` list. Change `id`, `name`, `emoji` and `color`.

```js
{
  id: "books",
  name: "Free Books",
  emoji: "📚",
  color: "orange",
  links: [
    { name: "Project Gutenberg", url: "https://www.gutenberg.org/", note: "Free classic ebooks.", tag: "Free" }
  ]
}
```

Colors: `yellow`, `pink`, `cyan`, `lime`, `orange`, `purple`.

The menu button and the section appear on their own. No other file needs a change.

## Publish changes

```bash
git add .
git commit -m "Update links"
git push
```

GitHub Pages updates the site in about a minute.
