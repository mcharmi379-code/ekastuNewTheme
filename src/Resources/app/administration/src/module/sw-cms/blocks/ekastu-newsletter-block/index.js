Shopware.Component.register('sw-cms-block-ekastu-newsletter-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-newsletter-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-newsletter-block',
    label: 'EKASTU Newsletter Block',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-newsletter-block',
    previewComponent: 'sw-cms-preview-ekastu-newsletter-block',
    defaultConfig: {
        marginBottom: '0px',
        marginTop: '0px',
        marginLeft: '0px',
        marginRight: '0px',
        sizingMode: 'full_width',
    },
    slots: {
        content: 'ekastu-newsletter',
    },
});
