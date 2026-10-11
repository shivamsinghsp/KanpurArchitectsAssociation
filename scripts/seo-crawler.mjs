#!/usr/bin/env node
/**
 * Lightweight, dependency-free SEO crawler for the public KAA website.
 *
 * Usage:
 *   npm run seo:audit -- https://www.kanpurarchitects.in
 *   npm run seo:audit -- https://www.kanpurarchitects.in --max-pages=200 --json=seo-report.json
 *
 * This tool only requests same-origin public URLs. It does not bypass authentication,
 * submit forms, follow external links, or inspect private APIs.
 */
import { writeFile } from 'node:fs/promises';

const DEFAULT_MAX_PAGES = 100;
const DEFAULT_CONCURRENCY = 4;
const USER_AGENT = 'KAA-SEO-Audit/1.0 (+public-site technical audit)';

export function normalizeUrl(rawUrl, baseUrl) {
  try {
    const url = new URL(rawUrl, baseUrl);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    url.hash = '';
    // Avoid crawling tracking and common non-content query variants.
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|fbclid|gclid|ref$)/i.test(key)) url.searchParams.delete(key);
    }
    url.pathname = url.pathname.replace(/\\/{2,}/g, '/');
    if (url.pathname !== '/') url.pathname = url.pathname.replace(/\\/$/, '');
    return url;
  } catch {
    return null;
  }
}

function decodeEntities(value = '') {
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}

function getAttribute(tag, attribute) {
  const escaped = attribute.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&');
  const match = tag.match(new RegExp('(?:^|\\\\s)' + escaped + '\\\\s*=\\\\s*(?:"([^"]*)"|\\'([^\\']*)\\'|([^\\\\s>]+))', 'i'));
  return decodeEntities(match?.[1] ?? match?.[2] ?? match?.[3] ?? '');
}

function allTags(html, tagName) {
  return [...html.matchAll(new RegExp('<' + tagName + '\\\\b[^>]*>', 'gi'))].map((match) => match[0]);
}

function textFromTag(html, tagName) {
  const match = html.match(new RegExp('<' + tagName + '\\\\b[^>]*>([\\\\s\\\\S]*?)<\\\\/' + tagName + '\\\\s*>', 'i'));
  return decodeEntities((match?.[1] ?? '').replace(/<[^>]+>/g, ' ').replace(/\\s+/g, ' ').trim());
}

export function analyzeHtml(html, pageUrl, responseStatus = 200) {
  const title = textFromTag(html, 'title');
  const descriptions = allTags(html, 'meta').filter((tag) => getAttribute(tag, 'name').toLowerCase() === 'description');
  const robotsTags = allTags(html, 'meta').filter((tag) => getAttribute(tag, 'name').toLowerCase() === 'robots');
  const canonicalTag = allTags(html, 'link').find((tag) => getAttribute(tag, 'rel').toLowerCase().split(/\\s+/).includes('canonical'));
  const h1Count = allTags(html, 'h1').length;
  const images = allTags(html, 'img');
  const imagesMissingAlt = images.filter((tag) => !getAttribute(tag, 'alt').trim()).length;
  const links = allTags(html, 'a').map((tag) => getAttribute(tag, 'href')).filter(Boolean);
  const canonicalRaw = canonicalTag ? getAttribute(canonicalTag, 'href') : '';
  const canonical = canonicalRaw ? normalizeUrl(canonicalRaw, pageUrl)?.href ?? null : null;
  const description = descriptions.length ? getAttribute(descriptions[0], 'content').trim() : '';
  const robots = robotsTags.map((tag) => getAttribute(tag, 'content').toLowerCase()).join(',');

  const issues = [];
  if (responseStatus >= 400) issues.push({ severity: 'error', code: 'http_error', message: 'Page returned HTTP ' + responseStatus });
  if (!title) issues.push({ severity: 'error', code: 'missing_title', message: 'Missing <title>' });
  else if (title.length > 60) issues.push({ severity: 'warning', code: 'long_title', message: 'Title is longer than 60 characters (' + title.length + ')' });
  if (!description) issues.push({ severity: 'warning', code: 'missing_description', message: 'Missing meta description' });
  else if (description.length > 160) issues.push({ severity: 'warning', code: 'long_description', message: 'Meta description is longer than 160 characters (' + description.length + ')' });
  if (!canonical) issues.push({ severity: 'warning', code: 'missing_canonical', message: 'Missing or invalid canonical URL' });
  if (canonical && new URL(canonical).origin !== new URL(pageUrl).origin) issues.push({ severity: 'warning', code: 'external_canonical', message: 'Canonical points to a different origin' });
  if (h1Count === 0) issues.push({ severity: 'warning', code: 'missing_h1', message: 'No H1 heading found' });
  if (h1Count > 1) issues.push({ severity: 'warning', code: 'multiple_h1', message: 'Found ' + h1Count + ' H1 headings' });
  if (imagesMissingAlt) issues.push({ severity: 'warning', code: 'images_missing_alt', message: imagesMissingAlt + ' image(s) missing a non-empty alt attribute' });
  if (/(^|[,\\s])noindex([,\\s]|$)/.test(robots)) issues.push({ severity: 'info', code: 'noindex', message: 'Page has a noindex robots directive' });

  return {
    url: pageUrl,
    status: responseStatus,
    title,
    titleLength: title.length,
    description,
    descriptionLength: description.length,
    canonical,
    h1Count,
    imageCount: images.length,
    imagesMissingAlt,
    links,
    issues,
  };
}

function parseSitemap(xml, baseUrl) {
  const urls = [];
  for (const match of xml.matchAll(/<loc>\\s*([\\s\\S]*?)\\s*<\\/loc>/gi)) {
    const url = normalizeUrl(decodeEntities(match[1].trim()), baseUrl);
    if (url && url.origin === new URL(baseUrl).origin) urls.push(url.href);
  }
  return urls;
}

async function fetchText(url, timeoutMs = 12000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'user-agent': USER_AGENT, accept: 'text/html,application/xhtml+xml,application/xml,text/xml,*/*;q=0.5' },
    });
    return { response, body: await response.text() };
  } finally {
    clearTimeout(timeout);
  }
}

export async function crawlSite(startUrl, options = {}) {
  const start = normalizeUrl(startUrl);
  if (!start) throw new Error('Provide a valid HTTP(S) start URL.');
  const origin = start.origin;
  const maxPages = Math.max(1, Math.min(Number(options.maxPages) || DEFAULT_MAX_PAGES, 1000));
  const concurrency = Math.max(1, Math.min(Number(options.concurrency) || DEFAULT_CONCURRENCY, 8));
  const queue = [start.href];
  const queued = new Set(queue);
  const visited = new Set();
  const pages = [];
  const errors = [];

  // Sitemap is an additional discovery source, not the sole source of truth.
  try {
    const { response, body } = await fetchText(new URL('/sitemap.xml', origin).href);
    if (response.ok && /<urlset|<sitemapindex/i.test(body)) {
      for (const url of parseSitemap(body, origin)) {
        if (!queued.has(url) && queued.size < maxPages * 3) {
          queued.add(url);
          queue.push(url);
        }
      }
    }
  } catch (error) {
    errors.push({ url: new URL('/sitemap.xml', origin).href, message: String(error?.message ?? error) });
  }

  // Respect crawl exclusions where possible; this is an audit crawler, not a security scanner.
  let disallowedPrefixes = [];
  try {
    const { response, body } = await fetchText(new URL('/robots.txt', origin).href);
    if (response.ok) {
      let applies = false;
      for (const line of body.split(/\\r?\\n/)) {
        const clean = line.replace(/#.*/, '').trim();
        if (!clean) continue;
        const separator = clean.indexOf(':');
        if (separator < 0) continue;
        const key = clean.slice(0, separator).trim().toLowerCase();
        const value = clean.slice(separator + 1).trim();
        if (key === 'user-agent') applies = value === '*' || /kaa-seo-audit/i.test(value);
        if (key === 'disallow' && applies && value && value !== '/') disallowedPrefixes.push(value);
      }
    }
  } catch (error) {
    errors.push({ url: new URL('/robots.txt', origin).href, message: String(error?.message ?? error) });
  }
  const isDisallowed = (url) => {
    const path = new URL(url).pathname;
    return disallowedPrefixes.some((prefix) => path.startsWith(prefix));
  };

  while (queue.length && pages.length < maxPages) {
    const batch = [];
    while (queue.length && batch.length < concurrency && pages.length + batch.length < maxPages) {
      const candidate = queue.shift();
      if (visited.has(candidate) || isDisallowed(candidate)) continue;
      visited.add(candidate);
      batch.push(candidate);
    }
    if (!batch.length) continue;

    const results = await Promise.all(batch.map(async (url) => {
      try {
        const { response, body } = await fetchText(url);
        const finalUrl = normalizeUrl(response.url || url)?.href || url;
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('text/html') && !contentType.includes('application/xhtml+xml')) {
          return { url, status: response.status, skipped: true, reason: 'non_html', finalUrl };
        }
        const page = analyzeHtml(body, finalUrl, response.status);
        page.requestedUrl = url;
        page.redirected = finalUrl !== url;
        page.internalLinks = page.links
          .map((href) => normalizeUrl(href, finalUrl))
          .filter((link) => link && link.origin === origin && !isDisallowed(link.href))
          .map((link) => link.href);
        return page;
      } catch (error) {
        errors.push({ url, message: String(error?.message ?? error) });
        return { url, status: 0, issues: [{ severity: 'error', code: 'fetch_failed', message: String(error?.message ?? error) }] };
      }
    }));

    for (const result of results) {
      if (result.skipped) continue;
      pages.push(result);
      for (const link of result.internalLinks || []) {
        if (!queued.has(link) && !visited.has(link) && queue.length + pages.length < maxPages * 3) {
          queued.add(link);
          queue.push(link);
        }
      }
    }
  }

  const seen = new Set();
  const duplicateTitles = new Map();
  const duplicateDescriptions = new Map();
  for (const page of pages) {
    if (page.title) duplicateTitles.set(page.title, [...(duplicateTitles.get(page.title) || []), page.url]);
    if (page.description) duplicateDescriptions.set(page.description, [...(duplicateDescriptions.get(page.description) || []), page.url]);
    for (const link of page.internalLinks || []) {
      if (seen.has(link)) continue;
      seen.add(link);
    }
  }
  const duplicates = [
    ...[...duplicateTitles].filter(([, urls]) => urls.length > 1).map(([value, urls]) => ({ type: 'title', value, urls })),
    ...[...duplicateDescriptions].filter(([, urls]) => urls.length > 1).map(([value, urls]) => ({ type: 'description', value, urls })),
  ];

  return {
    generatedAt: new Date().toISOString(),
    startUrl: start.href,
    origin,
    limits: { maxPages, concurrency },
    summary: {
      pagesAudited: pages.length,
      pagesWithErrors: pages.filter((page) => page.issues?.some((issue) => issue.severity === 'error')).length,
      pagesWithWarnings: pages.filter((page) => page.issues?.some((issue) => issue.severity === 'warning')).length,
      totalIssues: pages.reduce((count, page) => count + (page.issues?.length || 0), 0),
      duplicateTitleGroups: duplicates.filter((item) => item.type === 'title').length,
      duplicateDescriptionGroups: duplicates.filter((item) => item.type === 'description').length,
      fetchErrors: errors.length,
    },
    pages,
    duplicates,
    fetchErrors: errors,
  };
}

function printReport(report) {
  console.log('KAA SEO audit');
  console.log('Start URL: ' + report.startUrl);
  console.log('Pages audited: ' + report.summary.pagesAudited);
  console.log('Errors: ' + report.summary.pagesWithErrors + ' page(s); warnings: ' + report.summary.pagesWithWarnings + ' page(s)');
  console.log('Duplicate title groups: ' + report.summary.duplicateTitleGroups);
  console.log('Duplicate description groups: ' + report.summary.duplicateDescriptionGroups);
  console.log('');
  for (const page of report.pages) {
    if (!page.issues?.length && page.status < 400) continue;
    console.log('[' + page.status + '] ' + page.url);
    for (const issue of page.issues || []) console.log('  ' + issue.severity.toUpperCase() + ' ' + issue.code + ': ' + issue.message);
  }
  for (const duplicate of report.duplicates) {
    console.log('DUPLICATE ' + duplicate.type + ': ' + JSON.stringify(duplicate.value) + '\\n  ' + duplicate.urls.join('\\n  '));
  }
  for (const error of report.fetchErrors) console.log('FETCH ERROR ' + error.url + ': ' + error.message);
}

async function main() {
  const args = process.argv.slice(2);
  const startUrl = args.find((arg) => !arg.startsWith('--'));
  if (!startUrl || !/^https?:\\/\\//i.test(startUrl)) {
    console.error('Usage: npm run seo:audit -- https://www.kanpurarchitects.in [--max-pages=200] [--json=seo-report.json]');
    process.exitCode = 2;
    return;
  }
  const maxArg = args.find((arg) => arg.startsWith('--max-pages='));
  const jsonArg = args.find((arg) => arg.startsWith('--json='));
  const report = await crawlSite(startUrl, { maxPages: maxArg?.split('=')[1] });
  printReport(report);
  if (jsonArg) {
    const path = jsonArg.slice('--json='.length);
    await writeFile(path, JSON.stringify(report, null, 2) + '\\n', 'utf8');
    console.log('JSON report written to ' + path);
  }
  if (report.summary.pagesWithErrors || report.fetchErrors.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === new URL('file://' + process.argv[1]).href) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
