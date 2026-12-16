Shopware.Component.register('sw-cms-block-ekastu-advice-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-advice-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-advice-block',
    label: 'EKASTU Advice Banner Block',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-advice-block',
    previewComponent: 'sw-cms-preview-ekastu-advice-block',
    defaultConfig: {
        marginBottom: '0px',
        marginTop: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        sizingMode: 'full_width',
    },
    slots: {
        content: 'ekastu-advice',
    },
});
