Shopware.Component.register('sw-cms-el-ekastu-features', () => import('./component'));
Shopware.Component.register('sw-cms-el-config-ekastu-features', () => import('./config'));
Shopware.Component.register('sw-cms-el-preview-ekastu-features', () => import('./preview'));

Shopware.Service('cmsService').registerCmsElement({
    name: 'ekastu-features',
    label: 'EKASTU Features',
    component: 'sw-cms-el-ekastu-features',
    configComponent: 'sw-cms-el-config-ekastu-features',
    previewComponent: 'sw-cms-el-preview-ekastu-features',
    defaultConfig: {
        heading: {
            source: 'static',
            value: 'Schutz gemacht für Profis',
        },
        bodyText: {
            source: 'static',
            value: 'Wir kombinieren 90 Jahre Erfahrung mit modernster Technologie für Ihre Sicherheit.',
        },
        cardsPerRow: {
            source: 'static',
            value: 5,
        },
        cards: {
            source: 'static',
            value: [
                {
                    icon: 'shield',
                    title: 'Audited quality manufacturing',
                    text: 'We ensure strict quality control at every stage of production to guarantee your safety without compromise.',
                },
                {
                    icon: 'sparkles',
                    title: 'Innovative products',
                    text: 'Equipped with cutting-edge technology and materials to offer the most advanced protection possible.',
                },
                {
                    icon: 'star',
                    title: 'Made for professionals',
                    text: 'Designed and built for those who require nothing less than the absolute best in daily performance.',
                },
                {
                    icon: 'headset',
                    title: 'Fast and friendly customer service',
                    text: 'Our dedicated team is always ready to assist you with any questions or concerns you may have.',
                },
                {
                    icon: 'truck',
                    title: 'Ordered today and delivered tomorrow',
                    text: 'Experience lightning-fast delivery for all your critical safety equipment when you need it most.',
                },
            ],
        },
    },
});
