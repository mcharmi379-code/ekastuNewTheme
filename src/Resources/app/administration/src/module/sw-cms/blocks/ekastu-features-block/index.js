Shopware.Component.register('sw-cms-block-ekastu-features-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-features-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-features-block',
    label: 'EKASTU Features Block',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-features-block',
    previewComponent: 'sw-cms-preview-ekastu-features-block',
    defaultConfig: {
        marginBottom: '0px',
        marginTop: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        sizingMode: 'full_width',
    },
    slots: {
        content: 'ekastu-features',
    },
});
