Shopware.Component.register('sw-cms-el-ekastu-hero', () => import('./component'));
Shopware.Component.register('sw-cms-el-config-ekastu-hero', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-hero', () => import('./preview'));

const MEDIA_FIELDS = ['mainImage'];

/**
 * Loads the media entities for the image fields whenever the CMS page is (re)loaded,
 * e.g. after saving. Field names are listed explicitly so slots saved before the
 * `entity` key was added to the config still get their media resolved.
 */
function collectHeroMedia(elem) {
    const criteriaList = {};

    MEDIA_FIELDS.forEach((field) => {
        const fieldConfig = elem.config?.[field];
        if (!fieldConfig || fieldConfig.source !== 'static' || !fieldConfig.value) {
            return;
        }

        const criteria = new Shopware.Data.Criteria(1, 25);
        criteria.setIds([fieldConfig.value]);

        criteriaList[`entity-media-ekastu-hero-${field}`] = {
            value: [fieldConfig.value],
            key: field,
            name: 'media',
            searchCriteria: criteria,
            context: { ...Shopware.Context.api, inheritance: true },
        };
    });

    return criteriaList;
}

function enrichHeroMedia(elem, data) {
    if (!elem.data || Array.isArray(elem.data)) {
        elem.data = {};
    }

    MEDIA_FIELDS.forEach((field) => {
        const mediaId = elem.config?.[field]?.value;
        const collection = data?.[`entity-media-ekastu-hero-${field}`];
        if (!mediaId || !collection) {
            return;
        }

        const media = collection.get(mediaId);
        if (media) {
            elem.data[field] = media;
        }
    });
}

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-hero',
    label: 'EKASTU Hero',
    component: 'sw-cms-el-ekastu-hero',
    configComponent: 'sw-cms-el-config-ekastu-hero',
    previewComponent: 'sw-cms-el-preview-ekastu-hero',
    collect: collectHeroMedia,
    enrich: enrichHeroMedia,
    defaultConfig: {
        backgroundColor: {
            source: 'static',
            // empty = use the theme config colour
            value: '',
        },
        subheading: {
            source: 'static',
            value: 'SCHUTZ, DER MITGEHT',
        },
        heading: {
            source: 'static',
            value: 'Sicherheit ist mehr als Ausrüstung.',
        },
        buttonBgColor: {
            source: 'static',
            // empty = use the theme config colour
            value: '',
        },
        buttonTextColor: {
            source: 'static',
            // empty = use the theme config colour
            value: '',
        },
        buttonLabel: {
            source: 'static',
            value: 'Produkte entdecken',
        },
        buttonUrl: {
            source: 'static',
            value: '',
        },
        buttonNewTab: {
            source: 'static',
            value: false,
        },
        expertiseSubheading: {
            source: 'static',
            value: '90+ YEARS OF EXPERTISE',
        },
        pointer1Title: {
            source: 'static',
            value: 'DIN EN',
        },
        pointer1Text: {
            source: 'static',
            value: 'EN 149 / EN 166',
        },
        pointer2Title: {
            source: 'static',
            value: 'ISO 18889',
        },
        pointer2Text: {
            source: 'static',
            value: 'Hand protection',
        },
        pointer3Title: {
            source: 'static',
            value: 'BVL',
        },
        pointer3Text: {
            source: 'static',
            value: 'Directive compliant',
        },
        mainImage: {
            source: 'static',
            value: null,
            entity: {
                name: 'media',
            },
        },
    },
});
