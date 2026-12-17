Shopware.Component.register('sw-cms-el-ekastu-products', () => import('./component'));
Shopware.Component.register('sw-cms-el-config-ekastu-products', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-products', () => import('./preview'));

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-products',
    label: 'EKASTU Category Products',
    component: 'sw-cms-el-ekastu-products',
    configComponent: 'sw-cms-el-config-ekastu-products',
    previewComponent: 'sw-cms-el-preview-ekastu-products',
    defaultConfig: {
        categoryId: {
            source: 'static',
            value: null,
        },
        sorting: {
            source: 'static',
            value: 'name-asc',
        },
        limit: {
            source: 'static',
            value: 4,
        },
        cardsPerRowDesktop: {
            source: 'static',
            value: 4,
        },
        cardsPerRowTablet: {
            source: 'static',
            value: 3,
        },
        cardsPerRowMobile: {
            source: 'static',
            value: 1,
        },
        showLink: {
            source: 'static',
            value: true,
        },
        linkLabel: {
            source: 'static',
            value: 'Alle ansehen',
        },
    },
});
