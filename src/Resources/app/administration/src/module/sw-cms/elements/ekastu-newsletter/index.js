Shopware.Component.register('sw-cms-el-ekastu-newsletter', () => import('./component'));
Shopware.Component.register('sw-cms-el-config-ekastu-newsletter', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-newsletter', () => import('./preview'));

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-newsletter',
    label: 'EKASTU Newsletter',
    component: 'sw-cms-el-ekastu-newsletter',
    configComponent: 'sw-cms-el-config-ekastu-newsletter',
    previewComponent: 'sw-cms-el-preview-ekastu-newsletter',
    defaultConfig: {
        heading: {
            source: 'static',
            value: 'Newsletter abonnieren',
        },
        bodyText: {
            source: 'static',
            value: 'Bleiben Sie über die neuesten Nachrichten und Produkte informiert.',
        },
        emailPlaceholder: {
            source: 'static',
            value: 'E-Mail-Adresse',
        },
        buttonLabel: {
            source: 'static',
            value: 'Abonnieren',
        },
        showPrivacyNotice: {
            source: 'static',
            value: true,
        },
    },
});
