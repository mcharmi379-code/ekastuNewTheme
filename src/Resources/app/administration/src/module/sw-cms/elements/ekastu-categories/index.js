Shopware.Component.register('sw-cms-el-ekastu-categories', () => import('./component'));
Shopware.Component.register('sw-cms-el-config-ekastu-categories', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-categories', () => import('./preview'));

const CATEGORY_KEY = 'entity-category-ekastu-categories';

function getCategoryIds(elem) {
    const ids = elem.config?.categories?.value;

    return Array.isArray(ids) ? ids.filter(Boolean) : [];
}

/**
 * Loads the selected categories (with their images) whenever the CMS page
 * is (re)loaded, e.g. after saving.
 */
function collectCategories(elem) {
    const ids = getCategoryIds(elem);
    if (ids.length < 1) {
        return {};
    }

    const criteria = new Shopware.Data.Criteria(1, ids.length);
    criteria.setIds(ids);
    criteria.addAssociation('media');

    return {
        [CATEGORY_KEY]: {
            value: ids,
            key: 'categories',
            name: 'category',
            searchCriteria: criteria,
            context: { ...Shopware.Context.api, inheritance: true },
        },
    };
}

function enrichCategories(elem, data) {
    if (!elem.data || Array.isArray(elem.data)) {
        elem.data = {};
    }

    const collection = data?.[CATEGORY_KEY];

    // keep the order chosen in the element settings
    elem.data.categories = collection
        ? getCategoryIds(elem).map((id) => collection.get(id)).filter(Boolean)
        : [];
}

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-categories',
    label: 'EKASTU Categories',
    component: 'sw-cms-el-ekastu-categories',
    configComponent: 'sw-cms-el-config-ekastu-categories',
    previewComponent: 'sw-cms-el-preview-ekastu-categories',
    collect: collectCategories,
    enrich: enrichCategories,
    defaultConfig: {
        heading: {
            source: 'static',
            value: 'Nach Kategorie einkaufen',
        },
        // Category ids in display order. Must stay an EMPTY array here:
        // Shopware merges saved configs onto defaultConfig by array index.
        categories: {
            source: 'static',
            value: [],
        },
        cardsPerRowDesktop: {
            source: 'static',
            value: 6,
        },
        cardsPerRowTablet: {
            source: 'static',
            value: 3,
        },
        cardsPerRowMobile: {
            source: 'static',
            value: 2,
        },
    },
});
