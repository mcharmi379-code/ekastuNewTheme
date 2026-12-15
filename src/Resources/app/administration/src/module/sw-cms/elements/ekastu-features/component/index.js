import template from './sw-cms-el-ekastu-features.html.twig';
import './sw-cms-el-ekastu-features.scss';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    computed: {
        gridStyle() {
            const cols = this.element.config.cardsPerRow?.value || 5;
            return {
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
            };
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-features');
        },
    },
};
