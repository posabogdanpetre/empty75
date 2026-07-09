// TODO: Replace MOCK_DATA with a real API call.
// See the TODO block below the handler for endpoint details.
const MOCK_DATA = [
    { name: 'SportGuru Unirii', address: 'Bulevardul Unirii nr. 69, Bucuresti', phone: '0374 050 029', hours: 'Luni-Vineri: 10:00-20:00, Sambata: 10:00-17:00' },
    { name: 'SportGuru Pipera', address: 'Soseaua Pipera nr. 44, Bucuresti', phone: '0374 992 999', hours: 'Luni-Vineri: 10:00-19:00, Sambata: 10:00-17:00' },
    { name: 'SportGuru Plaza Romania', address: 'Bd. Timisoara 26, Plaza Romania, Bucuresti', phone: '0374 056 900', hours: 'Luni-Duminica: 10:00-22:00' },
    { name: 'SportGuru Baneasa', address: 'Sos. Bucuresti-Ploiesti 42D, Baneasa Shopping City, Bucuresti', phone: '0374 024 024', hours: 'Luni-Duminica: 10:00-22:00' },
    { name: 'SportGuru Cluj', address: 'Strada Ploiesti nr. 39-45, Cluj', phone: '0374 027 028', hours: 'Luni-Vineri: 10:00-19:00, Sambata: 09:00-16:00' },
    { name: 'SportGuru Brasov', address: 'Str. Zaharia Stancu 1, Street Coresi, Brasov', phone: '0374 800 300', hours: 'Luni-Vineri: 10:00-21:00, Sambata-Duminica: 10:00-20:00' },
    { name: 'SportGuru Timisoara', address: 'Pta Consiliul Europei 2, Iulius Mall, Timisoara', phone: '0374 670 000', hours: 'Luni-Duminica: 10:00-22:00' },
    { name: 'SportGuru Iasi', address: 'Palas Shopping Street, Strada Palat nr. 3C, Cladire E3, Iasi', phone: '0374 026 026', hours: 'Luni-Vineri: 10:00-20:00, Sambata: 10:00-18:00' }
];

module.exports = async ({ address = '' }) => {
    const query = typeof address === 'string' ? address.trim().toLowerCase() : '';

    const stores = query
        ? MOCK_DATA.filter((store) => store.address.toLowerCase().includes(query)
            || store.name.toLowerCase().includes(query))
        : MOCK_DATA;

    let summary;
    if (query) {
        summary = stores.length > 0
            ? `Found ${stores.length} SportGuru store${stores.length === 1 ? '' : 's'} matching "${address}".`
            : `No SportGuru stores found matching "${address}".`;
    } else {
        summary = `Found ${stores.length} SportGuru store locations.`;
    }

    return {
        content: [{ type: 'text', text: summary }],
        // structuredContent.stores — derived from action name "find_store" (bare array outputSchema rule)
        structuredContent: { stores }
    };
};

/*
 * TODO: Replace MOCK_DATA with a real API call.
 *
 * Suggested endpoint pattern (update based on actual site API):
 *   GET ${process.env.API_BASE_URL}/stores?address=${address}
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
 *     `${process.env.API_BASE_URL}/stores?address=${encodeURIComponent(address)}`,
 *     { headers: { 'Authorization': `Bearer ${process.env.API_KEY}` } }
 *   )
 *   if (!res.ok) throw new Error(`API error: ${res.status}`)
 *   return await res.json()
 */
