import { getPosts } from "../lib/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.gigliollapsi.com";

export default function sitemap() {
	const posts = getPosts();

	return [
		{
			url: siteUrl,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 1,
		},
		{
			url: `${siteUrl}/blog`,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 0.8,
		},
		...posts.map((post) => ({
			url: `${siteUrl}/blog/${post.slug}`,
			lastModified: post.date || new Date(),
			changeFrequency: "monthly",
			priority: 0.7,
		})),
	];
}