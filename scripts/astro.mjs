// Runs Astro with its telemetry off. A script rather than "NAME=1 astro ...", which Windows does not understand.
process.env.ASTRO_TELEMETRY_DISABLED = "1";
await import(new URL("../node_modules/astro/bin/astro.mjs", import.meta.url));
