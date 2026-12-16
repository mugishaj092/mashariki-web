import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// No page is revalidated after the build, so prerendered pages are served from static assets.
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
