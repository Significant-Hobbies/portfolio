// Public portfolio contract: promotion follows the verified public projection.

import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

async function readSpotlightSource() {
  return readFile(`${ROOT}/src/data/spotlight-products.ts`, 'utf8');
}

async function readHomepageSource() {
  return readFile(`${ROOT}/src/pages/index.astro`, 'utf8');
}

async function readHomeContent() {
  return JSON.parse(await readFile(`${ROOT}/src/content/home.json`, 'utf8'));
}

async function readSiteSource() {
  return readFile(`${ROOT}/src/data/site.ts`, 'utf8');
}

async function readHeadSource() {
  return readFile(`${ROOT}/src/components/astro/Head.astro`, 'utf8');
}

test('spotlight follows only shareable primary work and the directory entry', async () => {
  const source = await readSpotlightSource();
  const catalog = JSON.parse(
    await readFile(`${ROOT}/src/data/fleet-public.json`, 'utf8')
  );
  assert.equal(
    catalog.directory.every((project) => project.shareable === true),
    true
  );
  assert.equal(
    catalog.directory.some((project) =>
      ['chess', 'journal'].includes(project.id)
    ),
    false
  );
  const primary = catalog.directory
    .filter((project) => project.lifecycle === 'primary' && project.shareable)
    .map((project) => project.id)
    .sort();
  assert.ok(primary.length > 0);
  assert.deepEqual(
    catalog.products
      .filter((project) => project.spotlight)
      .map((project) => project.id)
      .sort(),
    primary
  );
  assert.equal(
    catalog.products
      .filter((project) => project.spotlight)
      .every((project) => project.lifecycle === 'primary' && project.shareable),
    true
  );
  assert.match(source, /project.spotlight \|\| project.id === 'saas-maker'/);
});

test('homepage renders the spotlight set with a distinct directory CTA for SaaS Maker', async () => {
  const home = await readHomepageSource();
  const spotlightImport = await readSpotlightSource();
  // Homepage must import and render the spotlight data — not a parallel list.
  assert.match(
    home,
    new RegExp("from '@/data/spotlight-products'"),
    'homepage must consume spotlight-products data'
  );
  assert.match(
    home,
    /spotlightProducts\.map/,
    'homepage must render the spotlight collection'
  );
  // SaaS Maker must keep its distinct directory CTA copy so it is not
  // presented as a peer product.
  assert.match(
    (await readHomeContent()).closing.primary.label,
    /open the directory/,
    'SaaS Maker must keep its distinct directory CTA copy'
  );
  assert.match(spotlightImport, /publicCatalog.products/);
});

test('homepage declares one meaningful CTA in the hero', async () => {
  const home = await readHomeContent();
  // Hero CTA: "See what I'm building" → #focus. This is the activation
  // surface on a static site (outbound click; no server-side event).
  assert.match(
    home.hero.primary.label,
    /see what I/i,
    'hero must declare the primary CTA'
  );
  assert.equal(
    home.hero.primary.href,
    '#focus',
    'hero CTA must anchor to the focus section'
  );
});

test('selected-work intro counts the rendered entries and covers personal work', async () => {
  const home = await readHomepageSource();
  const files = await readdir(`${ROOT}/src/content/work`);
  const entries = await Promise.all(
    files
      .filter((file) => file.endsWith('.mdx'))
      .map(async (file) => {
        const source = await readFile(
          `${ROOT}/src/content/work/${file}`,
          'utf8'
        );
        return source.split('---')[1];
      })
  );
  const featured = entries.filter((entry) => /^featured: true$/m.test(entry));
  assert.ok(featured.length > 0, 'selection contains featured case studies');
  assert.ok(featured.some((entry) => /^role: Personal/m.test(entry)));
  assert.match(
    home,
    /getCollection\('work'\)[\s\S]*?\.filter\(\(w\) => w\.data\.featured\)/
  );
  assert.match(home, /work\.map\(\(entry\) =>/);
  const intro = home.match(/section\.lede = (`[^`]+`)/)?.[1];
  assert.ok(
    intro,
    'intro must derive its count from the rendered work collection'
  );
  for (const count of [0, 1, featured.length, featured.length + 1]) {
    const copy = runInNewContext(intro, { work: new Array(count) });
    assert.equal(
      copy,
      `${count} ${count === 1 ? 'project' : 'projects'} from my professional and personal work — what the problem was, what I built, and what changed.`
    );
  }
});

test('local contact footer keeps direct personal contact without the removed pilot offer', async () => {
  const footer = await readFile(
    `${ROOT}/src/components/astro/Footer.astro`,
    'utf8'
  );
  const copy = footer.replace(/\s+/g, ' ');
  assert.match(copy, /href=\{`mailto:\$\{site\.email\}`\}/);
  assert.doesNotMatch(copy, /feature verification pilot|\$500|\$250/);
  assert.doesNotMatch(copy, /\b(?:our team|contact us|we are|we're)\b/i);
});

test('local AI footer uses supported label and prompt attributes for a personal portfolio', async () => {
  const layout = await readFile(`${ROOT}/src/layouts/BaseLayout.astro`, 'utf8');
  const script = layout.match(
    /<script\s[^>]*src="\/fleet-footer\/ai-chat-footer\.js"[^>]*>/
  )?.[0];
  assert.ok(script);
  assert.match(script, /data-name="Sarthak Agrawal"/);
  assert.match(script, /data-label="Explore my work with AI"/);
  assert.match(
    script,
    /data-prompt="Summarize \{companyName\}'s engineering work and projects from this personal portfolio \(\{companyUrl\}\)\. Keep it concise\."/
  );
});

test('site publishes one canonical, externally corroborated person identity', async () => {
  const siteSource = await readSiteSource();
  const headSource = await readHeadSource();

  assert.match(
    siteSource,
    /personId: 'https:\/\/sarthakagrawal\.dev\/#person'/
  );
  assert.match(
    siteSource,
    /alternateNames: \['sarthakagrawal927', 'sarthakagrawal\.dev'\]/
  );
  assert.match(siteSource, /avatars\.githubusercontent\.com\/u\/43884471/);
  assert.match(siteSource, /linkedin\.com\/in\/sarthakagrawal927/);
  assert.match(siteSource, /github\.com\/sarthakagrawal927/);
  assert.match(siteSource, /x\.com\/sarthakcodes/);
  assert.match(headSource, /'@type': 'ProfilePage'/);
  assert.match(headSource, /const personNode = \{/);
  assert.match(headSource, /'@type': 'Person'/);
  assert.match(headSource, /'@id': site\.personId/);
  assert.match(headSource, /alternateName: site\.alternateNames/);
  assert.match(headSource, /sameAs: Object\.values\(site\.profiles\)/);
  assert.match(headSource, /if \(isHome\)/);
});

test('first product card click uses spare batch capacity only', async () => {
  const page = await readFile(`${ROOT}/src/pages/projects/index.astro`, 'utf8');
  const label = 'project_link_clicked';
  assert.equal(page.split(label).length, 2);
  assert.match(
    page,
    /href=\{product.url\}\s+data-app-health-event="project_link_clicked"/
  );
  const calls = [];
  const handlers = {};
  const window = { addEventListener() {} };
  runInNewContext(await readFile(`${ROOT}/public/app-health-log.js`, 'utf8'), {
    document: {
      addEventListener(type, handler) {
        handlers[type] = handler;
      },
    },
    window,
  });
  function click(event) {
    handlers.click({
      target: {
        closest(selector) {
          if (selector !== '[data-app-health-event]' || !event) return null;
          return { getAttribute: () => event };
        },
      },
    });
  }
  click(label);
  window.appHealth = { track: (...args) => calls.push(args) };
  click(null);
  click(label);
  assert.equal(calls.length, 0);
  window.appHealth.trackOnNextBatch = true;
  click(label);
  window.appHealth.trackOnNextBatch = () => false;
  click(label);
  window.appHealth.trackOnNextBatch = (name) => {
    calls.push([name]);
    return true;
  };
  click(label);
  click(label);
  click('projects_opened');
  assert.deepEqual(calls, [[label], ['projects_opened']]);
});
