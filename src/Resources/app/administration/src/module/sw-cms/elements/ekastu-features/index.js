Shopware.Component.register('sw-cms-el-ekastu-features', () => import('./component'));
Shopware.Component.register('sw-cms-el-config-ekastu-features', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-features', () => import('./preview'));

const ICON_MEDIA_KEY = 'entity-media-ekastu-features-icons';

function getIconMediaIds(elem) {
    const cards = elem.config?.cards?.value;
    if (!Array.isArray(cards)) {
        return [];
    }

    return [...new Set(cards.map((card) => card?.iconMediaId).filter(Boolean))];
}

/**
 * Loads the uploaded card icons whenever the CMS page is (re)loaded, e.g. after saving.
 */
function collectFeatureMedia(elem) {
    const mediaIds = getIconMediaIds(elem);
    if (mediaIds.length < 1) {
        return {};
    }

    const criteria = new Shopware.Data.Criteria(1, 25);
    criteria.setIds(mediaIds);

    return {
        [ICON_MEDIA_KEY]: {
            value: mediaIds,
            key: 'cards',
            name: 'media',
            searchCriteria: criteria,
            context: { ...Shopware.Context.api, inheritance: true },
        },
    };
}

function enrichFeatureMedia(elem, data) {
    if (!elem.data || Array.isArray(elem.data)) {
        elem.data = {};
    }

    const collection = data?.[ICON_MEDIA_KEY];
    const cardMedia = {};

    if (collection) {
        getIconMediaIds(elem).forEach((mediaId) => {
            const media = collection.get(mediaId);
            if (media) {
                cardMedia[mediaId] = media;
            }
        });
    }

    elem.data.cardMedia = cardMedia;
}

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-features',
    label: 'EKASTU Features',
    component: 'sw-cms-el-ekastu-features',
    configComponent: 'sw-cms-el-config-ekastu-features',
    previewComponent: 'sw-cms-el-preview-ekastu-features',
    collect: collectFeatureMedia,
    enrich: enrichFeatureMedia,
    defaultConfig: {
        heading: {
            source: 'static',
            value: 'Schutz gemacht für Profis',
        },
        bodyText: {
            source: 'static',
            value: 'Wir kombinieren 90 Jahre Erfahrung mit modernster Technologie für Ihre Sicherheit.',
        },
        cardsPerRow: {
            source: 'static',
            value: 5,
        },
        // Must stay EMPTY: Shopware core deep-merges saved slot configs onto the
        // defaultConfig when a page loads, and lodash merges arrays by index.
        // Default cards here would re-appear after removing cards and saving.
        // Starter cards for newly dropped elements come from DEFAULT_CARDS.
        cards: {
            source: 'static',
            value: [],
        },
    },
});
