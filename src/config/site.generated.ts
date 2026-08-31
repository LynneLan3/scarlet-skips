/**
 * This file is generated from site-spec.yaml.
 * Do not edit directly.
 * Run npm run site:generate instead.
 */
import type { GameConfig } from './game-types';

export const siteConfig: GameConfig = {
	name: "Scarlet Skips",
	shortName: "Scarlet Skips",
	title: "Scarlet Skips Wiki",
	description: "Starter wiki shell for Scarlet Skips.",
	tagline: "Source-reviewed game information, to be filled from upstream evidence.",
	siteUrl: "https://scarlet-skips.vercel.app/",
	siteMode: "standalone",
	hubPath: "/",
	hubTitle: "Scarlet Skips Wiki",
	locale: "en",
	releaseStatus: "unknown",
	releaseDate: "unknown",
	developer: "Unknown",
	publisher: "Unknown",
	platforms: ["Unknown"],
	runtimeCompatibility: {
		generatorContract: "2.1.0",
		experienceRenderer: "2.1.0",
		pageSchema: "2.1.0",
		navigationShell: "2.1.0",
		guideLibrary: "2.1.0",
		articleContract: "2.1.0",
		fingerprint: "generatorContract=2.1.0|experienceRenderer=2.1.0|pageSchema=2.1.0|navigationShell=2.1.0|guideLibrary=2.1.0|articleContract=2.1.0",
	},
	accentColor: "#d79b16",
	accentForeground: "#111111",
	heroAlt: "Scarlet Skips",
	heroPosition: "center",
	disclaimer: "Content requires source review before production.",
	portal: {
		primaryCta: {
			label: "Getting Started",
			href: "/getting-started/",
		},
		showRecentlyUpdated: true,
		maxRecent: 3,
	},
	categories: [
		{
			id: "starter",
			label: "Getting Started",
			description: "Starter navigation; source-backed content is pending.",
			icon: "rocket",
			order: 1,
		},
	],
	pages: [
		{
			id: "getting-started",
			pageType: "how-to",
			sections: [
			],
			slug: "getting-started",
			role: "core",
			assetType: "article",
			intents: ["getting-started"],
			relations: [
			],
			sources: [
			],
			evidence: [
			],
		},
	],
};
