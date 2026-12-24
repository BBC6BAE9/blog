import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { getCollection, render } from "astro:content";
import { siteConfig } from "@/config/site";
import { getMessages, localeMeta, localizedPath, type Locale } from "@/i18n";
import { postHref, postIdentity, visiblePosts } from "@/lib/posts";

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const escapeCdata = (value: string) => value.replace(/]]>/g, "]]]]><![CDATA[>");

const absolutizeHtmlUrls = (html: string, baseUrl: string) =>
  html.replace(/\b(href|src|poster)=("([^"]*)"|'([^']*)')/g, (match, attr, _quoted, dq, sq) => {
    const raw = dq ?? sq ?? "";
    if (!raw || raw.startsWith("#") || raw.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(raw)) {
      return match;
    }
    try {
      const resolved = new URL(raw, baseUrl).toString();
      const quote = dq !== undefined ? '"' : "'";
      return `${attr}=${quote}${resolved}${quote}`;
    } catch {
      return match;
    }
  });

export const createRssResponse = async (locale: Locale) => {
  const copy = getMessages(locale);
  const posts = visiblePosts(await getCollection("posts"), locale).slice(0, 20);
  const container = await AstroContainer.create();
  const items = (
    await Promise.all(
      posts.map(async (post) => {
        const url = new URL(postHref(post, locale), siteConfig.siteUrl).toString();
        // Keep the original item ID so domain and locale route changes do not
        // republish an existing post to subscribers.
        const guid = new URL(postIdentity(post), "https://bbc6bae9.github.io/").toString();
        const { Content } = await render(post);
        const rawHtml = await container.renderToString(Content);
        const contentHtml = escapeCdata(absolutizeHtmlUrls(rawHtml.trim(), url));
        return `<item>
  <title>${escapeXml(post.data.title)}</title>
  <link>${url}</link>
  <guid isPermaLink="false">${escapeXml(guid)}</guid>
  <pubDate>${post.data.date.toUTCString()}</pubDate>
  <description>${escapeXml(post.data.excerpt)}</description>
  <content:encoded><![CDATA[${contentHtml}]]></content:encoded>
</item>`;
      }),
    )
  ).join("\n");

  const channelUrl = new URL(localizedPath(locale, "/"), siteConfig.siteUrl).toString();
  const selfUrl = new URL(localizedPath(locale, "/rss.xml"), siteConfig.siteUrl).toString();
  const iconUrl = new URL("/apple-touch-icon.png", siteConfig.siteUrl).toString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
  <title>${escapeXml(siteConfig.name)}</title>
  <link>${channelUrl}</link>
  <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />
  <description>${escapeXml(copy.site.description)}</description>
  <language>${escapeXml(localeMeta[locale].htmlLang)}</language>
  <image>
    <url>${escapeXml(iconUrl)}</url>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${channelUrl}</link>
  </image>
${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
