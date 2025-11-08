export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // serve static files
    if (env.ASSETS) {
      const isStatic =
        url.pathname === "/" ||
        url.pathname.startsWith("/public") ||
        /\.(js|css|html|png|jpg|jpeg|svg|webp|ico)$/.test(url.pathname);

      if (isStatic) {
        return env.ASSETS.fetch(request);
      }
    }

    // get history
    if (request.method === "GET" && url.pathname === "/history") {
      const sessionId = "default-user";
      const oldChat = await env.CHAT_HISTORY.get(sessionId);
      return new Response(oldChat || "[]", {
        headers: { "content-type": "application/json" }
      });
    }

    // chat
    if (request.method === "POST" && url.pathname === "/chat") {
      const body = await request.json();
      const message = body?.message ?? "";
      const sessionId = "default-user";

      // load past
      const historyRaw = await env.CHAT_HISTORY.get(sessionId);
      const past = historyRaw ? JSON.parse(historyRaw) : [];

      // build messages
      const dialogue = [
        { role: "system", content: "You are a friendly AI assistant." },
        ...past,
        { role: "user", content: message }
      ];

      let replyText = "Sorry, I couldn’t get a reply from the AI.";
      try {
        // 👇 use a model that exists in your account
        const aiReply = await env.AI.run("@cf/meta/llama-3-8b-instruct", {
          messages: dialogue
        });

        // Cloudflare usually returns { response: "..." }
        if (aiReply && aiReply.response) {
          replyText = aiReply.response;
        }
      } catch (err) {
        // this will show in `wrangler tail`
        console.error("AI error:", err);
        replyText = "The AI model failed: " + (err.message || "unknown error");
      }

      // save back to KV (limit to last 10)
      const updated = [
        ...past,
        { role: "user", content: message },
        { role: "assistant", content: replyText }
      ].slice(-10);

      await env.CHAT_HISTORY.put(sessionId, JSON.stringify(updated));

      return new Response(JSON.stringify({ reply: replyText }), {
        headers: { "content-type": "application/json" }
      });
    }

    return new Response("OK", { status: 200 });
  }
};
