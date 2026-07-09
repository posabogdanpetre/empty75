// TODO: Replace MOCK_DATA with a real API call.
// See the TODO block below the handler for endpoint details.
const MOCK_DATA = [
    {
        name: 'Pantofi alergare barbati Hoka Clifton PRO',
        price: 'De la 885,00 Lei',
        category: 'Pantofi alergare',
        image_url: 'https://media.sportguru.ro/media/catalog/product/1/1/1176510-vft_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
    },
    {
        name: 'Pantofi alergare trail barbati NNormal Cadí FW 2026',
        price: 'De la 795,00 Lei',
        category: 'Pantofi alergare',
        image_url: 'https://media.sportguru.ro/media/catalog/product/n/s/ns4cd1m-0016_1.jpg?width=304&height=219&store=default&image-type=small_image',
    },
    {
        name: 'Pantofi alergare dama Adidas Adizero Evo SL FW 2026',
        price: 'De la 750,00 Lei',
        category: 'Pantofi alergare',
        image_url: 'https://media.sportguru.ro/media/catalog/product/k/i/ki4794_b2b012_plp_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
    },
    {
        name: 'Ceas Garmin Forerunner 170 Music',
        price: 'De la 1.789,00 Lei',
        category: 'Ceasuri sport',
        image_url: 'https://media.sportguru.ro/media/catalog/product/0/1/010-03920-11_1__1.jpg?width=304&height=219&store=default&image-type=small_image',
    },
    {
        name: 'Ceas Huawei Watch Fit 5 Pro',
        price: 'De la 1.399,00 Lei',
        category: 'Ceasuri sport',
        image_url: 'https://media.sportguru.ro/media/catalog/product/f/i/fit_5_pro_orange_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
    },
    {
        name: 'Ceas Garmin Quatix 8 Pro AMOLED - 47 mm',
        price: 'De la 5.899,00 Lei',
        category: 'Ceasuri sport',
        image_url: 'https://media.sportguru.ro/media/catalog/product/c/1/c18cd661-b6b1-4283-9792-5512d4e8b8b7_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
    },
]

module.exports = async ({ query = '', category = '' }) => {
    const q = typeof query === 'string' ? query.trim().toLowerCase() : ''
    const cat = typeof category === 'string' ? category.trim().toLowerCase() : ''

    const results = MOCK_DATA.filter((item) => {
        if (cat && item.category.toLowerCase() !== cat) return false
        if (q && !item.name.toLowerCase().includes(q)) return false
        return true
    })

    const criteria = [
        query ? `"${query}"` : null,
        category ? `category "${category}"` : null,
    ].filter(Boolean).join(' in ')

    const summary = results.length === 0
        ? `No products found${criteria ? ` for ${criteria}` : ''}.`
        : `Found ${results.length} product${results.length === 1 ? '' : 's'}${criteria ? ` matching ${criteria}` : ''}.`

    return {
        content: [{ type: 'text', text: summary }],
        // structuredContent.products — derived from action name "search_products" (bare array outputSchema rule)
        structuredContent: { products: results },
    }
}

/*
 * TODO: Replace MOCK_DATA with a real API call.
 *
 * Suggested endpoint pattern (update based on actual site API):
 *   GET ${process.env.API_BASE_URL}/products?q=${query}&category=${category}
 *
 * Environment variables to configure:
 *   API_BASE_URL   Base URL of the website's API
 *   API_KEY        API key if required (add to .env and app.config.yaml)
 *
 * Authentication: check the website's developer docs or network requests
 *   captured during browsing for the correct auth header pattern.
 *
 * Example fetch:
 *   const res = await fetch(
 *     `${process.env.API_BASE_URL}/products?q=${encodeURIComponent(query)}`,
 *     { headers: { 'Authorization': `Bearer ${process.env.API_KEY}` } }
 *   )
 *   if (!res.ok) throw new Error(`API error: ${res.status}`)
 *   return await res.json()
 */
