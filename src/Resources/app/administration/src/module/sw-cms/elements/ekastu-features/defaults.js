/**
 * Starter cards for a newly dropped EKASTU Features element.
 * Each card: { id, iconMediaId, title, text }.
 * Without an uploaded icon the storefront shows a default shield icon.
 */
export const DEFAULT_CARDS = [
    {
        title: '90+',
        text: 'of expertise',
    },
    {
        title: 'DIN EN',
        text: 'EN 149 / EN 166',
    },
    {
        title: 'ISO 18889',
        text: 'Hand protection',
    },
    {
        title: 'BVL',
        text: 'Directive compliant',
    },
];

/**
 * Call BEFORE initElementConfig(): true when the element has no cards
 * config yet, i.e. it was just dropped onto the page. Elements loaded from
 * the database always have the key (Shopware merges the defaultConfig in).
 */
export function isNewFeaturesElement(element) {
    return !element?.config?.cards;
}

export function getDefaultCards() {
    return DEFAULT_CARDS.map((card) => ({
        id: Shopware.Utils.createId(),
        iconMediaId: null,
        ...card,
    }));
}
