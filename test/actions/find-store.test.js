const handler = require('../../actions/find-store/index.js');

describe('find_store handler', () => {
    test('content is an array of text blocks', async () => {
        const out = await handler({ address: 'Cluj' });
        expect(out).toHaveProperty('content');
        expect(Array.isArray(out.content)).toBe(true);
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) });
    });

    test('"Where\'s the nearest SportGuru store in Cluj?" returns Cluj store', async () => {
        const out = await handler({ address: 'Cluj' });
        expect(out.structuredContent.stores.length).toBeGreaterThan(0);
        expect(out.structuredContent.stores.every((s) => /cluj/i.test(s.address))).toBe(true);
        expect(out.content[0].text.length).toBeGreaterThan(0);
    });

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({ address: 'Cluj' });
        expect(typeof out.structuredContent).toBe('object');
        expect(Array.isArray(out.structuredContent)).toBe(false);
        expect(Array.isArray(out.structuredContent.stores)).toBe(true);
    });

    test('no address returns all store locations', async () => {
        const out = await handler({});
        expect(out.structuredContent.stores.length).toBe(8);
        expect(out.content[0].text).toMatch(/8/);
    });

    test('non-matching city returns empty list with a hint', async () => {
        const out = await handler({ address: 'Constanta' });
        expect(out.structuredContent.stores.length).toBe(0);
        expect(out.content[0].text).toMatch(/no .*store|Constanta/i);
    });
});
