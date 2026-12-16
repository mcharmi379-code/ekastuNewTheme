import template from './sw-cms-el-ekastu-categories.html.twig';
import './sw-cms-el-ekastu-categories.scss';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    computed: {
        categories() {
            const categories = this.element.data?.categories;

            return Array.isArray(categories) ? categories : [];
        },

        placeholderCount() {
            return Number(this.element.config?.cardsPerRowDesktop?.value) || 6;
        },

        gridStyle() {
            const cols = Number(this.element.config?.cardsPerRowDesktop?.value) || 6;

            return {
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            };
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-categories');
            this.initElementData('ekastu-categories');
        },

        categoryName(category) {
            return category?.translated?.name || category?.name || '';
        },
    },
};
