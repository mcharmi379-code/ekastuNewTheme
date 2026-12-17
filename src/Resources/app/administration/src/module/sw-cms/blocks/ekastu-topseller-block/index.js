Shopware.Component.register('sw-cms-block-ekastu-topseller-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-topseller-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-topseller-block',
    label: 'EKASTU Top-Seller Block',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-topseller-block',
    previewComponent: 'sw-cms-preview-ekastu-topseller-block',
    defaultConfig: {
        marginBottom: '0px',
        marginTop: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        sizingMode: 'full_width',
    },
    slots: {
        content: 'ekastu-topseller',
    },
});
