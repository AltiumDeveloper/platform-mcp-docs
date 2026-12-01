// The site's pages: which Markdown files are published, under which URL, in which sidebar section and order, with
// which description. docusaurus.config.js (docs plugin `include`, sidebar, front matter), scripts/search-index.mjs,
// scripts/llms.mjs and scripts/devcenter-check.mjs all read this list, so a page is added in one place.
//
// The sources stay plain GitHub-flavoured Markdown with no front matter, so they render on GitHub as they do here.
// Titles come from each file's `# H1`; everything else Docusaurus needs is here and injected at build time
// (`frontMatterFor` → markdown.parseFrontMatter in docusaurus.config.js).
//
// The routes the Developer Center pages link to by absolute URL (DEVELOPER_CENTER_INBOUND) never change;
// test/site.test.mjs pins the list of published routes, so removing any other route means removing its entry there too.
const path = require('node:path');

const REPO_ROOT = path.resolve(__dirname, '..');

// Altium Developer Center, and its two pages about this server: the overview (what it is, what it can and cannot do)
// and the Quick Start (requirements, connecting Claude, Claude Code, VS Code and other clients, signing in, choosing a
// workspace, the first prompts, updates). They are maintained on the
// portal, not in this repository; the reference links to them rather than repeating them, and a test checks that every
// Developer Center link in content/ is one of these. The portal renders the Quick Start without heading anchors, so
// link the pages, never a #fragment.
const DEVELOPER_CENTER = {
  home: 'https://developer.altium.com/',
  docs: 'https://www.altium.com/documentation/altium-developer-center',
  overview: 'https://www.altium.com/documentation/altium-developer-center/altium-365/mcp',
  quickStart: 'https://www.altium.com/documentation/altium-developer-center/quick-starts/365-mcp',
};

// The links the two Developer Center pages make into this site, as published on December 1, 2026. Those pages live on
// the portal, so a page moved or a heading renamed here would break them silently: scripts/devcenter-check.mjs checks
// that each still resolves to a built page and, for a #fragment, to a heading on it. When the portal pages change,
// update this list from them.
const DEVELOPER_CENTER_INBOUND = [
  // overview
  '/', '/how-it-works/', '/security/', '/tools/',
  // Quick Start
  '/security/#restricting-a-connection-to-one-workspace', '/troubleshooting/', '/sample-prompts/', '/changelog/',
];

// The sidebar sections, in sidebar order. The home page is a single link; the others are small-caps headings over
// their pages. `kind` is the search kind (src/search/engine.mjs KINDS). Page `file`s are repository-relative; `route`
// is the page URL below the base URL; `icon` puts a swatch before the page's sidebar label (`.bc-<icon>` in
// src/css/custom.css, the same icons as the home page cards). An entry with `href` instead of `file` is a sidebar link
// to another site, not a page.
const SECTIONS = [
  {
    id: 'home',
    label: 'Overview',
    kind: 'guide',
    pages: [
      { file: 'content/index.mdx', route: '/', label: 'Overview', description: 'Reference for the Altium 365 MCP Server: tools, sample prompts and guides.' },
    ],
  },
  {
    id: 'start',
    label: 'Get started',
    kind: 'guide',
    pages: [
      { href: DEVELOPER_CENTER.overview, label: 'About the server' },
      { href: DEVELOPER_CENTER.quickStart, label: 'Quick start' },
      { file: 'content/sample-prompts.md', route: '/sample-prompts/', label: 'Try it now', description: 'Prompts to try on a project in your workspace: overview, connectivity, changes, variants and comments.' },
    ],
  },
  {
    id: 'guides',
    label: 'Guides',
    kind: 'guide',
    pages: [
      { file: 'content/working-with-the-llm.md', route: '/working-with-the-llm/', label: 'Working with the LLM', description: 'Good prompts, naming the project, steering tool use and approving tool calls.' },
      { file: 'content/how-it-works.md', route: '/how-it-works/', label: 'How it works', description: 'What the server reads, workspaces, revisions and variants, limits, and what it does not do.' },
      { file: 'content/security.md', route: '/security/', label: 'Is it safe?', description: 'Sign-in, permissions, the write surface, the sandboxed query tool, and what leaves your workspace.' },
    ],
  },
  {
    id: 'tools',
    label: 'Tool reference',
    kind: 'tool',
    pages: [
      { file: 'content/tools/index.md', route: '/tools/', label: 'All tools', description: 'Tool naming, the arguments every tool shares, and the tool groups.' },
      // One page per bounded context, the area in the tool names; the labels and order of the home page cards.
      { file: 'content/tools/platform.md', route: '/tools/platform/', label: 'Platform', icon: 'workspace', description: 'The Altium 365 workspaces you can reach, and targeting one of them.' },
      { file: 'content/tools/design.md', route: '/tools/design/', label: 'Design', icon: 'design', description: 'Projects, their details, revisions and variants, and their history.' },
      { file: 'content/tools/schematic.md', route: '/tools/schematic/', label: 'Schematic', icon: 'schematic', description: 'Schematic data and the query tool, sheet images and highlighting, and comparing revisions and variants.' },
      { file: 'content/tools/collaboration.md', route: '/tools/collaboration/', label: 'Collaboration', icon: 'comments', description: 'Altium 365 comment threads and replies on schematic components and nets.' },
    ],
  },
  {
    id: 'help',
    label: 'Help',
    kind: 'help',
    pages: [
      { file: 'content/troubleshooting.md', route: '/troubleshooting/', label: 'Troubleshooting', description: 'Symptoms and fixes for connecting, signing in, workspaces, licensing and answers.' },
      { file: 'content/glossary.md', route: '/glossary/', label: 'Glossary', description: 'LLM, MCP, clients and servers, tools, workspaces, revisions, variants and comment threads.' },
      { file: 'content/changelog.md', route: '/changelog/', label: 'Changelog', description: 'What changed in each release of the server, newest first.' },
    ],
  },
];

// Docusaurus' doc id: the repository-relative path without its extension.
const docId = (file) => file.replace(/\.mdx?$/, '');

// Every published page, in site order, with the absolute path of its source. Sidebar links (`href`) are not pages.
function allPages() {
  return SECTIONS.flatMap((section) => section.pages.filter((page) => page.file).map((page) => ({
    ...page,
    section: section.id,
    kind: section.kind,
    id: docId(page.file),
    source: path.join(REPO_ROOT, page.file),
  })));
}

// Front matter injected into a source file at build time, or undefined for a file that is not a listed page.
function frontMatterFor(filePath) {
  const page = allPages().find((p) => p.source === path.resolve(filePath));
  if (!page) return undefined;
  return { slug: page.route, sidebar_label: page.label, description: page.description };
}

module.exports = { REPO_ROOT, DEVELOPER_CENTER, DEVELOPER_CENTER_INBOUND, SECTIONS, docId, allPages, frontMatterFor };
