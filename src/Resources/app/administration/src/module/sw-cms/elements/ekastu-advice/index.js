Shopware.Component.register('sw-cms-el-ekastu-advice', () => import('./component'));
Shopware.Component.register('sw-cms-el-config-ekastu-advice', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-advice', () => import('./preview'));

const MEDIA_FIELDS = ['iconMedia'];

/**
 * Loads the icon image whenever the CMS page is (re)loaded, e.g. after saving.
 */
function collectAdviceMedia(elem) {
    const criteriaList = {};

    MEDIA_FIELDS.forEach((field) => {
        const fieldConfig = elem.config?.[field];
        if (!fieldConfig || fieldConfig.source !== 'static' || !fieldConfig.value) {
            return;
        }

        const criteria = new Shopware.Data.Criteria(1, 25);
        criteria.setIds([fieldConfig.value]);

        criteriaList[`entity-media-ekastu-advice-${field}`] = {
            value: [fieldConfig.value],
            key: field,
            name: 'media',
            searchCriteria: criteria,
            context: { ...Shopware.Context.api, inheritance: true },
        };
    });

    return criteriaList;
}

function enrichAdviceMedia(elem, data) {
    if (!elem.data || Array.isArray(elem.data)) {
        elem.data = {};
    }

    MEDIA_FIELDS.forEach((field) => {
        const mediaId = elem.config?.[field]?.value;
        const collection = data?.[`entity-media-ekastu-advice-${field}`];
        const media = mediaId && collection ? collection.get(mediaId) : null;

        if (media) {
            elem.data[field] = media;
        }
    });
}

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-advice',
    label: 'EKASTU Advice Banner',
    component: 'sw-cms-el-ekastu-advice',
    configComponent: 'sw-cms-el-config-ekastu-advice',
    previewComponent: 'sw-cms-el-preview-ekastu-advice',
    collect: collectAdviceMedia,
    enrich: enrichAdviceMedia,
    defaultConfig: {
        iconMedia: {
            source: 'static',
            value: null,
            entity: {
                name: 'media',
            },
        },
        bodyText: {
            source: 'static',
            value: 'Sie wissen nicht, wo Sie anfangen sollen?',
        },
        heading: {
            source: 'static',
            value: 'Hilfe bei der Auswahl?',
        },
        buttonLabel: {
            source: 'static',
            value: 'Experten fragen',
        },
        buttonUrl: {
            source: 'static',
            value: '',
        },
        buttonNewTab: {
            source: 'static',
            value: false,
        },
        sectionBackgroundColor: {
            source: 'static',
            value: '',
        },
        bannerBackgroundColor: {
            source: 'static',
            value: '',
        },
    },
});
