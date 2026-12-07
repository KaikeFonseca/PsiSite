/** @type {import('next').NextConfig} */
const nextConfig = {
	turbopack: {
		root: process.cwd(),
	},
	async rewrites() {
		return [{ source: "/admin", destination: "/admin/index.html" }];
	},
};

export default nextConfig;
