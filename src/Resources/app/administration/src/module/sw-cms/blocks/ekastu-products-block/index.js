Shopware.Component.register('sw-cms-block-ekastu-products-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-products-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-products-block',
    label: 'EKASTU Category Products Block',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-products-block',
    previewComponent: 'sw-cms-preview-ekastu-products-block',
    defaultConfig: {
        marginBottom: '0px',
        marginTop: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        sizingMode: 'full_width',
    },
    slots: {
        content: 'ekastu-products',
    },
});
