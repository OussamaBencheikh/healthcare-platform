const LOCAL_SITE_URL = "http://localhost:3000";

export function getSiteUrl(
  environment = process.env.NODE_ENV,
  configuredUrl:
    | string
    | null
    | undefined = process.env.NEXT_PUBLIC_SITE_URL,
): string {
  const normalizedConfiguredUrl = configuredUrl?.trim();

  if (!normalizedConfiguredUrl) {
    if (environment === "production") {
      throw new Error(
        "NEXT_PUBLIC_SITE_URL is required and must use HTTPS for production.",
      );
    }

    return LOCAL_SITE_URL;
  }

  let url: URL;

  try {
    url = new URL(normalizedConfiguredUrl);
  } catch {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an absolute HTTP or HTTPS URL.",
    );
  }

  if (
    (url.protocol !== "http:" && url.protocol !== "https:") ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an absolute HTTP or HTTPS origin without credentials, a query or a fragment.",
    );
  }

  if (environment === "production" && url.protocol !== "https:") {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must use HTTPS for a production deployment.",
    );
  }

  return url.toString().replace(/\/$/, "");
}
