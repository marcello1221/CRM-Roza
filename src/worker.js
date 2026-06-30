export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/" && !url.pathname.startsWith("/index")) {
      return env.ASSETS.fetch(request);
    }
    const indexRequest = new Request(new URL("/index.html", request.url), request);
    const response = await env.ASSETS.fetch(indexRequest);
    return new Response(response.body, {
      status: response.status,
      headers: {
        "content-type": "text/html; charset=UTF-8",
        "cache-control": "public, max-age=0, must-revalidate",
      },
    });
  },
};
