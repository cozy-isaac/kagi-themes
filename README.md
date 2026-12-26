# Kagi Themes

Popular color schemes for [Kagi](https://kagi.com) Search, in light and dark. This is an unofficial community project.

| Scheme                                                 | Light              | Dark                     |
| ------------------------------------------------------ | ------------------ | ------------------------ |
| [Catppuccin](https://github.com/catppuccin/catppuccin) | Latte              | Frappé, Macchiato, Mocha |
| [Everforest](https://github.com/sainnhe/everforest)    | Soft, Medium, Hard | Soft, Medium, Hard       |
| [Gruvbox](https://github.com/morhetz/gruvbox)          | Soft, Medium, Hard | Soft, Medium, Hard       |

The themes follow the light or dark theme you choose in Kagi's appearance settings.

## Install

Use one of these, not both.

### Kagi's Custom CSS

Nothing to install, but you paste the file in again to update it.

1. Open a file in [`css/search`](css/search) and copy all of it. Each one has a light and a dark theme.
2. Paste it into [Kagi's Custom CSS settings](https://kagi.com/settings/custom_css) and save.

If something looks broken, add `&no_css` to the address of a search to turn your custom CSS off.

### Stylus

Updates itself, and lets you pick any scheme for light and for dark.

1. Install the [Stylus](https://github.com/openstyles/stylus) browser extension.
2. [Install Kagi Search Themes](https://github.com/cozy-isaac/kagi-themes/raw/main/stylus/search.user.less).
3. Choose your schemes in the style's settings.

## Known gaps

The full-screen image viewer keeps Kagi's own dark colors. If you find something else that's unstyled or hard to read, please [open an issue](https://github.com/cozy-isaac/kagi-themes/issues).

## Add a color scheme

Each scheme is one file in [`schemes`](schemes) that gives a color to about 20 roles, such as `text`, `link` and `visited`. Copy an existing one, change the colors, then run:

```sh
npm install
npm run build
```

The files in `css` and `stylus` are generated, so edit [`sites`](sites) or `schemes` instead. `npm run check` reports mistakes and out-of-date files.

## Credits

The colors belong to their original authors. See [third-party notices](THIRD_PARTY_NOTICES.md). Everything else is [MIT licensed](LICENSE).
