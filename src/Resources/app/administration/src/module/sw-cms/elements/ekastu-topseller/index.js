/**
 * EKASTU Top-Seller: the core product slider (same config, same resolver
 * logic) with the EKASTU header (label, title, arrows on top) and footer
 * ("showing x of y", view all link).
 */
Shopware.Component.extend('sw-cms-el-ekastu-topseller', 'sw-cms-el-product-slider', () => import('./component'));
Shopware.Component.extend('sw-cms-el-config-ekastu-topseller', 'sw-cms-el-config-product-slider', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-topseller', () => import('./preview'));

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-topseller',
    label: 'EKASTU Top-Seller',
    component: 'sw-cms-el-ekastu-topseller',
    configComponent: 'sw-cms-el-config-ekastu-topseller',
    previewComponent: 'sw-cms-el-preview-ekastu-topseller',
    defaultConfig: {
        // ---- identical to the core product-slider element ----
        products: {
            source: 'static',
            value: [],
            required: true,
            entity: {
                name: 'product',
                criteria: new Shopware.Data.Criteria(1, 25).addAssociation('cover'),
            },
        },
        title: {
            source: 'static',
            value: 'Top-Seller',
        },
        displayMode: {
            source: 'static',
            value: 'cover',
        },
        boxLayout: {
            source: 'static',
            value: 'standard',
        },
        navigationArrows: {
            source: 'static',
            value: 'outside',
        },
        rotate: {
            source: 'static',
            value: false,
        },
        autoplayTimeout: {
            source: 'static',
            value: 5000,
        },
        speed: {
            source: 'static',
            value: 300,
        },
        border: {
            source: 'static',
            value: false,
        },
        elMinWidth: {
            source: 'static',
            value: '260px',
        },
        verticalAlign: {
            source: 'static',
            value: null,
        },
        productStreamSorting: {
            source: 'static',
            value: 'name:ASC',
        },
        productStreamLimit: {
            source: 'static',
            value: 10,
        },
        // ---- EKASTU additions ----
        label: {
            source: 'static',
            value: 'Vertraut von Profis',
        },
        viewAllLabel: {
            source: 'static',
            value: 'Alle ansehen',
        },
        viewAllUrl: {
            source: 'static',
            value: '',
        },
        viewAllNewTab: {
            source: 'static',
            value: false,
        },
        showCount: {
            source: 'static',
            value: true,
        },
        sectionBackgroundColor: {
            source: 'static',
            value: '',
        },
    },
    collect: Shopware.Service('cmsService').getCollectFunction(),
});
