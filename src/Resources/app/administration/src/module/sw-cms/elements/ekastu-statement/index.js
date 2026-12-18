Shopware.Component.register('sw-cms-el-ekastu-statement', () => import('./component'));
Shopware.Component.register('sw-cms-el-config-ekastu-statement', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-statement', () => import('./preview'));

const MEDIA_FIELDS = ['iconMedia'];

/**
 * Loads the icon image whenever the CMS page is (re)loaded, e.g. after saving.
 */
function collectStatementMedia(elem) {
    const criteriaList = {};

    MEDIA_FIELDS.forEach((field) => {
        const fieldConfig = elem.config?.[field];
        if (!fieldConfig || fieldConfig.source !== 'static' || !fieldConfig.value) {
            return;
        }

        const criteria = new Shopware.Data.Criteria(1, 25);
        criteria.setIds([fieldConfig.value]);

        criteriaList[`entity-media-ekastu-statement-${field}`] = {
            value: [fieldConfig.value],
            key: field,
            name: 'media',
            searchCriteria: criteria,
            context: { ...Shopware.Context.api, inheritance: true },
        };
    });

    return criteriaList;
}

function enrichStatementMedia(elem, data) {
    if (!elem.data || Array.isArray(elem.data)) {
        elem.data = {};
    }

    MEDIA_FIELDS.forEach((field) => {
        const mediaId = elem.config?.[field]?.value;
        const collection = data?.[`entity-media-ekastu-statement-${field}`];
        const media = mediaId && collection ? collection.get(mediaId) : null;

        if (media) {
            elem.data[field] = media;
        }
    });
}

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-statement',
    label: 'EKASTU Statement',
    component: 'sw-cms-el-ekastu-statement',
    configComponent: 'sw-cms-el-config-ekastu-statement',
    previewComponent: 'sw-cms-el-preview-ekastu-statement',
    collect: collectStatementMedia,
    enrich: enrichStatementMedia,
    defaultConfig: {
        iconMedia: {
            source: 'static',
            value: null,
            entity: {
                name: 'media',
            },
        },
        heading: {
            source: 'static',
            value: 'Wir verkaufen alle Arten von Sicherheitsausrüstung',
        },
        bodyText: {
            source: 'static',
            value: 'Von Atemschutz bis Erste Hilfe – wir bieten hochwertige Schutzausrüstung für jede Umgebung.',
        },
        // empty = theme primary colour
        backgroundColor: {
            source: 'static',
            value: '',
        },
        // empty = theme primary button text colour (white)
        textColor: {
            source: 'static',
            value: '',
        },
    },
});
