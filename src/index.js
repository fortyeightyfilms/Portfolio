// Minimal pass-through Worker for a static-assets site.
// Static files are served directly by Cloudflare; this handler only runs
// for requests that don't match an asset, and defers back to the assets.
export default {
	async fetch(request, env) {
		return env.ASSETS.fetch(request);
	},
};