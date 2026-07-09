const handler = require('../../actions/search-products/index.js')

describe('search_products handler', () => {
    test('content is an array of text blocks', async () => {
        const out = await handler({ query: 'Hoka' })
        expect(out).toHaveProperty('content')
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) })
    })

    test('"Show me some running shoes from SportGuru" returns products', async () => {
        const out = await handler({ query: 'alergare' })
        expect(out.content[0].text.length).toBeGreaterThan(0)
        expect(out.structuredContent.products.length).toBeGreaterThan(0)
    })

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({ query: 'Garmin' })
        expect(typeof out.structuredContent).toBe('object')
        expect(Array.isArray(out.structuredContent)).toBe(false)
        expect(Array.isArray(out.structuredContent.products)).toBe(true)
    })

    test('returns all products when no filters are provided', async () => {
        const out = await handler({})
        expect(out.structuredContent.products.length).toBe(6)
    })

    test('filters by category', async () => {
        const out = await handler({ category: 'Ceasuri sport' })
        const products = out.structuredContent.products
        expect(products.length).toBeGreaterThan(0)
        expect(products.every((p) => p.category === 'Ceasuri sport')).toBe(true)
    })

    test('query with no matches returns empty products and a "No products" message', async () => {
        const out = await handler({ query: 'nonexistent-brand-xyz' })
        expect(out.structuredContent.products).toEqual([])
        expect(out.content[0].text).toMatch(/no products/i)
    })
})
