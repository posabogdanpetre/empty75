// TODO: Replace MOCK_DATA with a real API call.
// See the TODO block below the handler for endpoint details.
const MOCK_DATA = [
    {
        name: 'Pantofi alergare barbati Hoka Clifton PRO',
        description: "Men's road running shoe from Hoka's Clifton line.",
        image_url: 'https://media.sportguru.ro/media/catalog/product/1/1/1176510-vft_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'De la 885,00 Lei',
        category: 'Pantofi alergare'
    },
    {
        name: 'Pantofi alergare trail barbati NNormal Cadí FW 2026',
        description: "Men's trail running shoe built for accidental terrain.",
        image_url: 'https://media.sportguru.ro/media/catalog/product/n/s/ns4cd1m-0016_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'De la 795,00 Lei',
        category: 'Pantofi alergare'
    },
    {
        name: 'Pantofi alergare dama Adidas Adizero Evo SL FW 2026',
        description: "Women's lightweight road running shoe from Adidas Adizero.",
        image_url: 'https://media.sportguru.ro/media/catalog/product/k/i/ki4794_b2b012_plp_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'De la 750,00 Lei',
        category: 'Pantofi alergare'
    },
    {
        name: 'Ceas Garmin Forerunner 170 Music',
        description: 'GPS running smartwatch with onboard music storage.',
        image_url: 'https://media.sportguru.ro/media/catalog/product/0/1/010-03920-11_1__1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'De la 1.789,00 Lei',
        category: 'Ceasuri sport'
    },
    {
        name: 'Ceas Huawei Watch Fit 5 Pro',
        description: 'Fitness smartwatch with GPS and activity tracking.',
        image_url: 'https://media.sportguru.ro/media/catalog/product/f/i/fit_5_pro_orange_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'De la 1.399,00 Lei',
        category: 'Ceasuri sport'
    },
    {
        name: 'Ceas Garmin Quatix 8 Pro AMOLED - 47 mm',
        description: 'Premium multisport GPS smartwatch with AMOLED display.',
        image_url: 'https://media.sportguru.ro/media/catalog/product/c/1/c18cd661-b6b1-4283-9792-5512d4e8b8b7_1_1.jpg?width=304&height=219&store=default&image-type=small_image',
        price: 'De la 5.899,00 Lei',
        category: 'Ceasuri sport'
    }
];

module.exports = async ({ name = '' }) => {
    if (!name || typeof name !== 'string' || !name.trim()) {
        return {
            content: [{ type: 'text', text: 'Please provide a product name to retrieve details for.' }]
        };
    }

    const query = name.trim().toLowerCase();
    let item = MOCK_DATA.find((p) => p.name.toLowerCase() === query);
    if (!item) {
        item = MOCK_DATA.find((p) => p.name.toLowerCase().includes(query));
    }

    if (!item) {
        // Not found — return content only (no structuredContent) so the widget shows its empty state.
        return {
            content: [{ type: 'text', text: `No product found matching: ${name.trim()}` }]
        };
    }

    const summary = `${item.name} — ${item.description} Price: ${item.price}. Category: ${item.category}.`;

    return {
        content: [{ type: 'text', text: summary }],
        // structuredContent — flat single-object detail shape (widget reads sc directly, no wrapper key)
        structuredContent: { ...item }
    };
};

/*
 * TODO: Replace MOCK_DATA with a real API call.
 *
 * Suggested endpoint pattern (update based on actual site API):
 *   GET ${process.env.API_BASE_URL}/products?name=${encodeURIComponent(name)}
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
 *     `${process.env.API_BASE_URL}/products?name=${encodeURIComponent(name)}`,
 *     { headers: { 'Authorization': `Bearer ${process.env.API_KEY}` } }
 *   )
 *   if (!res.ok) throw new Error(`API error: ${res.status}`)
 *   return await res.json()
 */
