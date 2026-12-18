import template from './sw-cms-el-config-ekastu-products.html.twig';

const { Mixin } = Shopware;

export default {
    template,

    compatConfig: Shopware.compatConfig,

    mixins: [
        Mixin.getByName('cms-element'),
    ],

    computed: {
        sortingOptions() {
            return [
                { value: 'name-asc', label: 'Name A–Z' },
                { value: 'price-asc', label: 'Price ascending' },
                { value: 'price-desc', label: 'Price descending' },
                { value: 'newest', label: 'Newest first' },
                { value: 'topseller', label: 'Top sellers' },
            ];
        },
    },

    created() {
        this.createdComponent();
    },

    methods: {
        createdComponent() {
            this.initElementConfig('ekastu-products');
            this.normalizeNumbers();
        },

        // force whole numbers within the field limits
        normalizeNumbers() {
            [
                ['limit', 4, 24],
                ['cardsPerRowDesktop', 4, 6],
                ['cardsPerRowTablet', 3, 4],
                ['cardsPerRowMobile', 1, 2],
            ].forEach(([key, fallback, max]) => {
                const value = Math.round(Number(this.element.config[key]?.value)) || fallback;
                this.element.config[key].value = Math.min(max, Math.max(1, value));
            });
        },

        onCategoryChange(id) {
            this.element.config.categoryId.value = id || null;
            this.$emit('element-update', this.element);
        },
    },
};
