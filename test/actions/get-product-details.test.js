const handler = require('../../actions/get-product-details/index.js');

describe('get_product_details handler', () => {
    test('content is an array of text blocks', async () => {
        const out = await handler({ name: 'Ceas Garmin Forerunner 170 Music' });
        expect(Array.isArray(out.content)).toBe(true);
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) });
    });

    test('"Tell me more about the Garmin Forerunner 170 Music" returns product details', async () => {
        const out = await handler({ name: 'Ceas Garmin Forerunner 170 Music' });
        expect(out.content[0].text.length).toBeGreaterThan(0);
        expect(out.content[0].text).toMatch(/Garmin Forerunner 170 Music/);
        expect(out.structuredContent).toBeTruthy();
        expect(out.structuredContent.name).toBe('Ceas Garmin Forerunner 170 Music');
        expect(out.structuredContent.price).toBe('De la 1.789,00 Lei');
        expect(out.structuredContent.category).toBe('Ceasuri sport');
    });

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({ name: 'Ceas Garmin Forerunner 170 Music' });
        expect(typeof out.structuredContent).toBe('object');
        expect(Array.isArray(out.structuredContent)).toBe(false);
    });

    test('partial name match resolves to a product', async () => {
        const out = await handler({ name: 'Forerunner 170' });
        expect(out.structuredContent.name).toBe('Ceas Garmin Forerunner 170 Music');
    });

    test('returns error message when required arg is missing', async () => {
        const out = await handler({});
        expect(out.content[0].text).toMatch(/name|provide/i);
        expect(out.structuredContent).toBeUndefined();
    });

    test('unknown product returns not-found message and no structuredContent', async () => {
        const out = await handler({ name: 'Nonexistent Gadget 9000' });
        expect(out.content[0].text).toMatch(/no product found|not found/i);
        expect(out.structuredContent).toBeUndefined();
    });
});
