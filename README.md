# Kagi Themes

The color schemes you know from Vim, terminals and Linux desktops, for [Kagi](https://kagi.com) Search, Assistant, News and Translate. Each comes in light and dark. This is an unofficial community project.

| Scheme                                                    | Light              | Dark                     |
| --------------------------------------------------------- | ------------------ | ------------------------ |
| [Catppuccin](https://github.com/catppuccin/catppuccin)    | Latte              | Frappé, Macchiato, Mocha |
| [Everforest](https://github.com/sainnhe/everforest)       | Soft, Medium, Hard | Soft, Medium, Hard       |
| [Gruvbox](https://github.com/morhetz/gruvbox)             | Soft, Medium, Hard | Soft, Medium, Hard       |
| [Kanagawa](https://github.com/rebelot/kanagawa.nvim)      | Lotus              | Wave, Dragon             |
| [Nord](https://github.com/nordtheme/nord)                 | Light\*            | Dark                     |
| [Rosé Pine](https://github.com/rose-pine/rose-pine-theme) | Dawn               | Main, Moon               |
| [Tokyo Night](https://github.com/folke/tokyonight.nvim)   | Day                | Night, Storm, Moon       |

\* Nord has no official light theme. This one uses its light backgrounds, with some accent colors darkened so they stay readable.

The themes follow the light or dark theme you choose in each product's settings.

## Install

Use one of these, not both.

### Kagi's Custom CSS

Nothing to install, but you paste the file in again to update it.

Search and Assistant each have their own Custom CSS box. News and Translate don't have one, so use Stylus for those.

1. Open a file in [`css/search`](css/search) or [`css/assistant`](css/assistant) and copy all of it. Each one has a light and a dark theme.
2. Paste it into [Search's Custom CSS settings](https://kagi.com/settings/custom_css), or the Custom CSS box in Assistant's settings, and save. In Assistant, also make sure the custom CSS toggle is on.

If something looks broken, add `&no_css` to the address of a search to turn its custom CSS off.

### Stylus

Updates itself, and lets you pick any scheme for light and for dark.

1. Install the [Stylus](https://github.com/openstyles/stylus) browser extension.
2. Install [Kagi Search Themes](https://github.com/cozy-isaac/kagi-themes/raw/main/stylus/search.user.less), [Kagi Assistant Themes](https://github.com/cozy-isaac/kagi-themes/raw/main/stylus/assistant.user.less), [Kagi News Themes](https://github.com/cozy-isaac/kagi-themes/raw/main/stylus/news.user.less), [Kagi Translate Themes](https://github.com/cozy-isaac/kagi-themes/raw/main/stylus/translate.user.less), or any mix of them.
3. Choose your schemes in each style's settings.

## Something look wrong?

Kagi changes over time, and not every widget has been checked. The parts of News and Translate that need an account have had less testing. If you find something that's unstyled or hard to read, please [open an issue](https://github.com/cozy-isaac/kagi-themes/issues).

## Add a color scheme

Each scheme is one file in [`schemes`](schemes) that gives a color to about 20 roles, such as `text`, `link` and `visited`. Copy an existing one, change the colors, then run:

```sh
npm install
npm run build
```

The files in `css` and `stylus` are generated, so edit [`sites`](sites) or `schemes` instead. `npm run check` reports mistakes and out-of-date files.

## Credits

The colors belong to their original authors. See [third-party notices](THIRD_PARTY_NOTICES.md). Everything else is [MIT licensed](LICENSE).
