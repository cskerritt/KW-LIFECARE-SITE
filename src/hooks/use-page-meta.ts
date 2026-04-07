import { useEffect } from "react";
import type { PageMeta } from "@/types";

export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    document.title = meta.title;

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
    setOg("og:title", meta.title);
    setOg("og:description", meta.description);
    setOg("og:url", meta.canonical);
    setOg("og:type", "website");
    if (meta.ogImage) {
      setOg("og:image", meta.ogImage);
    }

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", meta.canonical);
  }, [meta.title, meta.description, meta.canonical, meta.ogImage]);
}
