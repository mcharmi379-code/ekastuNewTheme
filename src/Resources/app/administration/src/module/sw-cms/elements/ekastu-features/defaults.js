/**
 * Starter cards for a newly dropped EKASTU Features element.
 * Each card: { id, iconMediaId, title, text }.
 * Without an uploaded icon the storefront shows a default shield icon.
 */
export const DEFAULT_CARDS = [
    {
        title: 'Geprüfte Qualitätsfertigung',
        text: 'Strenge Qualitätskontrollen in jeder Produktionsphase garantieren Ihre Sicherheit ohne Kompromisse.',
    },
    {
        title: 'Innovative Produkte',
        text: 'Modernste Technologien und Materialien für den bestmöglichen Schutz.',
    },
    {
        title: 'Für Profis gemacht',
        text: 'Entwickelt für alle, die im täglichen Einsatz nur das Beste erwarten.',
    },
    {
        title: 'Schneller, freundlicher Kundenservice',
        text: 'Unser engagiertes Team hilft Ihnen jederzeit bei Fragen oder Anliegen.',
    },
    {
        title: 'Heute bestellt, morgen geliefert',
        text: 'Blitzschnelle Lieferung Ihrer Sicherheitsausrüstung – genau dann, wenn Sie sie brauchen.',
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
