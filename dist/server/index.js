const fallback = new Response("Koyama Cat Clinic", {
  headers: { "content-type": "text/plain; charset=utf-8" },
});

export default {
  async fetch(request, env) {
    if (env?.ASSETS?.fetch) {
      return env.ASSETS.fetch(request);
    }
    return fallback;
  },
};
