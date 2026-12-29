// Combines sites/ and schemes/ into:
//   css/<site>/<scheme>-<pair>.css  to paste into Kagi's Custom CSS box, where a site has one
//   stylus/<site>.user.less         to install with Stylus, with every scheme in its settings
// With --check, only reports problems and files that are out of date.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import less from "less";
import usercss from "usercss-meta";

const VERSION = "2026.12.28.1";
const REPO = "https://github.com/cozy-isaac/kagi-themes";
const DEFAULTS = { light: "everforest_light_medium", dark: "everforest_dark_medium" };
const SITES = {
  search: {
    title: "Kagi Search",
    files: ["search.css", "shared/code.css"],
    // Other Kagi products share the kagi.com address but not these styles.
    match: String.raw`https://kagi\\.com/(?!(assistant|maps|news|smallweb|translate)\\b).*`,
    // Kagi's theme classes. The "conditional" ones follow the system.
    dark: ":is(.theme_dark, .theme_moon_dark)",
    systemDark: ":is(.theme_dark_conditional, .theme_moon_dark_conditional)",
    limit: 40_000, // characters its Custom CSS box accepts
  },
  assistant: {
    title: "Kagi Assistant",
    files: ["assistant.css", "shared/code.css"],
    match: String.raw`https://(assistant\\.kagi\\.com|kagi\\.com/assistant)(/.*|\\?.*|#.*)?`,
    dark: '[data-theme="dark"]',
    limit: 20_000,
  },
  news: {
    title: "Kagi News",
    files: ["shared/tailwind.less", "news.less"],
    match: String.raw`https://(news|kite)\\.kagi\\.com(/.*|\\?.*|#.*)?`,
    dark: ".dark",
  },
  translate: {
    title: "Kagi Translate",
    files: ["shared/tailwind.less", "translate.less"],
    match: String.raw`https://translate\\.kagi\\.com(/.*|\\?.*|#.*)?`,
    dark: ".dark",
  },
};

const root = fileURLToPath(new URL("..", import.meta.url));
const check = process.argv.includes("--check");
const read = (path) => readFileSync(root + path, "utf8");
const problems = [];

const schemes = readdirSync(`${root}schemes`)
  .sort()
  .map((file) => ({ id: file.replace(".json", ""), ...JSON.parse(read(`schemes/${file}`)) }));

const roles = Object.keys(Object.values(schemes[0].variants)[0].colors);
for (const { id, variants } of schemes) {
  for (const [name, { colors }] of Object.entries(variants)) {
    const wrong = [
      ...roles.filter((role) => !/^#[0-9a-f]{6}$/.test(colors[role])),
      ...Object.keys(colors).filter((role) => !roles.includes(role)),
    ];
    if (wrong.length)
      problems.push(`schemes/${id}.json, ${name}: missing or invalid ${wrong.join(", ")}`);
  }
}

// Light is the fallback.
const blocks = ({ dark, systemDark }, lightRules, darkRules) =>
  [
    `:root {\n${lightRules}\n}`,
    `:root${dark} {\n${darkRules}\n}`,
    systemDark &&
      `@media (prefers-color-scheme: dark) {
  :root${systemDark} {
${darkRules.replace(/^/gm, "  ")}
  }
}`,
  ]
    .filter(Boolean)
    .join("\n\n");
const variables = (colors) =>
  Object.entries(colors)
    .map(([role, color]) => `  --scheme-${role}: ${color};`)
    .join("\n");

function output(path, content) {
  if (check) {
    if (!existsSync(root + path) || read(path) !== content)
      problems.push(`${path} is out of date: run npm run build`);
    return;
  }
  mkdirSync(dirname(root + path), { recursive: true });
  writeFileSync(root + path, content);
  console.log(`${path} (${content.length} characters)`);
}

for (const [site, options] of Object.entries(SITES)) {
  const { title, files, match, limit } = options;
  const mapping = files.map((file) => read(`sites/${file}`).trim()).join("\n\n");
  const used = new Set([...mapping.matchAll(/var\(--scheme-([\w-]+)/g)].map((m) => m[1]));
  for (const role of used)
    if (!roles.includes(role)) problems.push(`sites/${files.join(", ")}: unknown role ${role}`);

  // Without a limit there's no Custom CSS box to paste into.
  for (const scheme of limit ? schemes : []) {
    for (const [pair, { light, dark }] of Object.entries(scheme.pairs)) {
      const css = `/* ${scheme.name} for ${title}: ${scheme.variants[light].name} and ${scheme.variants[dark].name}
 * ${REPO}
 * Colors: ${scheme.source} (${scheme.license})
 */

${blocks(options, variables(scheme.variants[light].colors), variables(scheme.variants[dark].colors))}

${mapping}
`;
      if (css.length > limit)
        problems.push(`${site}/${scheme.id}-${pair}: over ${limit} characters`);
      const file = pair === scheme.id ? pair : `${scheme.id}-${pair}`;
      output(`css/${site}/${file}.css`, css);
    }
  }

  const variants = schemes.flatMap(({ id, name, variants }) =>
    Object.entries(variants).map(([variant, v]) => ({
      key: `${id}_${variant}`.replaceAll("-", "_"),
      // "Tokyo Night", not "Tokyo Night Night"
      label: name.endsWith(` ${v.name}`) ? name : `${name} ${v.name}`,
      ...v,
    })),
  );
  const select = (mode) =>
    variants
      .toSorted((a, b) => (b.mode === mode) - (a.mode === mode))
      .map((v) => `"${v.key}:${v.label}${v.key === DEFAULTS[mode] ? "*" : ""}"`)
      .join(", ");
  const file = `stylus/${site}.user.less`;
  const style = `/* ==UserStyle==
@name ${title} Themes
@namespace github.com/cozy-isaac/kagi-themes/${site}
@homepageURL ${REPO}
@version ${VERSION}
@updateURL ${REPO}/raw/main/${file}
@supportURL ${REPO}/issues
@description Color schemes from Vim, terminals and Linux desktops, for ${title}
@author cozy-isaac
@license MIT

@preprocessor less
@var select lightTheme "When Kagi is light" [${select("light")}]
@var select darkTheme "When Kagi is dark" [${select("dark")}]
==/UserStyle== */

/* Generated file: edit sites/ or schemes/ instead. */

@schemes: {
${variants.map((v) => `  @${v.key}: {\n${variables(v.colors).replace(/^/gm, "  ")}\n  }`).join("\n")}
}

#scheme(@name) {
  @colors: @schemes[@@name];
  @colors();
}

@-moz-document regexp("${match}") {
${blocks(options, "  #scheme(@lightTheme);", "  #scheme(@darkTheme);")}

${mapping}
}
`;
  try {
    usercss.parse(style, { mandatoryKeys: ["name", "namespace", "version"] });
    const modifyVars = { "@lightTheme": DEFAULTS.light, "@darkTheme": DEFAULTS.dark };
    const { css } = await less.render(style, { math: "parens-division", modifyVars });
    if (!css.includes("--scheme-bg: #")) problems.push(`${file}: the scheme's colors are missing`);
  } catch (error) {
    problems.push(`${file}: ${error.message}`);
  }
  output(file, style);
}

for (const problem of problems) console.error(`error: ${problem}`);
if (problems.length) process.exit(1);
if (check) console.log("Everything is valid and up to date.");
