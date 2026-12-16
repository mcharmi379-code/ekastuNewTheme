Shopware.Component.register('sw-cms-block-ekastu-statement-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-statement-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-statement-block',
    label: 'EKASTU Statement Block',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-statement-block',
    previewComponent: 'sw-cms-preview-ekastu-statement-block',
    defaultConfig: {
        marginBottom: '0px',
        marginTop: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        sizingMode: 'full_width',
    },
    slots: {
        content: 'ekastu-statement',
    },
});
