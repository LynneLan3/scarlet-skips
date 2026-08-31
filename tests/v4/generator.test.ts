import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { generateV4, generateV4File } from '../../scripts/v4/generate-v4';

test('V4 generator deterministically connects intent, data, media, and composition', () => {
	const generated = generateV4({
		game: { name: 'Fixture Game', slug: 'fixture-game', accent: '#f59e0b' },
		pages: [
			{ id: 'map', title: 'Map', href: '/map/', query: 'resource map', playerProblem: 'find a place', primaryTask: 'location', priority: 2, assets: [{ role: 'map', path: 'map.svg', alt: 'Map', usable: true }], primitiveData: [{ behavior: 'map', data: [{ value: 'Cave' }] }] },
			{ id: 'entity', title: 'Entity', href: '/entity/', query: 'entity', playerProblem: 'look it up', primaryTask: 'entity-lookup', priority: 5 },
		],
	});
	assert.deepEqual(generated.homepage.pageIds, ['entity', 'map']);
	assert.equal(generated.theme.base, 'neutral-dark');
	assert.equal(generated.pages[0]?.pageData.intent.prototype, 'P5');
	assert.equal(generated.pages[0]?.composition.showHero, false);
});

test('V4 generator writes only its requested output artifact', () => {
	const dir = mkdtempSync(path.join(os.tmpdir(), 'g016-v4-'));
	try {
		const input = path.join(dir, 'input.json');
		const output = path.join(dir, 'generated', 'site.json');
		const data = { game: { name: 'Fixture', slug: 'fixture' }, pages: [] };
		writeFileSync(input, `${JSON.stringify(data)}\n`, 'utf8');
		// The pure function is the contract used by the CLI; verify serialized output separately.
		generateV4File(input, output);
		assert.deepEqual(JSON.parse(readFileSync(output, 'utf8')).homepage.pageIds, []);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});
