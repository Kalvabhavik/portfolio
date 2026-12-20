export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "").replace(
  /\/+$/,
  ""
);

/**
 * Prefixes root-relative public asset paths with BASE_PATH when deployed under
 * a subpath (e.g., GitHub Pages' /portfolio/). No-op on Vercel and localhost.
 */
export function withBasePath(path: string): string {
  if (!BASE_PATH || !path.startsWith("/")) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}

/**
 * Resolves the canonical public origin for metadata, sitemap.xml, and robots.txt.
 * Prioritizes explicit NEXT_PUBLIC_SITE_URL, then GitHub Actions / Vercel URLs.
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

  return "http://localhost:3000";
}
