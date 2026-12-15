Shopware.Component.register('sw-cms-block-ekastu-hero-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-hero-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-hero-block',
    label: 'EKASTU Hero Block',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-hero-block',
    previewComponent: 'sw-cms-preview-ekastu-hero-block',
    defaultConfig: {
        marginBottom: '0px',
        marginTop: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        sizingMode: 'full_width',
    },
    slots: {
        content: 'ekastu-hero',
    },
});
