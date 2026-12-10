import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_OG_IMAGE, resolveRouteMeta } from "@/lib/route-meta";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Synchronizes document title, meta descriptions, robots directives, canonical URL,
 * and Open Graph / Twitter Card tags across all client-side routes.
 */
export function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolveRouteMeta(pathname);
    const origin = window.location.origin;
    const pageUrl = `${origin}${pathname}`;
    const ogImagePath = meta.ogImage ?? DEFAULT_OG_IMAGE;
    const ogImageUrl = ogImagePath.startsWith("http")
      ? ogImagePath
      : `${origin}${ogImagePath}`;

    document.title = meta.title;

    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", meta.robots);

    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", pageUrl);
    upsertMeta("property", "og:image", ogImageUrl);

    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", ogImageUrl);

    upsertCanonicalLink(pageUrl);
  }, [pathname]);

  return null;
}
