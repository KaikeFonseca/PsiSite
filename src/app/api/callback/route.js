// GitHub OAuth callback for the /admin CMS. Hands the token to the CMS window
// using the Decap/Sveltia postMessage protocol, only to this site's own origin.
function reply(origin, status, content) {
	const message = JSON.stringify(`authorization:github:${status}:${JSON.stringify(content)}`).replace(/</g, "\\u003c");
	const target = JSON.stringify(origin);
	const html = `<!doctype html><meta charset="utf-8"><script>
(function () {
	function receive(event) {
		if (event.origin !== ${target}) return;
		window.removeEventListener("message", receive);
		window.opener.postMessage(${message}, ${target});
	}
	window.addEventListener("message", receive);
	window.opener.postMessage("authorizing:github", ${target});
})();
</script>`;

	const response = new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
	response.headers.append("Set-Cookie", "cms_oauth_state=; Path=/api/callback; Max-Age=0; HttpOnly; Secure; SameSite=Lax");
	return response;
}

export async function GET(request) {
	const url = new URL(request.url);
	const code = url.searchParams.get("code");
	const state = url.searchParams.get("state");
	const savedState = request.cookies.get("cms_oauth_state")?.value;

	if (!code || !state || state !== savedState) {
		return reply(url.origin, "error", { message: "Login inválido, tente novamente." });
	}

	const result = await fetch("https://github.com/login/oauth/access_token", {
		method: "POST",
		headers: { Accept: "application/json", "Content-Type": "application/json" },
		body: JSON.stringify({
			client_id: process.env.GITHUB_CLIENT_ID,
			client_secret: process.env.GITHUB_CLIENT_SECRET,
			code,
		}),
	})
		.then((response) => response.json())
		.catch(() => null);

	if (!result?.access_token) {
		return reply(url.origin, "error", { message: result?.error_description || "Falha no login com GitHub." });
	}

	return reply(url.origin, "success", { token: result.access_token, provider: "github" });
}
