Shopware.Component.register('sw-cms-block-ekastu-gallery-buybox-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-gallery-buybox-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-gallery-buybox-block',
    label: 'EKASTU Gallery, Buy Box & Highlights',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-gallery-buybox-block',
    previewComponent: 'sw-cms-preview-ekastu-gallery-buybox-block',
    defaultConfig: {
        marginBottom: '20px',
        marginTop: '20px',
        marginLeft: null,
        marginRight: null,
        sizingMode: 'boxed',
    },
    slots: {
        left: 'image-gallery',
        right: 'buy-box',
        highlights: 'ekastu-features',
    },
});
