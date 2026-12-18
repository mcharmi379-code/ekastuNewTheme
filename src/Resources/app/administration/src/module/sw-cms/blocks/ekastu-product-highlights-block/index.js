import template from './component/sw-cms-block-ekastu-product-highlights-block.html.twig';

Shopware.Component.register('sw-cms-block-ekastu-product-highlights-block', () => import('./component'));
Shopware.Component.register('sw-cms-preview-ekastu-product-highlights-block', () => import('./preview'));

Shopware.Service('cmsService').registerCmsBlock({
    name: 'ekastu-product-highlights-block',
    label: 'EKASTU Product Highlights',
    category: 'ekastu',
    component: 'sw-cms-block-ekastu-product-highlights-block',
    previewComponent: 'sw-cms-preview-ekastu-product-highlights-block',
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
