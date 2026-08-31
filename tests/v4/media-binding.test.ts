import assert from 'node:assert/strict';
import test from 'node:test';
import { bindTaskMedia } from '../../src/v4/media-binding';

test('functional media is prioritized over decorative media', () => {
	const result = bindTaskMedia('location', [
		{ role: 'decorative', alt: 'Decorative art', usable: true },
		{ role: 'map', path: 'map.svg', alt: 'Reliable map', usable: true },
	]);
	assert.equal(result.assets[0]?.role, 'map');
	assert.equal(result.primitiveSupport.L02, 'available');
});

test('missing map media does not block location binding', () => {
	const result = bindTaskMedia('location', []);
	assert.equal(result.assets.length, 0);
	assert.equal(result.primitiveSupport.L02, 'unsupported');
	assert.equal(result.primitiveSupport.L03, 'unsupported');
});

test('entity assets bind only to their relevant task behavior', () => {
	assert.equal(bindTaskMedia('entity-lookup', [{ role: 'entity', alt: 'Entity', usable: true }]).primitiveSupport.E01, 'available');
});
