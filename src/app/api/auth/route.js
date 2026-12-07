import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

// GitHub OAuth start for the /admin CMS. Needs GITHUB_CLIENT_ID on Vercel.
export function GET(request) {
	const { origin } = new URL(request.url);
	const state = randomBytes(16).toString("hex");
	const params = new URLSearchParams({
		client_id: process.env.GITHUB_CLIENT_ID || "",
		redirect_uri: `${origin}/api/callback`,
		scope: "repo",
		state,
	});
	const response = NextResponse.redirect(`https://github.com/login/oauth/authorize?${params}`);

	response.cookies.set("cms_oauth_state", state, {
		httpOnly: true,
		secure: true,
		sameSite: "lax",
		path: "/api/callback",
		maxAge: 600,
	});

	return response;
}
