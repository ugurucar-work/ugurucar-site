// Redirect the bare domain to www so the site has one canonical address.
// appreview.ugurucar.work serves the tier lists, built under /app-tier-list/.
// Everything else is served from the static build in ./dist.
const TL_HOST = 'appreview.ugurucar.work';
const TL_DIR = '/app-tier-list';
// Shared build files the tier-list pages load from the root.
const SHARED = /^\/(_astro\/|og\/|tl\/|favicon|apple-touch-icon|icon-|site\.webmanifest)/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'ugurucar.work') {
      url.hostname = 'www.ugurucar.work';
      return Response.redirect(url.toString(), 301);
    }
    if (url.hostname === TL_HOST) {
      if (url.pathname === '/robots.txt') {
        return new Response(`User-agent: *\nAllow: /\nSitemap: https://${TL_HOST}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain' } });
      }
      if (url.pathname.startsWith(TL_DIR + '/') || url.pathname === TL_DIR) {
        url.pathname = url.pathname.slice(TL_DIR.length) || '/';
        return Response.redirect(url.toString(), 301);
      }
      if (!SHARED.test(url.pathname)) url.pathname = TL_DIR + url.pathname;
      const res = await env.ASSETS.fetch(new Request(url.toString(), request));
      if (res.status !== 404) return res;
      const nf = await env.ASSETS.fetch(new Request(new URL(TL_DIR + '/404/', url).toString()));
      return new Response(nf.body, { status: 404, headers: nf.headers });
    }
    // the tier lists live on their own subdomain
    if (url.pathname === TL_DIR || url.pathname.startsWith(TL_DIR + '/')) {
      return Response.redirect(`https://${TL_HOST}${url.pathname.slice(TL_DIR.length) || '/'}${url.search}`, 301);
    }
    // short address for the game: /play/... serves /games/app-marketing-tycoon/...
    if (url.pathname === '/play') return Response.redirect(url.origin + '/play/', 302);
    if (url.pathname.startsWith('/play/')) {
      url.pathname = '/games/app-marketing-tycoon/' + url.pathname.slice(6);
      return env.ASSETS.fetch(new Request(url.toString(), request));
    }
    return env.ASSETS.fetch(request);
  },
};
