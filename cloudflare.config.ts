import { defineConfig } from "cf/config";

export default defineConfig({
	accountId: "599228840df452ef6b4df93a2b67c0ee",
	worker: {
		name: "tuweb",
		compatibilityDate: "2026-10-01",
		assets: {
			notFoundHandling: "404-page",
		},
		domains: [
			"tuweb.dev",
			"www.tuweb.dev",
		],
	},
});
