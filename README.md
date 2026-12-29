# sungbooyoon.github.io

The personal academic website of Sungboo Yoon: <https://sungbooyoon.github.io>

It is built with [Astro](https://astro.build/), React, and the [Astryx](https://astryx.atmeta.com/docs/getting-started) design system. It started from the [Dante](https://github.com/JustGoodUI/dante-astro-theme) theme by Just Good UI.

## Where to edit

| What                                                | Where                                    |
| :-------------------------------------------------- | :--------------------------------------- |
| Name, home page text and photos, menus, links       | `src/data/site-config.ts`                |
| News                                                | `src/data/news.ts`                       |
| Selected publications on the home page              | `src/data/selected-publications.ts`      |
| About, Publications, and Contact pages              | `src/content/pages/`                     |
| Project posts                                       | `src/content/projects/`                  |
| Photos and figures                                  | `src/assets/images/`                     |
| Project infographics and the script that draws them | `infographics/` (see its own README)     |
| Page layout and components                          | `src/components/astryx/`, `src/layouts/` |

## Commands

| Command           | Action                         |
| :---------------- | :----------------------------- |
| `npm install`     | Install the dependencies       |
| `npm run dev`     | Preview the site while editing |
| `npm run build`   | Build the site into `dist/`    |
| `npm run preview` | Preview the built site         |

Every push to `main` publishes the site through GitHub Actions.

## License

Licensed under [GPL-3.0](LICENSE), like the Dante theme.
