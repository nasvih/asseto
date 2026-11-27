import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, HelmetServerState } from "react-helmet-async";
import { AppRoutes, AppShell } from "./App";
import { posts } from "./content/posts";
import { services } from "./content/services";

export const routes = ["/", ...services.map((s) => `/${s.slug}`), "/blog", ...posts.map((p) => `/blog/${p.slug}`)];

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <AppShell>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </AppShell>
    </HelmetProvider>,
  );
  const h = helmetContext.helmet!;
  const head = [h.title, h.priority, h.meta, h.link, h.script].map((x) => x.toString()).join("\n");
  return { html, head, htmlAttributes: h.htmlAttributes.toString() };
}
