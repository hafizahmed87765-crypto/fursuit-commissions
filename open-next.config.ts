import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// shortcut: no incremental cache, so hourly-revalidated pages keep build-time data until the next deploy; add the R2 cache if that matters.
export default defineCloudflareConfig();
