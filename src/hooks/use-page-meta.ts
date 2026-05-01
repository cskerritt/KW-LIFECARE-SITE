import { useEffect } from "react";
import type { PageMeta } from "@/types";

const DEFAULT_OG_IMAGE = "https://kwlifecareplanning.com/images/hero-office-meeting.jpg";

export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    document.title = meta.title;

    // Normalize canonical - strip trailing slash except for root
    const canonical = meta.canonical.endsWith("/") && meta.canonical !== "https://kwlifecareplanning.com/"
      ? meta.canonical.slice(0, -1)
      : meta.canonical;

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setOg = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", meta.description);
    setMeta("robots", "index, follow");
    setOg("og:title", meta.title);
    setOg("og:description", meta.description);
    setOg("og:url", canonical);
    setOg("og:type", "website");
    setOg("og:image", meta.ogImage || DEFAULT_OG_IMAGE);

    // Canonical link
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);

    // hreflang
    let hreflang = document.querySelector('link[rel="alternate"][hreflang="en"]') as HTMLLinkElement;
    if (!hreflang) {
      hreflang = document.createElement("link");
      hreflang.setAttribute("rel", "alternate");
      hreflang.setAttribute("hreflang", "en");
      document.head.appendChild(hreflang);
    }
    hreflang.setAttribute("href", canonical);
  }, [meta.title, meta.description, meta.canonical, meta.ogImage]);
}
