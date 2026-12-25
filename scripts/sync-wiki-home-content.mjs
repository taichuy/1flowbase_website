import { execFile } from 'node:child_process';
import { access, cp, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { prepareBlog } from './blog-content.mjs';

const execFileAsync = promisify(execFile);
const repositoryRoot = fileURLToPath(new URL('../', import.meta.url));
const cacheRoot = path.join(repositoryRoot, '.cache');
const cachedDocs = path.join(cacheRoot, '1flowbase-docs');
const generatedAssets = path.join(repositoryRoot, 'public', '.wiki-content');
const siblingDocsRepo = path.resolve(repositoryRoot, '../1flowbase_docs');
const remoteDocsRepo = 'https://github.com/taichuy/1flowbase_docs.git';
const docsWebBlobBase = 'https://github.com/taichuy/1flowbase_docs/blob/main';

const exists = async (target) => {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
};

const readShowcaseSections = (source, fileName) => {
  if (!/^#\s+.+$/m.test(source)) throw new Error(`${fileName} must contain one level-one page title`);
  const headings = Array.from(source.matchAll(/^##\s+(.+?)\s*$/gm));
  if (headings.length === 0) throw new Error(`${fileName} must contain at least one level-two slide title`);

  return headings.map((heading, index) => {
    const sectionStart = (heading.index ?? 0) + heading[0].length;
    const sectionEnd = headings[index + 1]?.index ?? source.length;
    const section = source.slice(sectionStart, sectionEnd);
    const images = Array.from(section.matchAll(/!\[([^\]]+)\]\((\S+?)(?:\s+"[^"]*")?\)/g));
    if (images.length !== 1) {
      throw new Error(`${fileName} slide "${heading[1].trim()}" must contain exactly one image`);
    }
    return {
      title: heading[1].trim(),
      alt: images[0][1].trim(),
      source: images[0][2].trim(),
    };
  });
};

const toPublishedImage = async (slide, docsRoot) => {
  if (/^https:\/\//.test(slide.source)) {
    return { title: slide.title, src: slide.source, alt: slide.alt };
  }
  if (/^http:\/\//.test(slide.source)) throw new Error(`Showcase images must use HTTPS: ${slide.source}`);

  const normalized = path.posix.normalize(slide.source.replace(/^\.\//, '').replace(/^\//, ''));
  if (normalized.startsWith('../') || !normalized.startsWith('assets/')) {
    throw new Error(`Showcase images must stay under assets/: ${slide.source}`);
  }
  if (!await exists(path.join(docsRoot, normalized))) {
    throw new Error(`Docs image does not exist: ${normalized}`);
  }
  // Map assets/showcase/... -> /.wiki-content/showcase/...
  return { title: slide.title, src: `/.wiki-content/${normalized.slice('assets/'.length)}`, alt: slide.alt };
};

const parseShowcasePage = async (docsRoot, { relPath, lang }) => {
  const filePath = path.join(docsRoot, relPath);
  if (!await exists(filePath)) throw new Error(`1flowbase_docs is missing required showcase file: ${relPath}`);
  const source = await readFile(filePath, 'utf8');
  const parsedSlides = readShowcaseSections(source, relPath);
  const slides = [];
  for (const slide of parsedSlides) slides.push(await toPublishedImage(slide, docsRoot));
  return { lang, slides };
};

const docRoute = (lang, kind, slug) => {
  const prefix = lang === 'zh' ? '/zh' : '';
  if (kind === 'license') return `${prefix}/license/`;
  if (slug === 'intro') return `${prefix}/docs/`;
  return `${prefix}/docs/${slug}/`;
};

const rewriteDocBody = (source) =>
  source
    .replace(/\]\(https:\/\/1flowbase\.taichuy\.com\//g, '](/')
    .replace(/(!\[[^\]]*\]\()([^\s)]+)(\))/g, (match, prefix, dest, suffix) => {
    if (/^(?:https?:|\/)/.test(dest)) return match;
    const cleaned = path.posix.normalize(dest.replace(/^\.\.\//, '').replace(/^\.\//, ''));
    if (cleaned.startsWith('assets/')) {
      return `${prefix}/.wiki-content/${cleaned.slice('assets/'.length)}${suffix}`;
    }
    return match;
  });

const prepareDocsPages = async (docsRoot, blogDates) => {
  const configFile = path.join(docsRoot, 'docs.config.json');
  if (!await exists(configFile)) throw new Error('1flowbase_docs is missing docs.config.json');
  const config = JSON.parse(await readFile(configFile, 'utf8'));

  const entries = [];
  const sectionList = Array.isArray(config.sections)
    ? config.sections
    : [{ id: 'guide', title: { zh: '文档', en: 'Docs' }, categories: config.categories ?? [] }];

  sectionList.forEach((sec, sectionOrder) => {
    sec.categories.forEach((cat, categoryOrder) => {
      cat.items.forEach((item, order) => {
        if (!item.zh || !item.en) {
          throw new Error(`docs.config.json item "${item.slug}" must specify both "zh" and "en" files for 1:1 parity`);
        }
        for (const lang of ['zh', 'en']) {
          const relFile = item[lang];
          const otherLang = lang === 'zh' ? 'en' : 'zh';
          entries.push({
            lang,
            slug: item.slug,
            navTitle: item.navTitle?.[lang],
            description: item.description?.[lang],
            updatedAt: item.updatedAt,
            kind: 'guide',
            relFile,
            section: sec.id,
            sectionTitle: sec.title[lang],
            sectionOrder,
            category: cat.title[lang],
            categoryOrder,
            order,
            hasAlternate: Boolean(item[otherLang]),
          });
        }
      });
    });
  });

  for (const lang of ['zh', 'en']) {
    const relFile = config.license?.[lang];
    if (!relFile) throw new Error(`docs.config.json is missing license.${lang}`);
    entries.push({
      lang,
      slug: 'license',
      description: config.license.description?.[lang],
      updatedAt: config.license.updatedAt,
      kind: 'license',
      relFile,
      section: 'license',
      sectionTitle: lang === 'zh' ? '许可协议' : 'License',
      sectionOrder: 0,
      category: 'License',
      categoryOrder: 0,
      order: 0,
      hasAlternate: true,
    });
  }

  const generatedRoot = path.join(docsRoot, '.website-generated', 'wiki-pages');
  for (const page of entries) {
    const absFile = path.join(docsRoot, page.relFile);
    if (!await exists(absFile)) throw new Error(`1flowbase_docs is missing file: ${page.relFile}`);
    const raw = await readFile(absFile, 'utf8');
    const titleMatch = raw.match(/^#\s+(.+?)\s*$/m);
    if (!titleMatch) throw new Error(`${page.relFile} must start with a single # Title heading`);

    const body = rewriteDocBody(raw.replace(/^#\s+.+?\s*\r?\n+/, ''));
    const otherLang = page.lang === 'zh' ? 'en' : 'zh';
    const frontmatter = {
      title: titleMatch[1].trim(),
      ...(page.navTitle && { navTitle: page.navTitle }),
      ...(page.description && { description: page.description }),
      ...(page.updatedAt && { updatedAt: page.updatedAt }),
      lang: page.lang,
      slug: page.slug,
      kind: page.kind,
      section: page.section,
      sectionTitle: page.sectionTitle,
      sectionOrder: page.sectionOrder,
      category: page.category,
      categoryOrder: page.categoryOrder,
      order: page.order,
      sourceUrl: `${docsWebBlobBase}/${page.relFile}`,
      alternatePath: page.hasAlternate ? docRoute(otherLang, page.kind, page.slug) : null,
    };

    const outputDirectory = path.join(generatedRoot, page.lang);
    await mkdir(outputDirectory, { recursive: true });
    const metadata = Object.entries(frontmatter)
      .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
      .join('\n');
    await writeFile(path.join(outputDirectory, `${page.slug}.md`), `---\n${metadata}\n---\n\n${body.trim()}\n`, 'utf8');
  }

  const dates = Object.fromEntries(entries
    .filter((page) => page.updatedAt)
    .map((page) => [docRoute(page.lang, page.kind, page.slug), page.updatedAt]));
  await writeFile(path.join(docsRoot, '.website-generated', 'modified.json'), JSON.stringify({ ...dates, ...blogDates }), 'utf8');

  return { entries, config };
};

const git = async (...args) => (await execFileAsync('git', args, {
  cwd: repositoryRoot,
  maxBuffer: 10 * 1024 * 1024,
})).stdout;

// Use the same allow-list for local and remote builds. Keep drafts outside the
// public inputs, and never clone the video or blog image blobs for deployment.
const inputs = ['docs.config.json', 'en', 'zh', 'showcase', 'assets/docs', 'assets/examples',
  'assets/showcase', 'blog/en', 'blog/zh', 'downloads'];
const materializeDocsRepo = async (source, destination) => {
  const local = await exists(path.join(source, '.git'));
  const preview = local && process.argv.includes('--dev');
  let assets;
  if (local) {
    for (const input of inputs) {
      await cp(path.join(source, input), path.join(destination, input), { recursive: true });
    }
    const folder = path.join(source, 'blog/assets');
    const entries = await readdir(folder, { recursive: true, withFileTypes: true });
    assets = entries.filter(entry => entry.isFile()).map(entry =>
      path.relative(folder, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'));
    if (preview) await cp(folder, path.join(destination, 'blog/assets'), { recursive: true });
  } else {
    await git('clone', '--depth', '1', '--branch', 'main', '--filter=blob:none', '--no-checkout', '--', source, destination);
    await git('-C', destination, 'sparse-checkout', 'set', '--no-cone', ...inputs.map(input => '/' + input));
    await git('-C', destination, 'checkout', '--quiet');
    // Validate even files omitted by sparse checkout, without fetching their contents.
    const names = await git('-C', destination, 'ls-tree', '-rz', '--name-only', 'HEAD:blog/assets');
    assets = names.split('\0').filter(Boolean);
  }
  const revision = (await git('-C', local ? source : destination, 'rev-parse', 'HEAD')).trim();
  if (!local) await rm(path.join(destination, '.git'), { recursive: true, force: true });
  return { revision, assets: new Set(assets), preview };
};

await mkdir(cacheRoot, { recursive: true });
const temporaryRoot = await mkdtemp(path.join(cacheRoot, 'docs-sync-'));
const temporaryDocs = path.join(temporaryRoot, 'docs-repo');
const temporaryAssets = path.join(temporaryRoot, 'public-assets');
const configuredDocsSource = process.env.ONEFLOWBASE_DOCS_SOURCE;
const docsSource = configuredDocsSource ?? (!process.env.CI && await exists(path.join(siblingDocsRepo, '.git')) ? siblingDocsRepo : remoteDocsRepo);

try {
  const snapshot = await materializeDocsRepo(docsSource, temporaryDocs);
  const blogDates = await prepareBlog(temporaryDocs, snapshot);
  const { entries, config } = await prepareDocsPages(temporaryDocs, blogDates);

  const showcases = [];
  for (const lang of ['en', 'zh']) {
    const relPath = config.showcase?.[lang];
    if (relPath) showcases.push(await parseShowcasePage(temporaryDocs, { relPath, lang }));
  }

  const generatedHome = path.join(temporaryDocs, '.website-generated', 'home');
  await mkdir(generatedHome, { recursive: true });
  for (const showcase of showcases) {
    await writeFile(path.join(generatedHome, `showcase-${showcase.lang}.json`), `${JSON.stringify(showcase, null, 2)}\n`, 'utf8');
  }

  const redirects = config.redirects && typeof config.redirects === 'object' ? config.redirects : {};
  await writeFile(
    path.join(temporaryDocs, '.website-generated', 'redirects.json'),
    `${JSON.stringify(redirects, null, 2)}\n`,
    'utf8',
  );

  await mkdir(temporaryAssets, { recursive: true });
  const repoAssets = path.join(temporaryDocs, 'assets');
  if (await exists(repoAssets)) {
    await cp(repoAssets, temporaryAssets, { recursive: true });
  }

  const replaceDir = async (source, destination) => {
    await rm(destination, { recursive: true, force: true });
    try {
      await rename(source, destination);
    } catch (err) {
      if (err && (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'EXDEV')) {
        await cp(source, destination, { recursive: true, force: true });
        return;
      }
      throw err;
    }
  };

  await replaceDir(temporaryDocs, cachedDocs);
  await replaceDir(temporaryAssets, generatedAssets);

  const sourceLabel = docsSource === remoteDocsRepo ? remoteDocsRepo : 'configured docs checkout';
  console.log(`[docs-sync] ${Object.keys(blogDates).length} posts, ${entries.length} guides & licenses, ${showcases.reduce((n, s) => n + s.slides.length, 0)} slides from ${sourceLabel} @ ${snapshot.revision}`);
} finally {
  await rm(temporaryRoot, { recursive: true, force: true });
}
