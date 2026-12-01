/*
 * Built at deploy time and served straight from the CDN.
 *
 * Nothing on this page comes from the database, so there's no reason for a
 * visitor to wait on a serverless function cold start. Time to first byte is
 * a ranking signal and the thing a slow Netlify function hurts most.
 *
 * The home page and the blog stay dynamic — they read posts, and a published
 * post has to appear without a rebuild.
 */
export const prerender = true;
