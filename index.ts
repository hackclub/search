Bun.serve({
  port: process.env.PORT ?? 3000,
  fetch: () => Response.redirect("https://docs.ai.hackclub.com/api/exa.html", 301),
});
