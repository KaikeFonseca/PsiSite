import fs from "node:fs";
import path from "node:path";

const contentDir = path.join(process.cwd(), "content");

function readJson(file) {
	try {
		return JSON.parse(fs.readFileSync(path.join(contentDir, file), "utf8"));
	} catch {
		return null;
	}
}

export function getHomePage() {
	return readJson("home.json");
}

export function getServices() {
	return readJson("services.json")?.items || [];
}

export function getPosts() {
	return fs
		.readdirSync(path.join(contentDir, "posts"))
		.filter((file) => file.endsWith(".json"))
		.map((file) => readJson(`posts/${file}`))
		.filter((post) => post && !post.draft)
		.sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export function getPostBySlug(slug) {
	return getPosts().find((post) => post.slug === slug) || null;
}
