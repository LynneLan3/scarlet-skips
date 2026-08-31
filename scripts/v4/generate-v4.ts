import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createPageData, type PageDataInput } from '../../src/v4/page-data-contract';
import { composePage } from '../../src/v4/page-composer';
import { resolveIntent } from '../../src/v4/intent-resolver';
import { bindTaskMedia } from '../../src/v4/media-binding';
import type { PageFact, PageEvidence, PageFreshness, LegacyPrimitivePayload, PrimitiveInstance, PageAssetCandidate } from '../../src/v4/page-data-contract';
import type { PlayerTask, ResolverEvidence } from '../../src/v4/intent-contract';
import { createV4Theme, type V4Theme } from '../../src/v4/visual-system';
import type { V4Navigation } from '../../src/v4/navigation';

export interface V4InputPage {
	id: string;
	title: string;
	href: string;
	query: string;
	playerProblem: string;
	primaryTask?: PlayerTask;
	resolverEvidence?: ResolverEvidence;
	primitiveSupport?: Readonly<Record<string, 'available'|'unresolved'|'unsupported'>>;
	priority?: number;
	facts?: readonly PageFact[];
	evidence?: readonly PageEvidence[];
	freshness?: PageFreshness;
	assets?: readonly PageAssetCandidate[];
	primitiveData?: readonly (PrimitiveInstance|LegacyPrimitivePayload)[];
}

export interface V4SiteInput {
	game: { name: string; slug: string; accent?: string; accentForeground?: string };
	navigation?: V4Navigation;
	pages: readonly V4InputPage[];
}

export interface V4GeneratedPage {
	id: string;
	title: string;
	href: string;
	pageData: ReturnType<typeof createPageData>;
	composition: ReturnType<typeof composePage>;
}

export interface V4GeneratedSite {
	game: V4SiteInput['game'];
	theme: V4Theme;
	navigation: V4Navigation;
	homepage: { pageIds: readonly string[] };
	pages: readonly V4GeneratedPage[];
}

export function generateV4(input: V4SiteInput): V4GeneratedSite {
	const pages = input.pages.map((page) => {
		const intent = resolveIntent({
			query: page.query,
			playerProblem: page.playerProblem,
			primaryTask: page.primaryTask,
			evidence: page.resolverEvidence,
			priority: page.priority,
		});
		const media = bindTaskMedia(intent.primaryTask, page.assets ?? []);
		const pageDataInput: PageDataInput = {
			intent,
			facts: page.facts,
			evidence: page.evidence,
			freshness: page.freshness,
			assets: media.assets,
			primitiveData: page.primitiveData,
				primitiveSupport: { ...media.primitiveSupport, ...page.primitiveSupport },
		};
		const pageData = createPageData(pageDataInput);
		return { id: page.id, title: page.title, href: page.href, pageData, composition: composePage(pageData) };
	});
	return {
		game: input.game,
		theme: createV4Theme(input.game.accent, input.game.accentForeground),
		navigation: input.navigation ?? { primary: [] },
		homepage: { pageIds: [...pages].sort((a, b) => b.pageData.intent.priority - a.pageData.intent.priority || a.id.localeCompare(b.id)).map((page) => page.id) },
		pages,
	};
}

export function generateV4File(inputPath: string, outputPath: string): V4GeneratedSite {
	const input = JSON.parse(readFileSync(inputPath, 'utf8')) as V4SiteInput;
	const output = generateV4(input);
	mkdirSync(path.dirname(outputPath), { recursive: true });
	writeFileSync(outputPath, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
	return output;
}

if (process.argv[1]?.endsWith('generate-v4.ts')) {
	const [, , inputPath, outputPath] = process.argv;
	if (!inputPath || !outputPath) throw new Error('Usage: tsx scripts/v4/generate-v4.ts <input.json> <output.json>');
	generateV4File(inputPath, outputPath);
}
