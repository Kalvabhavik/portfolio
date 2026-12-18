export const BASE_PATH = "/portfolio";

/**
 * Prefixes root-relative public asset paths with basePath so unoptimized images
 * resolve under GitHub Pages' /<repo>/ subpath.
 */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

/**
 * Resolves the canonical public URL (including repository basePath for GitHub Pages)
 * for metadata, sitemap.xml, and robots.txt.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const ghRepo = process.env.GITHUB_REPOSITORY?.trim();
  if (ghRepo && ghRepo.includes("/")) {
    const [owner, repo] = ghRepo.split("/");
    return `https://${owner.toLowerCase()}.github.io/${repo}`;
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "https://kalvabhavik.github.io/portfolio";
}
