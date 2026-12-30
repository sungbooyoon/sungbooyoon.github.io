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
| Menu, button, and label text in both languages      | `src/i18n/ui.ts`                         |
| Page layout and components                          | `src/components/astryx/`, `src/layouts/` |

### Korean version

The same pages are published in Korean under `/ko`. Photos, dates, tags, and links come from the English files, and text without a translation stays in English, so a new project or paper appears on both sides right away.

| What                                 | Where                                                          |
| :----------------------------------- | :------------------------------------------------------------- |
| Name, home page text, menus          | `src/data/site-config.ko.ts`                                   |
| News                                 | `textKo` in `src/data/news.ts`                                 |
| About, Publications, and Contact     | `src/content/ko/pages/` (same file names as the English pages) |
| Project posts                        | `src/content/ko/projects/` (same file names)                   |
| Papers published with a Korean title | `src/data/publications.ko.ts`                                  |

Keep the headings of the Korean About page in the same number and order as the English ones, because both share the same section links. Links to pages of this site start with `/ko/` in the Korean files. Official names (papers, projects, awards) are in Korean only where an official Korean name exists.

Korean letters are set in [Pretendard](https://github.com/orioncactus/pretendard), the font of the Korean infographics, next to Figtree. `uv run scripts/korean-font.py` cuts it down to the characters the site uses. Letters that are new to the site come from a second, larger file until the script runs again, so nothing breaks without it.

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
