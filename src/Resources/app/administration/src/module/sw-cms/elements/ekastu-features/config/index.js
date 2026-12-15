import template from './sw-cms-el-config-ekastu-features.html.twig';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    computed: {
        iconOptions() {
            return [
                { value: 'shield', label: 'Shield' },
                { value: 'sparkles', label: 'Sparkles' },
                { value: 'star', label: 'Star' },
                { value: 'headset', label: 'Headset' },
                { value: 'truck', label: 'Truck' },
            ];
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-features');
        },

        onAddCard() {
            if (!Array.isArray(this.element.config.cards.value)) {
                this.element.config.cards.value = [];
            }
            this.element.config.cards.value.push({
                icon: 'shield',
                title: 'New Feature',
                text: 'Feature description.',
            });
        },

        onRemoveCard(index) {
            this.element.config.cards.value.splice(index, 1);
        },
    },
};
