Shopware.Component.register('sw-cms-block-ekastu-categories-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-categories-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-categories-block',
    label: 'EKASTU Categories Block',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-categories-block',
    previewComponent: 'sw-cms-preview-ekastu-categories-block',
    defaultConfig: {
        marginBottom: '0px',
        marginTop: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        sizingMode: 'full_width',
    },
    slots: {
        content: 'ekastu-categories',
    },
});
