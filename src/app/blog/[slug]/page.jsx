import Image from "next/image";
import Script from "next/script";
import { notFound } from "next/navigation";
import { getPostBySlug, getPosts } from "../../../lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
	return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
	const { slug } = await params;
	const post = getPostBySlug(slug);

	if (!post) {
		return {};
	}

	const { title } = post;
	const description = post.seoDescription || post.excerpt;

	return {
		title: post.seoTitle || title,
		description,
		alternates: {
			canonical: post.canonicalUrl || `/blog/${slug}`,
		},
		openGraph: {
			title,
			description,
			type: "article",
		},
	};
}

function renderContent(content) {
	return String(content || "")
		.split(/\n{2,}/)
		.filter(Boolean)
		.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

export default async function BlogPostPage({ params }) {
	const { slug } = await params;
	const post = getPostBySlug(slug);

	if (!post) {
		notFound();
	}

	const { title, cover: coverUrl, date: publishedAt } = post;
	const description = post.seoDescription || post.excerpt;
	const authorName = post.authorName || "Fernanda Gigliolla";
	const canonical = post.canonicalUrl || `https://www.gigliollapsi.com/blog/${slug}`;

	return (
		<main className="mx-auto min-h-screen w-full max-w-3xl px-5 py-16 sm:px-8">
			<Script id="article-structured-data" type="application/ld+json">
				{JSON.stringify({
					"@context": "https://schema.org",
					"@type": "Article",
					headline: title,
					description,
					mainEntityOfPage: canonical,
					datePublished: publishedAt,
					dateModified: publishedAt,
					author: {
						"@type": "Person",
						name: authorName,
					},
				})}
			</Script>
			<article>
				<header className="space-y-5">
					<p className="text-sm font-semibold uppercase tracking-[0.22em] text-sage-600">
						{authorName}
					</p>
					<h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
						{title}
					</h1>
					<p className="text-lg leading-8 text-stone-600">
						{post.excerpt}
					</p>
				</header>

				{coverUrl ? (
					<div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-sand-100">
						<Image
							src={coverUrl}
							alt={post.coverAlt || title}
							fill
							className="object-cover"
							sizes="(max-width: 768px) 100vw, 768px"
						/>
					</div>
				) : null}

				<div className="prose prose-stone mt-10 max-w-none space-y-6 text-lg leading-8">
					{renderContent(post.content)}
				</div>
			</article>
		</main>
	);
}